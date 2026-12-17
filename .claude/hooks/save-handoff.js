#!/usr/bin/env node
/**
 * Session handoff hook for Claude Code.
 *
 *   node .claude/hooks/save-handoff.js          -> SessionEnd: save a fallback summary
 *   node .claude/hooks/save-handoff.js --load   -> SessionStart: print the saved summary
 *
 * Pure Node.js (no shell features), so it behaves the same on Windows, macOS and Linux.
 * It never throws to Claude Code: every failure exits 0 so a session is never blocked.
 */
'use strict';

const fs = require('fs');
const path = require('path');

// Resolve paths from this file's location, not the cwd, so the hook works from any folder.
const CLAUDE_DIR = path.resolve(__dirname, '..');
const PROJECT_DIR = path.resolve(CLAUDE_DIR, '..');
const HANDOFF_FILE = path.join(CLAUDE_DIR, 'handoff.md');

const FRESH_MS = 60 * 1000; // a manual /handoff within this window wins
const MAX_PROMPTS = 5;
const PROMPT_WORDS = 30;
const STATUS_WORDS = 90;
const MAX_FILES = 15;
const FILE_TOOLS = new Set(['Edit', 'Write', 'MultiEdit', 'NotebookEdit']);

function load() {
  if (!fs.existsSync(HANDOFF_FILE)) return;
  const body = fs.readFileSync(HANDOFF_FILE, 'utf8').trim();
  if (!body) return;
  process.stdout.write('[Previous Session Context Loaded]\n\n' + body + '\n');
}

// Read the hook payload without hanging if no stdin is attached.
function readStdin(timeoutMs = 3000) {
  return new Promise((resolve) => {
    if (process.stdin.isTTY) return resolve('');
    let data = '';
    const done = () => resolve(data);
    const timer = setTimeout(done, timeoutMs);
    process.stdin.setEncoding('utf8');
    process.stdin.on('data', (c) => { data += c; });
    process.stdin.on('end', () => { clearTimeout(timer); done(); });
    process.stdin.on('error', () => { clearTimeout(timer); done(); });
  });
}

function truncateWords(text, max) {
  const words = text.replace(/\s+/g, ' ').trim().split(' ').filter(Boolean);
  return words.length <= max ? words.join(' ') : words.slice(0, max).join(' ') + ' …';
}

function textOf(content) {
  if (typeof content === 'string') return content;
  if (!Array.isArray(content)) return '';
  return content
    .filter((b) => b && b.type === 'text' && typeof b.text === 'string')
    .map((b) => b.text)
    .join('\n');
}

// Drop context the IDE/harness injects around a prompt; keep pasted text but not its tags.
function cleanPrompt(text) {
  return text
    .replace(/<(ide_[\w-]*|system-reminder)\b[^>]*>[\s\S]*?<\/\1>/g, '')
    .replace(/<\/?pasted_content\b[^>]*>/g, '')
    .trim();
}

// A real typed prompt, not a tool result, slash-command wrapper or injected reminder.
function isHumanPrompt(entry, text) {
  if (entry.isMeta || entry.isSidechain) return false;
  const content = entry.message && entry.message.content;
  if (Array.isArray(content) && content.some((b) => b && b.type === 'tool_result')) return false;
  const t = text.trim();
  if (!t) return false;
  return !/^<(command-|local-command-|system-reminder|user-prompt-submit-hook)/.test(t);
}

function displayPath(p, cwd) {
  const abs = path.resolve(cwd || PROJECT_DIR, p);
  const rel = path.relative(PROJECT_DIR, abs);
  return rel && !rel.startsWith('..') && !path.isAbsolute(rel) ? rel.split(path.sep).join('/') : abs;
}

function parseTranscript(file, cwd) {
  const prompts = [];
  const files = new Set();
  let lastStatus = '';

  for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    if (!line.trim()) continue;
    let entry;
    try { entry = JSON.parse(line); } catch { continue; }
    const msg = entry.message;
    if (!msg) continue;

    if (entry.type === 'user') {
      const raw = textOf(msg.content);
      if (isHumanPrompt(entry, raw)) {
        const text = cleanPrompt(raw);
        if (text) prompts.push(text);
      }
    } else if (entry.type === 'assistant' && !entry.isSidechain) {
      const text = textOf(msg.content).trim();
      if (text) lastStatus = text;
      if (Array.isArray(msg.content)) {
        for (const b of msg.content) {
          if (b && b.type === 'tool_use' && FILE_TOOLS.has(b.name) && b.input) {
            const p = b.input.file_path || b.input.notebook_path;
            if (p) files.add(displayPath(p, cwd));
          }
        }
      }
    }
  }
  return { prompts: prompts.slice(-MAX_PROMPTS), files: [...files], lastStatus };
}

function render({ prompts, files, lastStatus }, reason) {
  const out = [
    '# Session Handoff (auto-saved)',
    '',
    `_Saved ${new Date().toISOString()}${reason ? ` · session end: ${reason}` : ''}_`,
    '',
    '## Recent Prompts',
  ];
  if (prompts.length) prompts.forEach((p, i) => out.push(`${i + 1}. ${truncateWords(p, PROMPT_WORDS)}`));
  else out.push('- (none)');

  out.push('', '## Modified Files');
  if (files.length) {
    files.slice(0, MAX_FILES).forEach((f) => out.push(`- ${f}`));
    if (files.length > MAX_FILES) out.push(`- …and ${files.length - MAX_FILES} more`);
  } else out.push('- (none)');

  out.push('', '## Last Status', lastStatus ? truncateWords(lastStatus, STATUS_WORDS) : '(no assistant response)', '');
  return out.join('\n');
}

async function save() {
  // A manual /handoff just ran: keep its richer summary.
  try {
    if (Date.now() - fs.statSync(HANDOFF_FILE).mtimeMs < FRESH_MS) return;
  } catch { /* no handoff yet */ }

  let payload = {};
  try { payload = JSON.parse((await readStdin()) || '{}'); } catch { return; }

  const transcript = payload.transcript_path;
  if (!transcript || !fs.existsSync(transcript)) return;

  const data = parseTranscript(transcript, payload.cwd);
  if (!data.prompts.length && !data.files.length && !data.lastStatus) return; // empty session: keep old handoff

  fs.mkdirSync(CLAUDE_DIR, { recursive: true });
  fs.writeFileSync(HANDOFF_FILE, render(data, payload.reason), 'utf8');
}

(async () => {
  try {
    if (process.argv.includes('--load')) load();
    else await save();
  } catch (err) {
    process.stderr.write(`save-handoff: ${err.message}\n`);
  }
  process.exit(0);
})();
