export function page(title: string, body: string): string {
  return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><title>${title}</title>
<style>
  body { font-family: sans-serif; max-width: 640px; margin: 40px auto; line-height: 1.5; }
  nav a { margin-right: 12px; }
  input, button { padding: 6px; margin: 4px 0; }
  .banner { background: #fee; border: 1px solid #c33; padding: 8px; margin-bottom: 16px; font-size: 0.9em; }
</style>
</head>
<body>
<div class="banner">⚠ vuln-lab: this app is intentionally insecure for learning. Do not deploy it publicly.</div>
<nav><a href="/">Home</a><a href="/login">Login</a><a href="/search">Search</a></nav>
${body}
</body>
</html>`;
}
