import { useMemo, useReducer } from 'react';
import type { Entry } from '../../shared/registry.js';
import {
  filterEntries,
  reduceFeature054,
  summarizeFeature054,
} from './logic.js';
import {
  initialFeature054State,
  type Feature054Props,
} from './types.js';

export function Feature054({ label, entries, onSelect }: Feature054Props) {
  const [state, dispatch] = useReducer(reduceFeature054, initialFeature054State);
  const visible = useMemo(
    () => filterEntries(entries, state.filter),
    [entries, state.filter],
  );
  const summary = useMemo(() => summarizeFeature054(entries), [entries]);

  return (
    <section data-testid="feature-054" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-054-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-054-filter"
        value={state.filter}
        onChange={(event) => dispatch({ type: 'filter', value: event.target.value })}
      />
      <ul>
        {visible.map((entry: Entry) => (
          <li
            key={entry.id}
            data-testid="feature-054-entry"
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

export default Feature054;
