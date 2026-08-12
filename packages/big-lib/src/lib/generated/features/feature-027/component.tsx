import { useMemo, useReducer } from 'react';
import type { Entry } from '../../shared/registry.js';
import {
  filterEntries,
  reduceFeature027,
  summarizeFeature027,
} from './logic.js';
import {
  initialFeature027State,
  type Feature027Props,
} from './types.js';

export function Feature027({ label, entries, onSelect }: Feature027Props) {
  const [state, dispatch] = useReducer(reduceFeature027, initialFeature027State);
  const visible = useMemo(
    () => filterEntries(entries, state.filter),
    [entries, state.filter],
  );
  const summary = useMemo(() => summarizeFeature027(entries), [entries]);

  return (
    <section data-testid="feature-027" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-027-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-027-filter"
        value={state.filter}
        onChange={(event) => dispatch({ type: 'filter', value: event.target.value })}
      />
      <ul>
        {visible.map((entry: Entry) => (
          <li
            key={entry.id}
            data-testid="feature-027-entry"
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

export default Feature027;
