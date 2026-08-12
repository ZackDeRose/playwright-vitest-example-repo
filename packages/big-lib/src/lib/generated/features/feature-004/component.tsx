import { useMemo, useReducer } from 'react';
import type { Entry } from '../../shared/registry.js';
import {
  filterEntries,
  reduceFeature004,
  summarizeFeature004,
} from './logic.js';
import {
  initialFeature004State,
  type Feature004Props,
} from './types.js';

export function Feature004({ label, entries, onSelect }: Feature004Props) {
  const [state, dispatch] = useReducer(reduceFeature004, initialFeature004State);
  const visible = useMemo(
    () => filterEntries(entries, state.filter),
    [entries, state.filter],
  );
  const summary = useMemo(() => summarizeFeature004(entries), [entries]);

  return (
    <section data-testid="feature-004" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-004-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-004-filter"
        value={state.filter}
        onChange={(event) => dispatch({ type: 'filter', value: event.target.value })}
      />
      <ul>
        {visible.map((entry: Entry) => (
          <li
            key={entry.id}
            data-testid="feature-004-entry"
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

export default Feature004;
