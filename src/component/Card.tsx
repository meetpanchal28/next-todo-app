export type Todo = {
  id: number;
  todo: string;
  status: boolean;
};

export default function Card({ todo }: { todo: Todo }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex min-w-0 items-center gap-3">
        <span
          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 ${
            todo.status
              ? "border-indigo-600 bg-indigo-600"
              : "border-slate-300"
          }`}
        >
          {todo.status && (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={3}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-3.5 w-3.5 text-white"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
          )}
        </span>
        <p
          className={`truncate text-sm font-medium ${
            todo.status ? "text-slate-400 line-through" : "text-slate-800"
          }`}
        >
          {todo.todo}
        </p>
      </div>

      <span
        className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
          todo.status
            ? "bg-emerald-50 text-emerald-600"
            : "bg-amber-50 text-amber-600"
        }`}
      >
        {todo.status ? "Completed" : "Pending"}
      </span>
    </div>
  );
}
