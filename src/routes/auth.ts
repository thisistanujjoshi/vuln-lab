import { Router } from "express";
import { db } from "../db/index.js";
import { page } from "../views.js";

export const authRouter = Router();

authRouter.get("/login", (_req, res) => {
  res.send(
    page(
      "Login",
      `<h1>Login</h1>
       <form method="post" action="/login">
         <input name="username" placeholder="username"><br>
         <input name="password" placeholder="password" type="password"><br>
         <button type="submit">Log in</button>
       </form>
       <p>Try: <code>alice</code> / <code>alice123</code></p>`
    )
  );
});

// VULNERABLE (intentional): SQL Injection, CWE-89.
// Query is built with string interpolation instead of a parameterized
// statement, so user input is executed as SQL.
//
// Exploit: username = admin' OR '1'='1' --   (any password) logs in as
// the first row in the table without knowing a real password.
//
// Fix: use a prepared statement, e.g.
//   db.prepare("SELECT * FROM users WHERE username = ? AND password = ?")
//     .get(username, password)
// See SECURITY.md #1.
authRouter.post("/login", (req, res) => {
  const { username, password } = req.body as {
    username?: string;
    password?: string;
  };

  const query = `SELECT * FROM users WHERE username = '${username}' AND password = '${password}'`;
  const user = db.prepare(query).get() as { username: string } | undefined;

  if (!user) {
    return res.send(page("Login", `<p>Invalid credentials.</p>`));
  }

  // VULNERABLE (intentional): Broken Authentication, CWE-287/CWE-384.
  // The "session" is just the username in a plain, unsigned, non-HttpOnly
  // cookie. Anyone can set document.cookie = "user=admin" and be logged
  // in as admin — no server-side session verification at all.
  //
  // Fix: use a signed, HttpOnly, server-verified session (e.g.
  // express-session with a proper store, or a signed JWT checked on
  // every request). See SECURITY.md #3.
  res.cookie("user", user.username);
  res.send(page("Login", `<p>Welcome, ${user.username}!</p>`));
});
