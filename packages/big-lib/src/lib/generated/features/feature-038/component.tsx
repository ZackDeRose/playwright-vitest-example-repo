import { useMemo, useReducer } from 'react';
import type { Entry } from '../../shared/registry.js';
import {
  filterEntries,
  reduceFeature038,
  summarizeFeature038,
} from './logic.js';
import {
  initialFeature038State,
  type Feature038Props,
} from './types.js';

export function Feature038({ label, entries, onSelect }: Feature038Props) {
  const [state, dispatch] = useReducer(reduceFeature038, initialFeature038State);
  const visible = useMemo(
    () => filterEntries(entries, state.filter),
    [entries, state.filter],
  );
  const summary = useMemo(() => summarizeFeature038(entries), [entries]);

  return (
    <section data-testid="feature-038" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-038-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-038-filter"
        value={state.filter}
        onChange={(event) => dispatch({ type: 'filter', value: event.target.value })}
      />
      <ul>
        {visible.map((entry: Entry) => (
          <li
            key={entry.id}
            data-testid="feature-038-entry"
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

export default Feature038;
