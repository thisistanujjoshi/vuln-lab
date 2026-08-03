import { DatabaseSync } from "node:sqlite";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.join(__dirname, "..", "..", "data.sqlite");

export const db = new DatabaseSync(dbPath);

// NOTE: plaintext passwords are intentional — see SECURITY.md item #3 (broken auth).
// A real app must hash passwords (e.g. bcrypt) before storing them.
db.exec(`
  DROP TABLE IF EXISTS users;
  DROP TABLE IF EXISTS products;
  DROP TABLE IF EXISTS comments;

  CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL
  );

  CREATE TABLE products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    price REAL NOT NULL
  );

  CREATE TABLE comments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_id INTEGER NOT NULL,
    author TEXT NOT NULL,
    text TEXT NOT NULL
  );
`);

const seedUsers = db.prepare(
  "INSERT INTO users (username, password) VALUES (?, ?)"
);
seedUsers.run("alice", "alice123");
seedUsers.run("admin", "sup3rSecret!");

const seedProducts = db.prepare(
  "INSERT INTO products (name, price) VALUES (?, ?)"
);
seedProducts.run("Burp Suite Mug", 12.5);
seedProducts.run("Rubber Ducky Debugger", 8.99);
seedProducts.run("Hoodie: 'It Depends'", 34.0);
