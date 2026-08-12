import { useMemo, useReducer } from 'react';
import type { Entry } from '../../shared/registry.js';
import {
  filterEntries,
  reduceFeature018,
  summarizeFeature018,
} from './logic.js';
import {
  initialFeature018State,
  type Feature018Props,
} from './types.js';

export function Feature018({ label, entries, onSelect }: Feature018Props) {
  const [state, dispatch] = useReducer(reduceFeature018, initialFeature018State);
  const visible = useMemo(
    () => filterEntries(entries, state.filter),
    [entries, state.filter],
  );
  const summary = useMemo(() => summarizeFeature018(entries), [entries]);

  return (
    <section data-testid="feature-018" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-018-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-018-filter"
        value={state.filter}
        onChange={(event) => dispatch({ type: 'filter', value: event.target.value })}
      />
      <ul>
        {visible.map((entry: Entry) => (
          <li
            key={entry.id}
            data-testid="feature-018-entry"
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

export default Feature018;
