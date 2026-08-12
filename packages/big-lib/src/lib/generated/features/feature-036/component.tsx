import { useMemo, useReducer } from 'react';
import type { Entry } from '../../shared/registry.js';
import {
  filterEntries,
  reduceFeature036,
  summarizeFeature036,
} from './logic.js';
import {
  initialFeature036State,
  type Feature036Props,
} from './types.js';

export function Feature036({ label, entries, onSelect }: Feature036Props) {
  const [state, dispatch] = useReducer(reduceFeature036, initialFeature036State);
  const visible = useMemo(
    () => filterEntries(entries, state.filter),
    [entries, state.filter],
  );
  const summary = useMemo(() => summarizeFeature036(entries), [entries]);

  return (
    <section data-testid="feature-036" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-036-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-036-filter"
        value={state.filter}
        onChange={(event) => dispatch({ type: 'filter', value: event.target.value })}
      />
      <ul>
        {visible.map((entry: Entry) => (
          <li
            key={entry.id}
            data-testid="feature-036-entry"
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

export default Feature036;
