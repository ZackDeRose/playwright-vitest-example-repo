import { useMemo, useReducer } from 'react';
import type { Entry } from '../../shared/registry.js';
import {
  filterEntries,
  reduceFeature016,
  summarizeFeature016,
} from './logic.js';
import {
  initialFeature016State,
  type Feature016Props,
} from './types.js';

export function Feature016({ label, entries, onSelect }: Feature016Props) {
  const [state, dispatch] = useReducer(reduceFeature016, initialFeature016State);
  const visible = useMemo(
    () => filterEntries(entries, state.filter),
    [entries, state.filter],
  );
  const summary = useMemo(() => summarizeFeature016(entries), [entries]);

  return (
    <section data-testid="feature-016" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-016-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-016-filter"
        value={state.filter}
        onChange={(event) => dispatch({ type: 'filter', value: event.target.value })}
      />
      <ul>
        {visible.map((entry: Entry) => (
          <li
            key={entry.id}
            data-testid="feature-016-entry"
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

export default Feature016;
