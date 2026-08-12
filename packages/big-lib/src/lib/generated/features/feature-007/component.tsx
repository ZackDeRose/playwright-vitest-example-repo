import { useMemo, useReducer } from 'react';
import type { Entry } from '../../shared/registry.js';
import {
  filterEntries,
  reduceFeature007,
  summarizeFeature007,
} from './logic.js';
import {
  initialFeature007State,
  type Feature007Props,
} from './types.js';

export function Feature007({ label, entries, onSelect }: Feature007Props) {
  const [state, dispatch] = useReducer(reduceFeature007, initialFeature007State);
  const visible = useMemo(
    () => filterEntries(entries, state.filter),
    [entries, state.filter],
  );
  const summary = useMemo(() => summarizeFeature007(entries), [entries]);

  return (
    <section data-testid="feature-007" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-007-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-007-filter"
        value={state.filter}
        onChange={(event) => dispatch({ type: 'filter', value: event.target.value })}
      />
      <ul>
        {visible.map((entry: Entry) => (
          <li
            key={entry.id}
            data-testid="feature-007-entry"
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

export default Feature007;
