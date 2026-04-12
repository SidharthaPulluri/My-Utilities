function getStore() {
  if (!globalThis.__sidharthaTodoStore) {
    globalThis.__sidharthaTodoStore = {
      nextId: 1,
      todos: []
    };
  }
  return globalThis.__sidharthaTodoStore;
}

function json(res, status, payload) {
  res.status(status).json(payload);
}

function normalizeTitle(value) {
  return typeof value === "string" ? value.trim() : "";
}

function normalizeStatus(value) {
  return value === "completed" ? "completed" : "pending";
}

function nowIso() {
  return new Date().toISOString();
}

function parsePath(req) {
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  const path = url.searchParams.get("path");
  return path ? String(path).split("/").filter(Boolean) : [];
}

function getQuery(req) {
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  return url.searchParams;
}

export default function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,PATCH,DELETE,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.status(204).end();
    return;
  }

  const store = getStore();
  const parts = parsePath(req);
  const method = req.method;

  if (parts.length === 0) {
    if (method === "GET") {
      const status = getQuery(req).get("status");
      const rows = status
        ? store.todos.filter((t) => t.status === status)
        : store.todos;
      json(res, 200, [...rows].sort((a, b) => b.id - a.id));
      return;
    }

    if (method === "POST") {
      const body = req.body || {};
      const title = normalizeTitle(body.title);
      if (!title) {
        json(res, 400, { error: "title must not be empty" });
        return;
      }

      const todo = {
        id: store.nextId++,
        title,
        description: body.description ?? null,
        dueDate: body.dueDate ?? null,
        status: "pending",
        createdAt: nowIso(),
        updatedAt: nowIso()
      };

      store.todos.push(todo);
      json(res, 201, todo);
      return;
    }

    json(res, 405, { error: "Method Not Allowed" });
    return;
  }

  const id = Number(parts[0]);
  if (!Number.isInteger(id)) {
    json(res, 400, { error: "Invalid id" });
    return;
  }

  const idx = store.todos.findIndex((t) => t.id === id);
  if (idx === -1) {
    json(res, 404, { error: "To-Do not found" });
    return;
  }

  const current = store.todos[idx];

  if (parts.length === 1 && method === "GET") {
    json(res, 200, current);
    return;
  }

  if (parts.length === 1 && method === "DELETE") {
    store.todos.splice(idx, 1);
    json(res, 200, { message: "To-Do deleted successfully" });
    return;
  }

  if (parts.length === 1 && method === "PATCH") {
    const body = req.body || {};
    const nextTitle = body.title === undefined ? current.title : normalizeTitle(body.title);
    if (!nextTitle) {
      json(res, 400, { error: "title must not be empty" });
      return;
    }

    const updated = {
      ...current,
      title: nextTitle,
      description: body.description === undefined ? current.description : (body.description ?? null),
      dueDate: body.dueDate === undefined ? current.dueDate : (body.dueDate ?? null),
      status: normalizeStatus(body.status === undefined ? current.status : body.status),
      updatedAt: nowIso()
    };

    store.todos[idx] = updated;
    json(res, 200, updated);
    return;
  }

  if (parts.length === 2 && method === "PATCH" && (parts[1] === "complete" || parts[1] === "reopen")) {
    const updated = {
      ...current,
      status: parts[1] === "complete" ? "completed" : "pending",
      updatedAt: nowIso()
    };
    store.todos[idx] = updated;
    json(res, 200, updated);
    return;
  }

  json(res, 404, { error: "Not Found" });
}
