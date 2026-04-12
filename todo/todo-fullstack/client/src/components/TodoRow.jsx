import { useState } from "react";

export default function TodoRow({ todo, displayNo, onDelete, onComplete, onReopen, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(todo.title ?? "");
  const [description, setDescription] = useState(todo.description ?? "");
  const [dueDate, setDueDate] = useState(todo.dueDate ?? "");

  const statusClass = todo.status === "completed" ? "pillDone" : "pillPending";

  async function save() {
    const cleanTitle = title.trim();
    if (!cleanTitle) return;

    await onUpdate(todo.id, {
      title: cleanTitle,
      description: description.trim() ? description.trim() : null,
      dueDate: dueDate || null
    });

    setIsEditing(false);
  }

  return (
    <div className="todoCard">
      <div className="todoTop">
        <div>
          {!isEditing ? (
            <>
              <h3 className="todoTitle">
                <span style={{ color: "#64748b", fontWeight: 600, marginRight: 8 }}>
                 #{displayNo}
                </span>
              {todo.title}
              </h3>
              {todo.description ? <div className="todoMeta">{todo.description}</div> : null}
              {todo.dueDate ? <div className="todoMeta">Due: {todo.dueDate}</div> : null}
            </>
          ) : (
            <div className="fieldRow">
              <input className="input" value={title} onChange={(e) => setTitle(e.target.value)} />
              <textarea className="textarea" value={description} onChange={(e) => setDescription(e.target.value)} />
              <input className="date" type="date" value={dueDate || ""} onChange={(e) => setDueDate(e.target.value)} />
            </div>
          )}
        </div>

        <div className={`pill ${statusClass}`}>
          {todo.status}
        </div>
      </div>

      <div className="hr" />

      {!isEditing ? (
        <div className="btnRow">
          <button className="btn btnSmall" type="button" onClick={() => setIsEditing(true)}>
            Edit
          </button>

          <button className="btn btnDanger btnSmall" type="button" onClick={() => onDelete(todo.id)}>
            Delete
          </button>

          {todo.status === "pending" ? (
            <button className="btn btnSmall btnPrimary" type="button" onClick={() => onComplete(todo.id)}>
              Mark Completed
            </button>
          ) : (
            <button className="btn btnSmall btnPrimary" type="button" onClick={() => onReopen(todo.id)}>
              Reopen
            </button>
          )}
        </div>
      ) : (
        <div className="btnRow">
          <button className="btn btnPrimary btnSmall" type="button" onClick={save} disabled={!title.trim()}>
            Save
          </button>
          <button
            className="btn btnSmall"
            type="button"
            onClick={() => {
              setIsEditing(false);
              setTitle(todo.title ?? "");
              setDescription(todo.description ?? "");
              setDueDate(todo.dueDate ?? "");
            }}
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );
}
