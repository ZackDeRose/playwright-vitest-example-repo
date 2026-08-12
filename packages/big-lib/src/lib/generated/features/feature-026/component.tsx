import { useMemo, useReducer } from 'react';
import type { Entry } from '../../shared/registry.js';
import {
  filterEntries,
  reduceFeature026,
  summarizeFeature026,
} from './logic.js';
import {
  initialFeature026State,
  type Feature026Props,
} from './types.js';

export function Feature026({ label, entries, onSelect }: Feature026Props) {
  const [state, dispatch] = useReducer(reduceFeature026, initialFeature026State);
  const visible = useMemo(
    () => filterEntries(entries, state.filter),
    [entries, state.filter],
  );
  const summary = useMemo(() => summarizeFeature026(entries), [entries]);

  return (
    <section data-testid="feature-026" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-026-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-026-filter"
        value={state.filter}
        onChange={(event) => dispatch({ type: 'filter', value: event.target.value })}
      />
      <ul>
        {visible.map((entry: Entry) => (
          <li
            key={entry.id}
            data-testid="feature-026-entry"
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

export default Feature026;
