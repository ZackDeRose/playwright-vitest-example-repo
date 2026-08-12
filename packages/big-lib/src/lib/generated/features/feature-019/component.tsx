import { useMemo, useReducer } from 'react';
import type { Entry } from '../../shared/registry.js';
import {
  filterEntries,
  reduceFeature019,
  summarizeFeature019,
} from './logic.js';
import {
  initialFeature019State,
  type Feature019Props,
} from './types.js';

export function Feature019({ label, entries, onSelect }: Feature019Props) {
  const [state, dispatch] = useReducer(reduceFeature019, initialFeature019State);
  const visible = useMemo(
    () => filterEntries(entries, state.filter),
    [entries, state.filter],
  );
  const summary = useMemo(() => summarizeFeature019(entries), [entries]);

  return (
    <section data-testid="feature-019" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-019-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-019-filter"
        value={state.filter}
        onChange={(event) => dispatch({ type: 'filter', value: event.target.value })}
      />
      <ul>
        {visible.map((entry: Entry) => (
          <li
            key={entry.id}
            data-testid="feature-019-entry"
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

export default Feature019;
