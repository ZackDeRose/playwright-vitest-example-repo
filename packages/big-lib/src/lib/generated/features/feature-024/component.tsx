import { useMemo, useReducer } from 'react';
import type { Entry } from '../../shared/registry.js';
import {
  filterEntries,
  reduceFeature024,
  summarizeFeature024,
} from './logic.js';
import {
  initialFeature024State,
  type Feature024Props,
} from './types.js';

export function Feature024({ label, entries, onSelect }: Feature024Props) {
  const [state, dispatch] = useReducer(reduceFeature024, initialFeature024State);
  const visible = useMemo(
    () => filterEntries(entries, state.filter),
    [entries, state.filter],
  );
  const summary = useMemo(() => summarizeFeature024(entries), [entries]);

  return (
    <section data-testid="feature-024" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-024-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-024-filter"
        value={state.filter}
        onChange={(event) => dispatch({ type: 'filter', value: event.target.value })}
      />
      <ul>
        {visible.map((entry: Entry) => (
          <li
            key={entry.id}
            data-testid="feature-024-entry"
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

export default Feature024;
