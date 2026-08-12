import { useMemo, useReducer } from 'react';
import type { Entry } from '../../shared/registry.js';
import {
  filterEntries,
  reduceFeature058,
  summarizeFeature058,
} from './logic.js';
import {
  initialFeature058State,
  type Feature058Props,
} from './types.js';

export function Feature058({ label, entries, onSelect }: Feature058Props) {
  const [state, dispatch] = useReducer(reduceFeature058, initialFeature058State);
  const visible = useMemo(
    () => filterEntries(entries, state.filter),
    [entries, state.filter],
  );
  const summary = useMemo(() => summarizeFeature058(entries), [entries]);

  return (
    <section data-testid="feature-058" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-058-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-058-filter"
        value={state.filter}
        onChange={(event) => dispatch({ type: 'filter', value: event.target.value })}
      />
      <ul>
        {visible.map((entry: Entry) => (
          <li
            key={entry.id}
            data-testid="feature-058-entry"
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

export default Feature058;
