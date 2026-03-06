export default function TaskCard({ task, onEdit, onDelete }) {
  const isCompleted = task.status === "completed";

  return (
    <article
      className="group flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white px-4 py-4 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
    >
      <header className="flex items-start justify-between gap-3">
        <h3 className="text-sm font-semibold tracking-tight">
          {task.title}
        </h3>
        <span
          className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide ${
            isCompleted
              ? "border border-neutral-300 bg-neutral-900 text-white"
              : "border border-neutral-300 text-neutral-600"
          }`}
        >
          {isCompleted ? "Completed" : "Pending"}
        </span>
      </header>

      {task.description && (
        <p className="mt-2 text-xs text-neutral-600 line-clamp-3">
          {task.description}
        </p>
      )}

      <footer className="mt-4 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => onEdit(task)}
          className="rounded-full border border-neutral-300 px-3 py-1 text-xs font-medium uppercase tracking-wide text-neutral-700 transition hover:border-black hover:text-black"
        >
          Edit
        </button>
        <button
          type="button"
          onClick={() => onDelete(task.id)}
          className="rounded-full border border-neutral-900 bg-neutral-900 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white transition hover:bg-white hover:text-neutral-900"
        >
          Delete
        </button>
      </footer>
    </article>
  );
}

