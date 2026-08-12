import { useMemo, useState } from 'react';
import { summarize } from '@org/todo-utils';
import styles from './app.module.css';
import {
  addTodo,
  filterTodos,
  remainingCount,
  removeTodo,
  toggleTodo,
  type Filter,
  type Todo,
} from './todos';

export function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [draft, setDraft] = useState('');
  const [filter, setFilter] = useState<Filter>('all');

  const visible = useMemo(() => filterTodos(todos, filter), [todos, filter]);
  const remaining = remainingCount(todos);

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTodos((prev) => addTodo(prev, draft));
    setDraft('');
  };

  return (
    <main className={styles['app']} data-testid="todo-app">
      <h1>Todos</h1>

      <form onSubmit={submit}>
        <label htmlFor="new-todo" className={styles['sr-only']}>
          What needs to be done?
        </label>
        <input
          id="new-todo"
          data-testid="new-todo-input"
          placeholder="What needs to be done?"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
        />
        <button type="submit" data-testid="add-todo">
          Add
        </button>
      </form>

      <ul data-testid="todo-list">
        {visible.map((todo) => (
          <li key={todo.id} data-testid="todo-item">
            <label>
              <input
                type="checkbox"
                data-testid="toggle-todo"
                checked={todo.completed}
                onChange={() => setTodos((prev) => toggleTodo(prev, todo.id))}
              />
              <span
                data-testid="todo-title"
                data-completed={todo.completed ? 'true' : 'false'}
              >
                {todo.title}
              </span>
            </label>
            <button
              type="button"
              data-testid="remove-todo"
              onClick={() => setTodos((prev) => removeTodo(prev, todo.id))}
              aria-label={`Remove ${todo.title}`}
            >
              ×
            </button>
          </li>
        ))}
      </ul>

      <footer>
        <span data-testid="remaining-count">{remaining} left</span>
        <span data-testid="summary">{summarize(remaining, todos.length)}</span>
        <div role="group" aria-label="Filter todos">
          {(['all', 'active', 'completed'] as const).map((option) => (
            <button
              type="button"
              key={option}
              data-testid={`filter-${option}`}
              data-active={filter === option ? 'true' : 'false'}
              onClick={() => setFilter(option)}
            >
              {option}
            </button>
          ))}
        </div>
      </footer>
    </main>
  );
}

export default App;
