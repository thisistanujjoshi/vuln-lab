# vuln-lab

⚠️ **This app is intentionally insecure.** It exists to practice finding and fixing
real vulnerabilities. **Run it locally only — never deploy it to a public server.**

A tiny "shop + guestbook" app (Express + TypeScript + SQLite) with three deliberate
vulnerabilities: SQL injection, stored XSS, and broken authentication. Every vulnerable
line is commented in place with the CWE, an exploit, and the fix. The full writeup —
what each bug is, how to exploit it, and how to fix it — is in [SECURITY.md](./SECURITY.md).

This is the companion to [`task-manager`](../task-manager), which shows the same
patterns (queries, auth, rendering user content) done correctly.

## Running locally

```
npm install
npm run dev   # http://localhost:5000
```

The database is seeded fresh on every start (`src/db/index.ts` drops and recreates
tables) — no persistent state to worry about between runs.

## Try it

- `/login` — log in as `admin` without a real password (SQL injection auth bypass)
- `/search` — search for `x' UNION SELECT username, password, 1 FROM users --`
- Any product page — leave a comment containing `<script>...</script>` (stored XSS)

See [SECURITY.md](./SECURITY.md) for the full exploit + fix for each one.
