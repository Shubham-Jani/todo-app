import { useEffect, useState, type FormEvent } from "react";
import type { Todo } from "../types/todo";

interface TodoFormProps {
  editingTodo: Todo | null;
  busy: boolean;
  onSubmit: (title: string, completed: boolean) => Promise<boolean>;
  onCancelEdit: () => void;
}

export function TodoForm({
  editingTodo,
  busy,
  onSubmit,
  onCancelEdit,
}: TodoFormProps) {
  const [title, setTitle] = useState("");
  const [completed, setCompleted] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    if (editingTodo) {
      setTitle(editingTodo.title);
      setCompleted(editingTodo.completed);
    } else {
      setTitle("");
      setCompleted(false);
    }
    setValidationError(null);
  }, [editingTodo]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setValidationError("Title is required.");
      return;
    }

    setValidationError(null);
    const succeeded = await onSubmit(trimmedTitle, completed);
    if (succeeded && !editingTodo) {
      setTitle("");
      setCompleted(false);
    }
  }

  return (
    <form
      onSubmit={(e) => void handleSubmit(e)}
      className="rounded-box border border-base-300 bg-base-200/40 p-4"
      noValidate
    >
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-base font-semibold">
          {editingTodo ? `Edit Todo #${editingTodo.id}` : "Add New Todo"}
        </h2>
        {editingTodo && (
          <button
            type="button"
            className="btn btn-ghost btn-xs"
            onClick={onCancelEdit}
            disabled={busy}
          >
            Cancel
          </button>
        )}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
        <div className="flex-1">
          <input
            type="text"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (validationError) setValidationError(null);
            }}
            maxLength={200}
            placeholder="Enter todo title..."
            aria-label="Todo title"
            aria-invalid={Boolean(validationError)}
            className={
              validationError
                ? "input input-bordered input-error w-full"
                : "input input-bordered w-full"
            }
            disabled={busy}
          />
          {validationError && (
            <p className="mt-1 text-sm text-error" role="alert">
              {validationError}
            </p>
          )}
        </div>

        <label className="label cursor-pointer justify-start gap-2 sm:mt-1.5">
          <input
            type="checkbox"
            checked={completed}
            onChange={(e) => setCompleted(e.target.checked)}
            className="checkbox checkbox-primary checkbox-sm"
            disabled={busy}
          />
          <span className="label-text text-sm">Completed</span>
        </label>

        <button
          type="submit"
          className="btn btn-primary sm:self-start"
          disabled={busy}
        >
          {editingTodo ? "Update Todo" : "Add Todo"}
        </button>
      </div>
    </form>
  );
}
