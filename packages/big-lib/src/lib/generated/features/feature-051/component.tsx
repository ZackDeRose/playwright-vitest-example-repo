import { useMemo, useReducer } from 'react';
import type { Entry } from '../../shared/registry.js';
import {
  filterEntries,
  reduceFeature051,
  summarizeFeature051,
} from './logic.js';
import {
  initialFeature051State,
  type Feature051Props,
} from './types.js';

export function Feature051({ label, entries, onSelect }: Feature051Props) {
  const [state, dispatch] = useReducer(reduceFeature051, initialFeature051State);
  const visible = useMemo(
    () => filterEntries(entries, state.filter),
    [entries, state.filter],
  );
  const summary = useMemo(() => summarizeFeature051(entries), [entries]);

  return (
    <section data-testid="feature-051" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-051-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-051-filter"
        value={state.filter}
        onChange={(event) => dispatch({ type: 'filter', value: event.target.value })}
      />
      <ul>
        {visible.map((entry: Entry) => (
          <li
            key={entry.id}
            data-testid="feature-051-entry"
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

export default Feature051;
