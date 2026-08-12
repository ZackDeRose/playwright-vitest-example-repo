import { useMemo, useReducer } from 'react';
import type { Entry } from '../../shared/registry.js';
import {
  filterEntries,
  reduceFeature025,
  summarizeFeature025,
} from './logic.js';
import {
  initialFeature025State,
  type Feature025Props,
} from './types.js';

export function Feature025({ label, entries, onSelect }: Feature025Props) {
  const [state, dispatch] = useReducer(reduceFeature025, initialFeature025State);
  const visible = useMemo(
    () => filterEntries(entries, state.filter),
    [entries, state.filter],
  );
  const summary = useMemo(() => summarizeFeature025(entries), [entries]);

  return (
    <section data-testid="feature-025" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-025-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-025-filter"
        value={state.filter}
        onChange={(event) => dispatch({ type: 'filter', value: event.target.value })}
      />
      <ul>
        {visible.map((entry: Entry) => (
          <li
            key={entry.id}
            data-testid="feature-025-entry"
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

export default Feature025;
