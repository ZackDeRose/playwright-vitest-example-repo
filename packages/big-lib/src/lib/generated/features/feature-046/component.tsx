import { useMemo, useReducer } from 'react';
import type { Entry } from '../../shared/registry.js';
import {
  filterEntries,
  reduceFeature046,
  summarizeFeature046,
} from './logic.js';
import {
  initialFeature046State,
  type Feature046Props,
} from './types.js';

export function Feature046({ label, entries, onSelect }: Feature046Props) {
  const [state, dispatch] = useReducer(reduceFeature046, initialFeature046State);
  const visible = useMemo(
    () => filterEntries(entries, state.filter),
    [entries, state.filter],
  );
  const summary = useMemo(() => summarizeFeature046(entries), [entries]);

  return (
    <section data-testid="feature-046" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-046-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-046-filter"
        value={state.filter}
        onChange={(event) => dispatch({ type: 'filter', value: event.target.value })}
      />
      <ul>
        {visible.map((entry: Entry) => (
          <li
            key={entry.id}
            data-testid="feature-046-entry"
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

export default Feature046;
