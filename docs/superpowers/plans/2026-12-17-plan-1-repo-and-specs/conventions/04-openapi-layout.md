# 4. OpenAPI layout

Root `api/openapi.yaml`, `servers: [{url: /api/v1}]`; health paths override `servers: [{url: /}]`. Path files and their owners (one file per path; epic tasks edit **only** their own files and their own schema files):

| Path | File | Operations (`operationId` → `x-story`) | Owner |
|---|---|---|---|
| `/auth/signup` | `api/paths/auth_signup.yaml` | POST `signUp` → [US-001] | Epic 1 |
| `/auth/login` | `api/paths/auth_login.yaml` | POST `logIn` → [US-002] | Epic 1 |
| `/me` | `api/paths/me.yaml` | GET `getMe` → [US-003] | Epic 1 |
| `/projects` | `api/paths/projects.yaml` | GET `listProjects` → [US-011]; POST `createProject` → [US-010] | Epic 2 |
| `/projects/{projectId}` | `api/paths/project.yaml` | GET `getProject`, PATCH `updateProject`, DELETE `deleteProject` → [US-012] | Epic 2 |
| `/projects/{projectId}/collaborators` | `api/paths/collaborators.yaml` | GET `listCollaborators` → [US-021]; POST `addCollaborator` → [US-020] | Epic 3 |
| `/projects/{projectId}/collaborators/{userId}` | `api/paths/collaborator.yaml` | DELETE `removeCollaborator` → [US-021, US-022] (`userId` = UUID or `me`) | Epic 3 |
| `/projects/{projectId}/todos` | `api/paths/todos.yaml` | GET `listTodos` → [US-031, US-035]; POST `createTodo` → [US-030] | Epic 4 |
| `/projects/{projectId}/todos/{todoId}` | `api/paths/todo.yaml` | GET `getTodo` → [US-031]; PATCH `updateTodo` → [US-032, US-033]; DELETE `deleteTodo` → [US-034] | Epic 4 |
| `/projects/{projectId}/todos/{todoId}/checklist` | `api/paths/checklist.yaml` | GET `listChecklistItems`, POST `addChecklistItem` → [US-040] | Epic 5 |
| `/projects/{projectId}/todos/{todoId}/checklist/{itemId}` | `api/paths/checklist_item.yaml` | PATCH `updateChecklistItem` → [US-041]; DELETE `deleteChecklistItem` → [US-042] | Epic 5 |
| `/healthz` | `api/paths/healthz.yaml` | GET `getHealth` → [US-050] | Task 13 |
| `/readyz` | `api/paths/readyz.yaml` | GET `getReadiness` → [US-050] | Task 13 |

Epic schema files live in `api/schemas/<epic>/*.yaml` and are referenced from the epic's path files with relative `$ref`. Shared items live in `api/components/` (Task 13): `parameters.yaml` (`ProjectId`, `TodoId`, `ItemId`, `UserIdOrMe`, `Limit` default 20 max 100, `Cursor`), `responses.yaml` (`Unauthorized`, `Forbidden`, `NotFound`, `ValidationFailed`, `Conflict`, `BadRequest`), `schemas.yaml` (`Problem`, `FieldError`, `UserSummary {id, email}`, `Timestamp`, `Uuid`), `security.yaml` (`bearerAuth`, JWT).

**Problem codes:** `unauthorized`, `forbidden`, `not_found`, `validation_failed`, `conflict`, `user_not_found`, `already_collaborator`, `cannot_add_self`, `owner_cannot_leave`, `invalid_credentials`, `email_taken`, `invalid_cursor`.
