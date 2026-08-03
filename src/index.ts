import express from "express";
import cookieParser from "cookie-parser";
import { authRouter } from "./routes/auth.js";
import { productsRouter } from "./routes/products.js";
import { page } from "./views.js";
import "./db/index.js";

const app = express();
const PORT = process.env.PORT ?? 5000;

app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.get("/", (_req, res) => {
  res.send(
    page(
      "vuln-lab",
      `<h1>vuln-lab</h1>
       <p>A deliberately vulnerable shop/guestbook app for practicing vulnerability discovery.
       See <a href="https://github.com">SECURITY.md</a> in the repo for the full writeup.</p>
       <ul>
         <li><a href="/login">Login</a> — SQL injection auth bypass + insecure session cookie</li>
         <li><a href="/search">Product search</a> — SQL injection (UNION-based data leak)</li>
         <li>Product comments — stored XSS</li>
       </ul>`
    )
  );
});

app.use(authRouter);
app.use(productsRouter);

app.listen(PORT, () => {
  console.log(`vuln-lab listening on http://localhost:${PORT}`);
});
