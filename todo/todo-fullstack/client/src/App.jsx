import { useEffect, useState } from "react";
import FilterBar from "./components/FilterBar";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import { fetchTodos, createTodo, updateTodo, deleteTodo, completeTodo, reopenTodo } from "./api";

export default function App() {
  const [filter, setFilter] = useState(null);
  const [todos, setTodos] = useState([]);
  const [error, setError] = useState("");

  async function load() {
    try {
      setError("");
      const data = await fetchTodos(filter ?? "");

      const list =
        Array.isArray(data) ? data :
        Array.isArray(data?.rows) ? data.rows :
        Array.isArray(data?.value) ? data.value :
        [];

      setTodos(list);
    } catch (e) {
      setError(e.message || "Failed to load todos");
      setTodos([]);
    }
  }

  useEffect(() => { load(); }, [filter]);

  async function onCreate(payload) {
    try {
      setError("");
      await createTodo(payload);
      await load();
    } catch (e) {
      setError(e.message);
    }
  }

  async function onUpdate(id, payload) {
    try {
      setError("");
      await updateTodo(id, payload);
      await load();
    } catch (e) {
      setError(e.message);
    }
  }

  async function onDelete(id) {
    try {
      setError("");
      await deleteTodo(id);
      await load();
    } catch (e) {
      setError(e.message);
    }
  }

  async function onComplete(id) {
    try {
      setError("");
      await completeTodo(id);
      await load();
    } catch (e) {
      setError(e.message);
    }
  }

  async function onReopen(id) {
    try {
      setError("");
      await reopenTodo(id);
      await load();
    } catch (e) {
      setError(e.message);
    }
  }

  const total = todos.length;
  const pendingCount = todos.filter(t => t.status === "pending").length;
  const doneCount = todos.filter(t => t.status === "completed").length;

  return (
    <div className="container">
      <div className="header">
        <div className="title">
          <h1>To-Do Management</h1>
          <p>
            Track tasks, update details, and manage completion status.
            <span style={{ marginLeft: 10, color: "#64748b" }}>
              Total: {total} • Pending: {pendingCount} • Completed: {doneCount}
            </span>
          </p>
          {error ? <div className="alert">{error}</div> : null}
        </div>
      </div>

      <div className="grid stickyCol">
        {/* Left panel */}
        <div className="card">
          <div className="filterBar">
            <FilterBar filter={filter} setFilter={setFilter} />
          </div>
          <div className="cardBody">
            <p className="sectionTitle">Create a new task</p>
            <TodoForm onCreate={onCreate} />
          </div>
        </div>

        {/* Right panel */}
        <div className="card tasksCard">
          <div className="cardHeader">
            <p className="sectionTitle">Your tasks</p>
          </div>
          <div className="listWrap tasksScroll">
            <TodoList
              todos={todos}
              onDelete={onDelete}
              onComplete={onComplete}
              onReopen={onReopen}
              onUpdate={onUpdate}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
