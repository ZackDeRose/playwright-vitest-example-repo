import { useMemo, useReducer } from 'react';
import type { Entry } from '../../shared/registry.js';
import {
  filterEntries,
  reduceFeature059,
  summarizeFeature059,
} from './logic.js';
import {
  initialFeature059State,
  type Feature059Props,
} from './types.js';

export function Feature059({ label, entries, onSelect }: Feature059Props) {
  const [state, dispatch] = useReducer(reduceFeature059, initialFeature059State);
  const visible = useMemo(
    () => filterEntries(entries, state.filter),
    [entries, state.filter],
  );
  const summary = useMemo(() => summarizeFeature059(entries), [entries]);

  return (
    <section data-testid="feature-059" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-059-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-059-filter"
        value={state.filter}
        onChange={(event) => dispatch({ type: 'filter', value: event.target.value })}
      />
      <ul>
        {visible.map((entry: Entry) => (
          <li
            key={entry.id}
            data-testid="feature-059-entry"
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

export default Feature059;
