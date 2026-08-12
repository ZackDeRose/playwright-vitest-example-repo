import { useMemo, useReducer } from 'react';
import type { Entry } from '../../shared/registry.js';
import {
  filterEntries,
  reduceFeature041,
  summarizeFeature041,
} from './logic.js';
import {
  initialFeature041State,
  type Feature041Props,
} from './types.js';

export function Feature041({ label, entries, onSelect }: Feature041Props) {
  const [state, dispatch] = useReducer(reduceFeature041, initialFeature041State);
  const visible = useMemo(
    () => filterEntries(entries, state.filter),
    [entries, state.filter],
  );
  const summary = useMemo(() => summarizeFeature041(entries), [entries]);

  return (
    <section data-testid="feature-041" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-041-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-041-filter"
        value={state.filter}
        onChange={(event) => dispatch({ type: 'filter', value: event.target.value })}
      />
      <ul>
        {visible.map((entry: Entry) => (
          <li
            key={entry.id}
            data-testid="feature-041-entry"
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

export default Feature041;
