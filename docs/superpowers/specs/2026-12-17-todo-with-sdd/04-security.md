## 4. Security

| # | Decision |
|---|---|
| S1 | JWT from the first story. Signup and login return an access token; every other endpoint needs `Authorization: Bearer`. |
| S2 | Token valid 24 h. No refresh tokens; logout is client-side. |
| S3 | HS256; claims `sub` (user id), `iat`, `exp`; secret from env `JWT_SECRET` (startup fails if missing or < 32 bytes). |
| S4 | bcrypt (default cost 10); password 8–72 bytes (bcrypt's limit). |
| S5 | No access to a project or todo → **404** (existence is not revealed). A collaborator attempting an owner-only action → **403**. |
| S6 | Login failure returns the same 401 for an unknown email and a wrong password. |
