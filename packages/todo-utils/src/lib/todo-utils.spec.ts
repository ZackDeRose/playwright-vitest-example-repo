import { pluralize, summarize } from './todo-utils.js';

describe('pluralize', () => {
  it('returns singular for 1', () => {
    expect(pluralize(1, 'todo')).toBe('todo');
  });

  it('returns plural for 0 and >1', () => {
    expect(pluralize(0, 'todo')).toBe('todos');
    expect(pluralize(3, 'todo')).toBe('todos');
  });

  it('accepts irregular plural', () => {
    expect(pluralize(2, 'goose', 'geese')).toBe('geese');
  });
});

describe('summarize', () => {
  it('handles empty list', () => {
    expect(summarize(0, 0)).toBe('No todos yet');
  });

  it('celebrates completion', () => {
    expect(summarize(0, 3)).toBe('All 3 done');
  });

  it('describes progress', () => {
    expect(summarize(2, 3)).toBe('2 of 3 todos left');
    expect(summarize(1, 1)).toBe('1 of 1 todo left');
  });
});
