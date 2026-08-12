import { useMemo, useReducer } from 'react';
import type { Entry } from '../../shared/registry.js';
import {
  filterEntries,
  reduceFeature012,
  summarizeFeature012,
} from './logic.js';
import {
  initialFeature012State,
  type Feature012Props,
} from './types.js';

export function Feature012({ label, entries, onSelect }: Feature012Props) {
  const [state, dispatch] = useReducer(reduceFeature012, initialFeature012State);
  const visible = useMemo(
    () => filterEntries(entries, state.filter),
    [entries, state.filter],
  );
  const summary = useMemo(() => summarizeFeature012(entries), [entries]);

  return (
    <section data-testid="feature-012" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-012-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-012-filter"
        value={state.filter}
        onChange={(event) => dispatch({ type: 'filter', value: event.target.value })}
      />
      <ul>
        {visible.map((entry: Entry) => (
          <li
            key={entry.id}
            data-testid="feature-012-entry"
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

export default Feature012;
