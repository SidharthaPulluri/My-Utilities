import sqlite3 from "sqlite3";
import path from "path";
import { fileURLToPath } from "url";

sqlite3.verbose();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Always use THIS file: todo-fullstack/server/todos.db
const DB_PATH = path.join(__dirname, "..", "todos.db");

export const db = new sqlite3.Database(DB_PATH, (err) => {
  if (err) {
    console.error("Failed to connect to SQLite:", err.message);
  } else {
    console.log("Connected to SQLite DB at:", DB_PATH);
  }
});

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS todos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      dueDate TEXT,
      status TEXT NOT NULL DEFAULT 'pending'
        CHECK (status IN ('pending','completed')),
      createdAt TEXT NOT NULL DEFAULT (datetime('now')),
      updatedAt TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);

  db.run(`
    CREATE TRIGGER IF NOT EXISTS trg_todos_updatedAt
    AFTER UPDATE ON todos
    FOR EACH ROW
    BEGIN
      UPDATE todos
      SET updatedAt = datetime('now')
      WHERE id = OLD.id;
    END;
  `);
});
