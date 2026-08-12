import { useMemo, useReducer } from 'react';
import type { Entry } from '../../shared/registry.js';
import {
  filterEntries,
  reduceFeature035,
  summarizeFeature035,
} from './logic.js';
import {
  initialFeature035State,
  type Feature035Props,
} from './types.js';

export function Feature035({ label, entries, onSelect }: Feature035Props) {
  const [state, dispatch] = useReducer(reduceFeature035, initialFeature035State);
  const visible = useMemo(
    () => filterEntries(entries, state.filter),
    [entries, state.filter],
  );
  const summary = useMemo(() => summarizeFeature035(entries), [entries]);

  return (
    <section data-testid="feature-035" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-035-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-035-filter"
        value={state.filter}
        onChange={(event) => dispatch({ type: 'filter', value: event.target.value })}
      />
      <ul>
        {visible.map((entry: Entry) => (
          <li
            key={entry.id}
            data-testid="feature-035-entry"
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

export default Feature035;
