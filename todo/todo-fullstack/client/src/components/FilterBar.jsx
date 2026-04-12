export default function FilterBar({ filter, setFilter }) {
  const current = filter ?? "";

  return (
    <>
      <button
        className={`chip ${current === "" ? "chipActive" : ""}`}
        onClick={() => setFilter(null)}
        type="button"
      >
        All
      </button>

      <button
        className={`chip ${current === "pending" ? "chipActive" : ""}`}
        onClick={() => setFilter("pending")}
        type="button"
      >
        Pending
      </button>

      <button
        className={`chip ${current === "completed" ? "chipActive" : ""}`}
        onClick={() => setFilter("completed")}
        type="button"
      >
        Completed
      </button>
    </>
  );
}
