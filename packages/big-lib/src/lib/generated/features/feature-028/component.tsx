import { useMemo, useReducer } from 'react';
import type { Entry } from '../../shared/registry.js';
import {
  filterEntries,
  reduceFeature028,
  summarizeFeature028,
} from './logic.js';
import {
  initialFeature028State,
  type Feature028Props,
} from './types.js';

export function Feature028({ label, entries, onSelect }: Feature028Props) {
  const [state, dispatch] = useReducer(reduceFeature028, initialFeature028State);
  const visible = useMemo(
    () => filterEntries(entries, state.filter),
    [entries, state.filter],
  );
  const summary = useMemo(() => summarizeFeature028(entries), [entries]);

  return (
    <section data-testid="feature-028" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-028-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-028-filter"
        value={state.filter}
        onChange={(event) => dispatch({ type: 'filter', value: event.target.value })}
      />
      <ul>
        {visible.map((entry: Entry) => (
          <li
            key={entry.id}
            data-testid="feature-028-entry"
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

export default Feature028;
