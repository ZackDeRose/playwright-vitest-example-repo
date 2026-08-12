import { useMemo, useReducer } from 'react';
import type { Entry } from '../../shared/registry.js';
import {
  filterEntries,
  reduceFeature005,
  summarizeFeature005,
} from './logic.js';
import {
  initialFeature005State,
  type Feature005Props,
} from './types.js';

export function Feature005({ label, entries, onSelect }: Feature005Props) {
  const [state, dispatch] = useReducer(reduceFeature005, initialFeature005State);
  const visible = useMemo(
    () => filterEntries(entries, state.filter),
    [entries, state.filter],
  );
  const summary = useMemo(() => summarizeFeature005(entries), [entries]);

  return (
    <section data-testid="feature-005" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-005-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-005-filter"
        value={state.filter}
        onChange={(event) => dispatch({ type: 'filter', value: event.target.value })}
      />
      <ul>
        {visible.map((entry: Entry) => (
          <li
            key={entry.id}
            data-testid="feature-005-entry"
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

export default Feature005;
