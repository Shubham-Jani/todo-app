import { useEffect, useState } from "react";
import {
  createTodo,
  deleteTodo,
  getTodos,
  updateTodo,
} from "./api/todosApi";
import { Pagination } from "./components/Pagination";
import { SearchBar } from "./components/SearchBar";
import { TodoForm } from "./components/TodoForm";
import { TodoTable } from "./components/TodoTable";
import type { Todo } from "./types/todo";

const PAGE_SIZE = 10;
const SEARCH_DEBOUNCE_MS = 500;
const DEFAULT_USER_ID = 1;

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);
  const [busy, setBusy] = useState(false);

  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  async function loadTodos() {
    setLoading(true);
    setLoadError(null);

    try {
      setTodos(await getTodos());
    } catch (err) {
      console.error(err);
      setLoadError("Could not load todos. Check that the API is running.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadTodos();
  }, []);

  useEffect(() => {
    if (searchInput === debouncedSearch) {
      return;
    }

    const timer = window.setTimeout(() => {
      setDebouncedSearch(searchInput);
      setCurrentPage(1);
    }, SEARCH_DEBOUNCE_MS);

    return () => window.clearTimeout(timer);
  }, [searchInput, debouncedSearch]);

  const query = debouncedSearch.trim().toLowerCase();
  const filteredTodos = query
    ? todos.filter((todo) => todo.title.toLowerCase().includes(query))
    : todos;

  const totalPages = Math.max(1, Math.ceil(filteredTodos.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const paginatedTodos = filteredTodos.slice(startIndex, startIndex + PAGE_SIZE);

  async function handleCreate(title: string, completed: boolean) {
    const newTodo = { title, completed, userId: DEFAULT_USER_ID };

    // Negative so it can't clash with a real ID from the database
    const tempId = -Date.now();
    setTodos((prev) => [...prev, { id: tempId, ...newTodo }]);

    // New todos go at the end, so jump to the last page to show it
    if (title.toLowerCase().includes(query)) {
      setCurrentPage(Math.ceil((filteredTodos.length + 1) / PAGE_SIZE));
    }

    setActionError(null);
    setBusy(true);
    try {
      const created = await createTodo(newTodo);
      setTodos((prev) => prev.map((todo) => (todo.id === tempId ? created : todo)));
      return true;
    } catch (err) {
      console.error(err);
      setTodos((prev) => prev.filter((todo) => todo.id !== tempId));
      setActionError("Could not create todo.");
      return false;
    } finally {
      setBusy(false);
    }
  }

  async function handleUpdate(todo: Todo) {
    setActionError(null);
    setBusy(true);
    try {
      const updated = await updateTodo(todo);
      setTodos((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
      setEditingTodo(null);
      return true;
    } catch (err) {
      console.error(err);
      setActionError("Could not update todo.");
      return false;
    } finally {
      setBusy(false);
    }
  }

  function handleSubmit(title: string, completed: boolean) {
    return editingTodo
      ? handleUpdate({ ...editingTodo, title, completed })
      : handleCreate(title, completed);
  }

  async function handleDelete(id: number) {
    if (!window.confirm("Are you sure you want to delete this todo?")) {
      return;
    }

    setActionError(null);
    setBusy(true);
    try {
      await deleteTodo(id);
      setTodos((prev) => prev.filter((todo) => todo.id !== id));
      if (editingTodo?.id === id) {
        setEditingTodo(null);
      }
    } catch (err) {
      console.error(err);
      setActionError("Could not delete todo.");
    } finally {
      setBusy(false);
    }
  }

  const emptyMessage = query
    ? `No todos match "${debouncedSearch.trim()}".`
    : "No todos yet.";

  return (
    <main className="mx-auto max-w-4xl">
      <div className="card border border-base-300 bg-base-100 shadow-sm">
        <div className="card-body gap-4">
          <header className="flex items-baseline justify-between border-b border-base-300 pb-3">
            <h1 className="text-2xl font-bold">Todos</h1>
            <p className="grow-0 text-sm text-base-content/70">
              {query
                ? `Showing ${filteredTodos.length} of ${todos.length}`
                : `Total items: ${todos.length}`}
            </p>
          </header>

          {loading && (
            <div
              className="flex items-center justify-center gap-3 py-8 text-base-content/70"
              role="status"
            >
              <span className="loading loading-spinner loading-md text-primary" />
              <span>Loading todos...</span>
            </div>
          )}

          {!loading && loadError && (
            <div className="alert alert-error" role="alert">
              <span>{loadError}</span>
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => void loadTodos()}
              >
                Retry
              </button>
            </div>
          )}

          {!loading && !loadError && (
            <>
              {actionError && (
                <div className="alert alert-error" role="alert">
                  <span>{actionError}</span>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => setActionError(null)}
                  >
                    Dismiss
                  </button>
                </div>
              )}

              <TodoForm
                editingTodo={editingTodo}
                busy={busy}
                onSubmit={handleSubmit}
                onCancelEdit={() => setEditingTodo(null)}
              />

              <div className="flex justify-end">
                <SearchBar value={searchInput} onChange={setSearchInput} />
              </div>

              <TodoTable
                todos={paginatedTodos}
                emptyMessage={emptyMessage}
                editingId={editingTodo?.id ?? null}
                busy={busy}
                onEdit={(todo) => {
                  setActionError(null);
                  setEditingTodo(todo);
                }}
                onDelete={(id) => void handleDelete(id)}
              />

              {filteredTodos.length > 0 && (
                <Pagination
                  currentPage={safePage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                />
              )}
            </>
          )}
        </div>
      </div>
    </main>
  );
}

export default App;
