import express from "express";
import { db } from "../db.js";

const router = express.Router();

function badRequest(message) {
  const e = new Error(message);
  e.status = 400;
  return e;
}

function notFound(message) {
  const e = new Error(message);
  e.status = 404;
  return e;
}

function normalizeTitle(title) {
  if (typeof title !== "string") return "";
  return title.trim();
}

function validateStatus(status) {
  return status === "pending" || status === "completed";
}

// Promisified sqlite3 helpers
function run(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) return reject(err);
      resolve({ changes: this.changes, lastID: this.lastID });
    });
  });
}

function get(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) return reject(err);
      resolve(row);
    });
  });
}

function all(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) return reject(err);
      resolve(rows);
    });
  });
}

// CREATE
router.post("/", async (req, res, next) => {
  try {
    const title = normalizeTitle(req.body.title);
    const description = req.body.description ?? null;
    const dueDate = req.body.dueDate ?? null;

    if (!title) throw badRequest("title must not be empty");

    const info = await run(
      `INSERT INTO todos (title, description, dueDate, status) VALUES (?, ?, ?, 'pending')`,
      [title, description, dueDate]
    );

    const todo = await get(`SELECT * FROM todos WHERE id = ?`, [info.lastID]);
    res.status(201).json(todo);
  } catch (err) {
    next(err);
  }
});

// READ ALL (+ optional status filter)
router.get("/", async (req, res, next) => {
  try {
    const { status } = req.query;

    let rows;
    if (status) {
      if (!validateStatus(status)) throw badRequest("Invalid status filter");
      rows = await all(`SELECT * FROM todos WHERE status = ? ORDER BY id DESC`, [status]);
    } else {
      rows = await all(`SELECT * FROM todos ORDER BY id DESC`);
    }

    res.json(rows); // <-- must be an ARRAY
  } catch (err) {
    next(err);
  }
});

// READ ONE
router.get("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) throw badRequest("Invalid id");

    const todo = await get(`SELECT * FROM todos WHERE id = ?`, [id]);
    if (!todo) throw notFound("To-Do not found");

    res.json(todo);
  } catch (err) {
    next(err);
  }
});

// UPDATE (partial)
router.patch("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) throw badRequest("Invalid id");

    const existing = await get(`SELECT * FROM todos WHERE id = ?`, [id]);
    if (!existing) throw notFound("To-Do not found");

    const nextTitle = req.body.title === undefined ? existing.title : normalizeTitle(req.body.title);
    const nextDescription =
      req.body.description === undefined ? existing.description : (req.body.description ?? null);
    const nextDueDate = req.body.dueDate === undefined ? existing.dueDate : (req.body.dueDate ?? null);

    if (!nextTitle) throw badRequest("title must not be empty");

    await run(
      `UPDATE todos SET title = ?, description = ?, dueDate = ? WHERE id = ?`,
      [nextTitle, nextDescription, nextDueDate, id]
    );

    const updated = await get(`SELECT * FROM todos WHERE id = ?`, [id]);
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

// DELETE
router.delete("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) throw badRequest("Invalid id");

    const info = await run(`DELETE FROM todos WHERE id = ?`, [id]);
    if (info.changes === 0) throw notFound("To-Do not found");

    res.json({ message: "To-Do deleted successfully" });
  } catch (err) {
    next(err);
  }
});

// COMPLETE
router.patch("/:id/complete", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) throw badRequest("Invalid id");

    const existing = await get(`SELECT * FROM todos WHERE id = ?`, [id]);
    if (!existing) throw notFound("To-Do not found");

    await run(`UPDATE todos SET status = 'completed' WHERE id = ?`, [id]);
    const updated = await get(`SELECT * FROM todos WHERE id = ?`, [id]);
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

// REOPEN
router.patch("/:id/reopen", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) throw badRequest("Invalid id");

    const existing = await get(`SELECT * FROM todos WHERE id = ?`, [id]);
    if (!existing) throw notFound("To-Do not found");

    await run(`UPDATE todos SET status = 'pending' WHERE id = ?`, [id]);
    const updated = await get(`SELECT * FROM todos WHERE id = ?`, [id]);
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

export default router;
