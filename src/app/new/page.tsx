"use client";

import { useState, type SubmitEvent } from "react";
import { useRouter } from "next/navigation";

export default function NewTodoPage() {
  const router = useRouter();
  const [todo, setTodo] = useState("");
  const [status, setStatus] = useState<"pending" | "completed">("pending");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: SubmitEvent) {
    event.preventDefault();

    if (!todo.trim()) {
      setError("Please enter a description.");
      return;
    }

    setError("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/todos-list", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          todo: todo.trim(),
          status: status === "completed",
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to add todo");
      }

      router.push("/todos-list");
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
      setIsSubmitting(false);
    }
  }

  return (
    <div className="mx-auto flex max-w-md flex-col gap-6 px-4 py-12">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Add a new todo</h1>
        <p className="mt-1 text-sm text-slate-500">
          Describe the task and set its status.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <div className="flex flex-col gap-2">
          <label htmlFor="todo" className="text-sm font-medium text-slate-700">
            Description
          </label>
          <textarea
            id="todo"
            value={todo}
            onChange={(event) => setTodo(event.target.value)}
            rows={4}
            placeholder="What needs to be done?"
            className="resize-none rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-800 outline-none transition-colors focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="status" className="text-sm font-medium text-slate-700">
            Status
          </label>
          <select
            id="status"
            value={status}
            onChange={(event) =>
              setStatus(event.target.value as "pending" | "completed")
            }
            className="rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-800 outline-none transition-colors focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
          >
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/30 transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Adding..." : "Add Todo"}
        </button>
      </form>
    </div>
  );
}
