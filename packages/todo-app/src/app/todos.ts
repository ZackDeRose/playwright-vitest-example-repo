export interface Todo {
  id: string;
  title: string;
  completed: boolean;
}

let counter = 0;
const nextId = () => `t-${Date.now()}-${counter++}`;

export function addTodo(todos: Todo[], title: string): Todo[] {
  const trimmed = title.trim();
  if (!trimmed) return todos;
  return [...todos, { id: nextId(), title: trimmed, completed: false }];
}

export function toggleTodo(todos: Todo[], id: string): Todo[] {
  return todos.map((todo) =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo,
  );
}

export function removeTodo(todos: Todo[], id: string): Todo[] {
  return todos.filter((todo) => todo.id !== id);
}

export function remainingCount(todos: Todo[]): number {
  return todos.filter((todo) => !todo.completed).length;
}

export type Filter = 'all' | 'active' | 'completed';

export function filterTodos(todos: Todo[], filter: Filter): Todo[] {
  switch (filter) {
    case 'active':
      return todos.filter((todo) => !todo.completed);
    case 'completed':
      return todos.filter((todo) => todo.completed);
    default:
      return todos;
  }
}
