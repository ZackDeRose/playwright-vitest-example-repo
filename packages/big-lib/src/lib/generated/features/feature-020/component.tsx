import { useMemo, useReducer } from 'react';
import type { Entry } from '../../shared/registry.js';
import {
  filterEntries,
  reduceFeature020,
  summarizeFeature020,
} from './logic.js';
import {
  initialFeature020State,
  type Feature020Props,
} from './types.js';

export function Feature020({ label, entries, onSelect }: Feature020Props) {
  const [state, dispatch] = useReducer(reduceFeature020, initialFeature020State);
  const visible = useMemo(
    () => filterEntries(entries, state.filter),
    [entries, state.filter],
  );
  const summary = useMemo(() => summarizeFeature020(entries), [entries]);

  return (
    <section data-testid="feature-020" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-020-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-020-filter"
        value={state.filter}
        onChange={(event) => dispatch({ type: 'filter', value: event.target.value })}
      />
      <ul>
        {visible.map((entry: Entry) => (
          <li
            key={entry.id}
            data-testid="feature-020-entry"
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

export default Feature020;
