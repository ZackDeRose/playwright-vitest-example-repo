import { useMemo, useReducer } from 'react';
import type { Entry } from '../../shared/registry.js';
import {
  filterEntries,
  reduceFeature039,
  summarizeFeature039,
} from './logic.js';
import {
  initialFeature039State,
  type Feature039Props,
} from './types.js';

export function Feature039({ label, entries, onSelect }: Feature039Props) {
  const [state, dispatch] = useReducer(reduceFeature039, initialFeature039State);
  const visible = useMemo(
    () => filterEntries(entries, state.filter),
    [entries, state.filter],
  );
  const summary = useMemo(() => summarizeFeature039(entries), [entries]);

  return (
    <section data-testid="feature-039" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-039-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-039-filter"
        value={state.filter}
        onChange={(event) => dispatch({ type: 'filter', value: event.target.value })}
      />
      <ul>
        {visible.map((entry: Entry) => (
          <li
            key={entry.id}
            data-testid="feature-039-entry"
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

export default Feature039;
