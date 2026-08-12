import { useMemo, useReducer } from 'react';
import type { Entry } from '../../shared/registry.js';
import {
  filterEntries,
  reduceFeature053,
  summarizeFeature053,
} from './logic.js';
import {
  initialFeature053State,
  type Feature053Props,
} from './types.js';

export function Feature053({ label, entries, onSelect }: Feature053Props) {
  const [state, dispatch] = useReducer(reduceFeature053, initialFeature053State);
  const visible = useMemo(
    () => filterEntries(entries, state.filter),
    [entries, state.filter],
  );
  const summary = useMemo(() => summarizeFeature053(entries), [entries]);

  return (
    <section data-testid="feature-053" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-053-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-053-filter"
        value={state.filter}
        onChange={(event) => dispatch({ type: 'filter', value: event.target.value })}
      />
      <ul>
        {visible.map((entry: Entry) => (
          <li
            key={entry.id}
            data-testid="feature-053-entry"
            data-selected={state.selectedId === entry.id ? 'true' : 'false'}
          >
            <button
              type="button"
              onClick={() => {
                dispatch({ type: 'select', id: entry.id });
                onSelect?.(entry);
              }}
            >
              {entry.name} — {entry.score}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Feature053;
