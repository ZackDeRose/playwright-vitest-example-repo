import { useMemo, useReducer } from 'react';
import type { Entry } from '../../shared/registry.js';
import {
  filterEntries,
  reduceFeature010,
  summarizeFeature010,
} from './logic.js';
import {
  initialFeature010State,
  type Feature010Props,
} from './types.js';

export function Feature010({ label, entries, onSelect }: Feature010Props) {
  const [state, dispatch] = useReducer(reduceFeature010, initialFeature010State);
  const visible = useMemo(
    () => filterEntries(entries, state.filter),
    [entries, state.filter],
  );
  const summary = useMemo(() => summarizeFeature010(entries), [entries]);

  return (
    <section data-testid="feature-010" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-010-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-010-filter"
        value={state.filter}
        onChange={(event) => dispatch({ type: 'filter', value: event.target.value })}
      />
      <ul>
        {visible.map((entry: Entry) => (
          <li
            key={entry.id}
            data-testid="feature-010-entry"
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

export default Feature010;
