import { useMemo, useReducer } from 'react';
import type { Entry } from '../../shared/registry.js';
import {
  filterEntries,
  reduceFeature031,
  summarizeFeature031,
} from './logic.js';
import {
  initialFeature031State,
  type Feature031Props,
} from './types.js';

export function Feature031({ label, entries, onSelect }: Feature031Props) {
  const [state, dispatch] = useReducer(reduceFeature031, initialFeature031State);
  const visible = useMemo(
    () => filterEntries(entries, state.filter),
    [entries, state.filter],
  );
  const summary = useMemo(() => summarizeFeature031(entries), [entries]);

  return (
    <section data-testid="feature-031" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-031-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-031-filter"
        value={state.filter}
        onChange={(event) => dispatch({ type: 'filter', value: event.target.value })}
      />
      <ul>
        {visible.map((entry: Entry) => (
          <li
            key={entry.id}
            data-testid="feature-031-entry"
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

export default Feature031;
