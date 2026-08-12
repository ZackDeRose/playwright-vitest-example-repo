import { useMemo, useReducer } from 'react';
import type { Entry } from '../../shared/registry.js';
import {
  filterEntries,
  reduceFeature011,
  summarizeFeature011,
} from './logic.js';
import {
  initialFeature011State,
  type Feature011Props,
} from './types.js';

export function Feature011({ label, entries, onSelect }: Feature011Props) {
  const [state, dispatch] = useReducer(reduceFeature011, initialFeature011State);
  const visible = useMemo(
    () => filterEntries(entries, state.filter),
    [entries, state.filter],
  );
  const summary = useMemo(() => summarizeFeature011(entries), [entries]);

  return (
    <section data-testid="feature-011" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-011-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-011-filter"
        value={state.filter}
        onChange={(event) => dispatch({ type: 'filter', value: event.target.value })}
      />
      <ul>
        {visible.map((entry: Entry) => (
          <li
            key={entry.id}
            data-testid="feature-011-entry"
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

export default Feature011;
