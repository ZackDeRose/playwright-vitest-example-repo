import { useMemo, useReducer } from 'react';
import type { Entry } from '../../shared/registry.js';
import {
  filterEntries,
  reduceFeature033,
  summarizeFeature033,
} from './logic.js';
import {
  initialFeature033State,
  type Feature033Props,
} from './types.js';

export function Feature033({ label, entries, onSelect }: Feature033Props) {
  const [state, dispatch] = useReducer(reduceFeature033, initialFeature033State);
  const visible = useMemo(
    () => filterEntries(entries, state.filter),
    [entries, state.filter],
  );
  const summary = useMemo(() => summarizeFeature033(entries), [entries]);

  return (
    <section data-testid="feature-033" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-033-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-033-filter"
        value={state.filter}
        onChange={(event) => dispatch({ type: 'filter', value: event.target.value })}
      />
      <ul>
        {visible.map((entry: Entry) => (
          <li
            key={entry.id}
            data-testid="feature-033-entry"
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

export default Feature033;
