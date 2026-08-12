import { useMemo, useReducer } from 'react';
import type { Entry } from '../../shared/registry.js';
import {
  filterEntries,
  reduceFeature057,
  summarizeFeature057,
} from './logic.js';
import {
  initialFeature057State,
  type Feature057Props,
} from './types.js';

export function Feature057({ label, entries, onSelect }: Feature057Props) {
  const [state, dispatch] = useReducer(reduceFeature057, initialFeature057State);
  const visible = useMemo(
    () => filterEntries(entries, state.filter),
    [entries, state.filter],
  );
  const summary = useMemo(() => summarizeFeature057(entries), [entries]);

  return (
    <section data-testid="feature-057" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-057-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-057-filter"
        value={state.filter}
        onChange={(event) => dispatch({ type: 'filter', value: event.target.value })}
      />
      <ul>
        {visible.map((entry: Entry) => (
          <li
            key={entry.id}
            data-testid="feature-057-entry"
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

export default Feature057;
