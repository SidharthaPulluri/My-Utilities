import { useState } from "react";

export default function TodoForm({ onCreate }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    const cleanTitle = title.trim();
    if (!cleanTitle) return;

    await onCreate({
      title: cleanTitle,
      description: description.trim() ? description.trim() : null,
      dueDate: dueDate || null
    });

    setTitle("");
    setDescription("");
    setDueDate("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="fieldRow">
        <input
          className="input"
          placeholder="Task title (required)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="textarea"
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          className="date"
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />
      </div>

      <div className="btnRow">
        <button className="btn btnPrimary" type="submit" disabled={!title.trim()}>
          Add To-Do
        </button>
        <button
          className="btn btnGhost"
          type="button"
          onClick={() => {
            setTitle("");
            setDescription("");
            setDueDate("");
          }}
        >
          Clear
        </button>
      </div>

      <div className="helpText">
        Tip: Use “Pending/Completed” to filter your list.
      </div>
    </form>
  );
}
