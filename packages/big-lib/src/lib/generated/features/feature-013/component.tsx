import { useMemo, useReducer } from 'react';
import type { Entry } from '../../shared/registry.js';
import {
  filterEntries,
  reduceFeature013,
  summarizeFeature013,
} from './logic.js';
import {
  initialFeature013State,
  type Feature013Props,
} from './types.js';

export function Feature013({ label, entries, onSelect }: Feature013Props) {
  const [state, dispatch] = useReducer(reduceFeature013, initialFeature013State);
  const visible = useMemo(
    () => filterEntries(entries, state.filter),
    [entries, state.filter],
  );
  const summary = useMemo(() => summarizeFeature013(entries), [entries]);

  return (
    <section data-testid="feature-013" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-013-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-013-filter"
        value={state.filter}
        onChange={(event) => dispatch({ type: 'filter', value: event.target.value })}
      />
      <ul>
        {visible.map((entry: Entry) => (
          <li
            key={entry.id}
            data-testid="feature-013-entry"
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

export default Feature013;
