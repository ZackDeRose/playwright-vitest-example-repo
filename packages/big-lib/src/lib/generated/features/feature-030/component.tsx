import { useMemo, useReducer } from 'react';
import type { Entry } from '../../shared/registry.js';
import {
  filterEntries,
  reduceFeature030,
  summarizeFeature030,
} from './logic.js';
import {
  initialFeature030State,
  type Feature030Props,
} from './types.js';

export function Feature030({ label, entries, onSelect }: Feature030Props) {
  const [state, dispatch] = useReducer(reduceFeature030, initialFeature030State);
  const visible = useMemo(
    () => filterEntries(entries, state.filter),
    [entries, state.filter],
  );
  const summary = useMemo(() => summarizeFeature030(entries), [entries]);

  return (
    <section data-testid="feature-030" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-030-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-030-filter"
        value={state.filter}
        onChange={(event) => dispatch({ type: 'filter', value: event.target.value })}
      />
      <ul>
        {visible.map((entry: Entry) => (
          <li
            key={entry.id}
            data-testid="feature-030-entry"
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

export default Feature030;
