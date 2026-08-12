import { useMemo, useReducer } from 'react';
import type { Entry } from '../../shared/registry.js';
import {
  filterEntries,
  reduceFeature017,
  summarizeFeature017,
} from './logic.js';
import {
  initialFeature017State,
  type Feature017Props,
} from './types.js';

export function Feature017({ label, entries, onSelect }: Feature017Props) {
  const [state, dispatch] = useReducer(reduceFeature017, initialFeature017State);
  const visible = useMemo(
    () => filterEntries(entries, state.filter),
    [entries, state.filter],
  );
  const summary = useMemo(() => summarizeFeature017(entries), [entries]);

  return (
    <section data-testid="feature-017" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-017-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-017-filter"
        value={state.filter}
        onChange={(event) => dispatch({ type: 'filter', value: event.target.value })}
      />
      <ul>
        {visible.map((entry: Entry) => (
          <li
            key={entry.id}
            data-testid="feature-017-entry"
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

export default Feature017;
