import { useMemo, useReducer } from 'react';
import type { Entry } from '../../shared/registry.js';
import {
  filterEntries,
  reduceFeature003,
  summarizeFeature003,
} from './logic.js';
import {
  initialFeature003State,
  type Feature003Props,
} from './types.js';

export function Feature003({ label, entries, onSelect }: Feature003Props) {
  const [state, dispatch] = useReducer(reduceFeature003, initialFeature003State);
  const visible = useMemo(
    () => filterEntries(entries, state.filter),
    [entries, state.filter],
  );
  const summary = useMemo(() => summarizeFeature003(entries), [entries]);

  return (
    <section data-testid="feature-003" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-003-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-003-filter"
        value={state.filter}
        onChange={(event) => dispatch({ type: 'filter', value: event.target.value })}
      />
      <ul>
        {visible.map((entry: Entry) => (
          <li
            key={entry.id}
            data-testid="feature-003-entry"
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

export default Feature003;
