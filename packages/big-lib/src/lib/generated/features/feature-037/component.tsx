import { useMemo, useReducer } from 'react';
import type { Entry } from '../../shared/registry.js';
import {
  filterEntries,
  reduceFeature037,
  summarizeFeature037,
} from './logic.js';
import {
  initialFeature037State,
  type Feature037Props,
} from './types.js';

export function Feature037({ label, entries, onSelect }: Feature037Props) {
  const [state, dispatch] = useReducer(reduceFeature037, initialFeature037State);
  const visible = useMemo(
    () => filterEntries(entries, state.filter),
    [entries, state.filter],
  );
  const summary = useMemo(() => summarizeFeature037(entries), [entries]);

  return (
    <section data-testid="feature-037" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-037-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-037-filter"
        value={state.filter}
        onChange={(event) => dispatch({ type: 'filter', value: event.target.value })}
      />
      <ul>
        {visible.map((entry: Entry) => (
          <li
            key={entry.id}
            data-testid="feature-037-entry"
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

export default Feature037;
