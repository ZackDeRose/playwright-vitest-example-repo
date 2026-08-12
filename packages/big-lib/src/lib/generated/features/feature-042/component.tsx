import { useMemo, useReducer } from 'react';
import type { Entry } from '../../shared/registry.js';
import {
  filterEntries,
  reduceFeature042,
  summarizeFeature042,
} from './logic.js';
import {
  initialFeature042State,
  type Feature042Props,
} from './types.js';

export function Feature042({ label, entries, onSelect }: Feature042Props) {
  const [state, dispatch] = useReducer(reduceFeature042, initialFeature042State);
  const visible = useMemo(
    () => filterEntries(entries, state.filter),
    [entries, state.filter],
  );
  const summary = useMemo(() => summarizeFeature042(entries), [entries]);

  return (
    <section data-testid="feature-042" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-042-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-042-filter"
        value={state.filter}
        onChange={(event) => dispatch({ type: 'filter', value: event.target.value })}
      />
      <ul>
        {visible.map((entry: Entry) => (
          <li
            key={entry.id}
            data-testid="feature-042-entry"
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

export default Feature042;
