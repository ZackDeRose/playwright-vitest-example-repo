import {
  addTodo,
  toggleTodo,
  removeTodo,
  remainingCount,
  filterTodos,
} from './todos';

describe('todos model', () => {
  it('adds a trimmed todo', () => {
    const result = addTodo([], '  buy milk  ');
    expect(result).toHaveLength(1);
    expect(result[0].title).toBe('buy milk');
    expect(result[0].completed).toBe(false);
  });

  it('ignores empty titles', () => {
    expect(addTodo([], '   ')).toHaveLength(0);
  });

  it('toggles completion', () => {
    const [todo] = addTodo([], 'walk dog');
    const toggled = toggleTodo([todo], todo.id);
    expect(toggled[0].completed).toBe(true);
    expect(toggleTodo(toggled, todo.id)[0].completed).toBe(false);
  });

  it('removes a todo', () => {
    const list = addTodo(addTodo([], 'a'), 'b');
    const removed = removeTodo(list, list[0].id);
    expect(removed).toHaveLength(1);
    expect(removed[0].title).toBe('b');
  });

  it('counts remaining', () => {
    const list = addTodo(addTodo([], 'a'), 'b');
    expect(remainingCount(list)).toBe(2);
    expect(remainingCount(toggleTodo(list, list[0].id))).toBe(1);
  });

  it('filters todos', () => {
    const list = addTodo(addTodo([], 'a'), 'b');
    const toggled = toggleTodo(list, list[0].id);
    expect(filterTodos(toggled, 'all')).toHaveLength(2);
    expect(filterTodos(toggled, 'active')).toHaveLength(1);
    expect(filterTodos(toggled, 'completed')).toHaveLength(1);
  });
});
