import TodoRow from "./TodoRow";

export default function TodoList({ todos, onDelete, onComplete, onReopen, onUpdate }) {
  if (!todos || todos.length === 0) {
    return (
      <div className="emptyState">
        No to-dos found. Add one from the left panel.
      </div>
    );
  }

  return (
    <div>
      {todos.map((t, idx) => (
        <TodoRow
          key={t.id}
          todo={t}
          displayNo={idx + 1}   // <-- UI number (1..n)
          onDelete={onDelete}
          onComplete={onComplete}
          onReopen={onReopen}
          onUpdate={onUpdate}
        />
      ))}
    </div>
  );
}
