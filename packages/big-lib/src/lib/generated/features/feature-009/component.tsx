import { useMemo, useReducer } from 'react';
import type { Entry } from '../../shared/registry.js';
import {
  filterEntries,
  reduceFeature009,
  summarizeFeature009,
} from './logic.js';
import {
  initialFeature009State,
  type Feature009Props,
} from './types.js';

export function Feature009({ label, entries, onSelect }: Feature009Props) {
  const [state, dispatch] = useReducer(reduceFeature009, initialFeature009State);
  const visible = useMemo(
    () => filterEntries(entries, state.filter),
    [entries, state.filter],
  );
  const summary = useMemo(() => summarizeFeature009(entries), [entries]);

  return (
    <section data-testid="feature-009" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-009-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-009-filter"
        value={state.filter}
        onChange={(event) => dispatch({ type: 'filter', value: event.target.value })}
      />
      <ul>
        {visible.map((entry: Entry) => (
          <li
            key={entry.id}
            data-testid="feature-009-entry"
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

export default Feature009;
