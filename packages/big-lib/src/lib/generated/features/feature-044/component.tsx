import { useMemo, useReducer } from 'react';
import type { Entry } from '../../shared/registry.js';
import {
  filterEntries,
  reduceFeature044,
  summarizeFeature044,
} from './logic.js';
import {
  initialFeature044State,
  type Feature044Props,
} from './types.js';

export function Feature044({ label, entries, onSelect }: Feature044Props) {
  const [state, dispatch] = useReducer(reduceFeature044, initialFeature044State);
  const visible = useMemo(
    () => filterEntries(entries, state.filter),
    [entries, state.filter],
  );
  const summary = useMemo(() => summarizeFeature044(entries), [entries]);

  return (
    <section data-testid="feature-044" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-044-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-044-filter"
        value={state.filter}
        onChange={(event) => dispatch({ type: 'filter', value: event.target.value })}
      />
      <ul>
        {visible.map((entry: Entry) => (
          <li
            key={entry.id}
            data-testid="feature-044-entry"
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

export default Feature044;
