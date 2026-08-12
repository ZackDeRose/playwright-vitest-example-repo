import { useMemo, useReducer } from 'react';
import type { Entry } from '../../shared/registry.js';
import {
  filterEntries,
  reduceFeature002,
  summarizeFeature002,
} from './logic.js';
import {
  initialFeature002State,
  type Feature002Props,
} from './types.js';

export function Feature002({ label, entries, onSelect }: Feature002Props) {
  const [state, dispatch] = useReducer(reduceFeature002, initialFeature002State);
  const visible = useMemo(
    () => filterEntries(entries, state.filter),
    [entries, state.filter],
  );
  const summary = useMemo(() => summarizeFeature002(entries), [entries]);

  return (
    <section data-testid="feature-002" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-002-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-002-filter"
        value={state.filter}
        onChange={(event) => dispatch({ type: 'filter', value: event.target.value })}
      />
      <ul>
        {visible.map((entry: Entry) => (
          <li
            key={entry.id}
            data-testid="feature-002-entry"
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

export default Feature002;
