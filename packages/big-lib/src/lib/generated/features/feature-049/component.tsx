import { useMemo, useReducer } from 'react';
import type { Entry } from '../../shared/registry.js';
import {
  filterEntries,
  reduceFeature049,
  summarizeFeature049,
} from './logic.js';
import {
  initialFeature049State,
  type Feature049Props,
} from './types.js';

export function Feature049({ label, entries, onSelect }: Feature049Props) {
  const [state, dispatch] = useReducer(reduceFeature049, initialFeature049State);
  const visible = useMemo(
    () => filterEntries(entries, state.filter),
    [entries, state.filter],
  );
  const summary = useMemo(() => summarizeFeature049(entries), [entries]);

  return (
    <section data-testid="feature-049" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-049-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-049-filter"
        value={state.filter}
        onChange={(event) => dispatch({ type: 'filter', value: event.target.value })}
      />
      <ul>
        {visible.map((entry: Entry) => (
          <li
            key={entry.id}
            data-testid="feature-049-entry"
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

export default Feature049;
