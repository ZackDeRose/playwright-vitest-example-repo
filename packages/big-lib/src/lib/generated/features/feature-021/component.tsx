import { useMemo, useReducer } from 'react';
import type { Entry } from '../../shared/registry.js';
import {
  filterEntries,
  reduceFeature021,
  summarizeFeature021,
} from './logic.js';
import {
  initialFeature021State,
  type Feature021Props,
} from './types.js';

export function Feature021({ label, entries, onSelect }: Feature021Props) {
  const [state, dispatch] = useReducer(reduceFeature021, initialFeature021State);
  const visible = useMemo(
    () => filterEntries(entries, state.filter),
    [entries, state.filter],
  );
  const summary = useMemo(() => summarizeFeature021(entries), [entries]);

  return (
    <section data-testid="feature-021" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-021-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-021-filter"
        value={state.filter}
        onChange={(event) => dispatch({ type: 'filter', value: event.target.value })}
      />
      <ul>
        {visible.map((entry: Entry) => (
          <li
            key={entry.id}
            data-testid="feature-021-entry"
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

export default Feature021;
