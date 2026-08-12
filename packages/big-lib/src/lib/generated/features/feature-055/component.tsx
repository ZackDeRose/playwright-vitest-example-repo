import { useMemo, useReducer } from 'react';
import type { Entry } from '../../shared/registry.js';
import {
  filterEntries,
  reduceFeature055,
  summarizeFeature055,
} from './logic.js';
import {
  initialFeature055State,
  type Feature055Props,
} from './types.js';

export function Feature055({ label, entries, onSelect }: Feature055Props) {
  const [state, dispatch] = useReducer(reduceFeature055, initialFeature055State);
  const visible = useMemo(
    () => filterEntries(entries, state.filter),
    [entries, state.filter],
  );
  const summary = useMemo(() => summarizeFeature055(entries), [entries]);

  return (
    <section data-testid="feature-055" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-055-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-055-filter"
        value={state.filter}
        onChange={(event) => dispatch({ type: 'filter', value: event.target.value })}
      />
      <ul>
        {visible.map((entry: Entry) => (
          <li
            key={entry.id}
            data-testid="feature-055-entry"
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

export default Feature055;
