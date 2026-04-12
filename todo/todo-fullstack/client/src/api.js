const BASE =
  window.location.hostname === "localhost"
    ? "http://localhost:4000/api/todos"
    : "/api/todos";

export async function fetchTodos(status = "") {
  const url = status ? `${BASE}?status=${encodeURIComponent(status)}` : BASE;
  const res = await fetch(url);
  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.error || "Failed to fetch todos");
  }

  return data;
}

export async function createTodo(payload) {
  const res = await fetch(BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Create failed");
  return data;
}

export async function updateTodo(id, payload) {
  const res = await fetch(`${BASE}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Update failed");
  return data;
}

export async function deleteTodo(id) {
  const res = await fetch(`${BASE}/${id}`, { method: "DELETE" });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Delete failed");
  return data;
}

export async function completeTodo(id) {
  const res = await fetch(`${BASE}/${id}/complete`, { method: "PATCH" });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Complete failed");
  return data;
}

export async function reopenTodo(id) {
  const res = await fetch(`${BASE}/${id}/reopen`, { method: "PATCH" });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Reopen failed");
  return data;
}
