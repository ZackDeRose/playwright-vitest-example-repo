import { useMemo, useReducer } from 'react';
import type { Entry } from '../../shared/registry.js';
import {
  filterEntries,
  reduceFeature006,
  summarizeFeature006,
} from './logic.js';
import {
  initialFeature006State,
  type Feature006Props,
} from './types.js';

export function Feature006({ label, entries, onSelect }: Feature006Props) {
  const [state, dispatch] = useReducer(reduceFeature006, initialFeature006State);
  const visible = useMemo(
    () => filterEntries(entries, state.filter),
    [entries, state.filter],
  );
  const summary = useMemo(() => summarizeFeature006(entries), [entries]);

  return (
    <section data-testid="feature-006" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-006-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-006-filter"
        value={state.filter}
        onChange={(event) => dispatch({ type: 'filter', value: event.target.value })}
      />
      <ul>
        {visible.map((entry: Entry) => (
          <li
            key={entry.id}
            data-testid="feature-006-entry"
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

export default Feature006;
