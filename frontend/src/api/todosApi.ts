import type { Todo } from "../types/todo";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";
const TODOS_URL = `${API_BASE_URL}/todos`;

async function request(url: string, method = "GET", body?: unknown) {
  const response = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) {
    throw new Error(`${method} ${url} failed with status ${response.status}`);
  }

  return response;
}

export async function getTodos(): Promise<Todo[]> {
  const response = await request(TODOS_URL);
  return response.json();
}

export async function createTodo(todo: Omit<Todo, "id">): Promise<Todo> {
  const response = await request(TODOS_URL, "POST", todo);
  return response.json();
}

export async function updateTodo(todo: Todo): Promise<Todo> {
  const response = await request(`${TODOS_URL}/${todo.id}`, "PUT", todo);
  return response.json();
}

export async function deleteTodo(id: number): Promise<void> {
  await request(`${TODOS_URL}/${id}`, "DELETE");
}
