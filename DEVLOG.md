# Dev Log

## 2026-08-03 — Initial scaffolding

**What was done:**
- Scaffolded an Express + TypeScript app with `node:sqlite` (same setup as `task-manager`,
  reused the lesson from that project's dependency issue — see below).
- Built a small "shop + guestbook": products, product search, product detail with comments,
  and a login page, seeded with two users.
- Deliberately introduced and clearly commented three vulnerabilities: SQL injection
  (login + search), stored XSS (comments), and broken auth (plaintext passwords +
  unsigned session cookie). Full writeup in `SECURITY.md`.

**Decisions:**
- Used raw HTML template strings instead of a templating engine (EJS/Pug) specifically
  *because* those engines auto-escape by default — using one would have accidentally
  fixed the XSS vulnerability I was trying to demonstrate.
- Reused `node:sqlite` from `task-manager` rather than `better-sqlite3`, since that
  dependency issue (missing C++ toolchain) was already solved there.

**Issues hit:** none new — carried over the `node:sqlite` decision from `task-manager`'s
DEVLOG rather than re-hitting the same `better-sqlite3` build failure.

**Next up:** manually verify each exploit works end to end, then consider adding a
`FIXED.md` branch or toggle showing the corrected version side by side.
