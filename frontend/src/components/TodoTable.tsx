import type { Todo } from "../types/todo";

interface TodoTableProps {
  todos: Todo[];
  emptyMessage: string;
  editingId: number | null;
  busy: boolean;
  onEdit: (todo: Todo) => void;
  onDelete: (id: number) => void;
}

export function TodoTable({
  todos,
  emptyMessage,
  editingId,
  busy,
  onEdit,
  onDelete,
}: TodoTableProps) {
  if (todos.length === 0) {
    return (
      <div className="rounded-box border border-base-300 bg-base-200/50 p-6 text-center text-sm text-base-content/70">
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-box border border-base-300">
      <table className="table table-zebra">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Completed Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {todos.map((todo) => {
            return (
              <tr
                key={todo.id}
                className={editingId === todo.id ? "bg-base-200" : undefined}
              >
                <td className="font-mono text-sm">
                  {todo.id < 0 ? "Saving..." : todo.id}
                </td>
                <td>{todo.title}</td>
                <td>
                  <span
                    className={
                      todo.completed
                        ? "badge badge-success badge-soft"
                        : "badge badge-warning badge-soft"
                    }
                  >
                    {todo.completed ? "Completed" : "Pending"}
                  </span>
                </td>
                <td>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      className="btn btn-outline btn-xs"
                      onClick={() => onEdit(todo)}
                      disabled={busy}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="btn btn-error btn-outline btn-xs"
                      onClick={() => onDelete(todo.id)}
                      disabled={busy}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
