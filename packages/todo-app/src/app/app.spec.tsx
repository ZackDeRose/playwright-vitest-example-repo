import { fireEvent, render, screen, within } from '@testing-library/react';

import App from './app';

describe('App', () => {
  it('renders the todo shell', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /todos/i })).toBeInTheDocument();
    expect(screen.getByTestId('todo-list').children).toHaveLength(0);
    expect(screen.getByTestId('remaining-count')).toHaveTextContent('0 left');
  });

  it('adds a todo via the form', () => {
    render(<App />);
    fireEvent.change(screen.getByTestId('new-todo-input'), {
      target: { value: 'ship demo' },
    });
    fireEvent.click(screen.getByTestId('add-todo'));

    const items = screen.getAllByTestId('todo-item');
    expect(items).toHaveLength(1);
    expect(within(items[0]).getByTestId('todo-title')).toHaveTextContent(
      'ship demo',
    );
    expect(screen.getByTestId('remaining-count')).toHaveTextContent('1 left');
  });

  it('removes a todo via the × button', () => {
    render(<App />);
    fireEvent.change(screen.getByTestId('new-todo-input'), {
      target: { value: 'delete me' },
    });
    fireEvent.click(screen.getByTestId('add-todo'));
    expect(screen.getAllByTestId('todo-item')).toHaveLength(1);

    fireEvent.click(screen.getByTestId('remove-todo'));
    expect(screen.queryAllByTestId('todo-item')).toHaveLength(0);
    expect(screen.getByTestId('remaining-count')).toHaveTextContent('0 left');
  });

  it('filters between active and completed', () => {
    render(<App />);
    for (const value of ['first', 'second']) {
      fireEvent.change(screen.getByTestId('new-todo-input'), {
        target: { value },
      });
      fireEvent.click(screen.getByTestId('add-todo'));
    }

    const [firstToggle] = screen.getAllByTestId('toggle-todo');
    fireEvent.click(firstToggle);

    fireEvent.click(screen.getByTestId('filter-active'));
    expect(screen.getAllByTestId('todo-item')).toHaveLength(1);

    fireEvent.click(screen.getByTestId('filter-completed'));
    expect(screen.getAllByTestId('todo-item')).toHaveLength(1);
    expect(screen.getByTestId('remaining-count')).toHaveTextContent('1 left');
  });
});
