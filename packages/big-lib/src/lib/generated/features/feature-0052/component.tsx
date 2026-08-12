import { useCallback } from 'react';
import { useFeature0052 } from './hooks.js';
import type {
  Feature0052Entry,
  Feature0052Id,
  Feature0052Props,
} from './types.js';


function Feature0052Row0({ entry, onPick }: { entry: Feature0052Entry; onPick?: (id: Feature0052Id) => void }) {
  return (
    <li data-testid="feature-0052-row-0" data-variant={entry.variant}>
      <button
        type="button"
        onClick={() => onPick?.(entry.id)}
        aria-label={`Row 0 for ${entry.name}`}
      >
        <span data-testid="feature-0052-row-0-name">{entry.name}</span>
        <span data-testid="feature-0052-row-0-score">{entry.score}</span>
        <span data-testid="feature-0052-row-0-variant">{entry.variant}</span>
      </button>
    </li>
  );
}


function Feature0052Row1({ entry, onPick }: { entry: Feature0052Entry; onPick?: (id: Feature0052Id) => void }) {
  return (
    <li data-testid="feature-0052-row-1" data-variant={entry.variant}>
      <button
        type="button"
        onClick={() => onPick?.(entry.id)}
        aria-label={`Row 1 for ${entry.name}`}
      >
        <span data-testid="feature-0052-row-1-name">{entry.name}</span>
        <span data-testid="feature-0052-row-1-score">{entry.score}</span>
        <span data-testid="feature-0052-row-1-variant">{entry.variant}</span>
      </button>
    </li>
  );
}


function Feature0052Row2({ entry, onPick }: { entry: Feature0052Entry; onPick?: (id: Feature0052Id) => void }) {
  return (
    <li data-testid="feature-0052-row-2" data-variant={entry.variant}>
      <button
        type="button"
        onClick={() => onPick?.(entry.id)}
        aria-label={`Row 2 for ${entry.name}`}
      >
        <span data-testid="feature-0052-row-2-name">{entry.name}</span>
        <span data-testid="feature-0052-row-2-score">{entry.score}</span>
        <span data-testid="feature-0052-row-2-variant">{entry.variant}</span>
      </button>
    </li>
  );
}


function Feature0052Row3({ entry, onPick }: { entry: Feature0052Entry; onPick?: (id: Feature0052Id) => void }) {
  return (
    <li data-testid="feature-0052-row-3" data-variant={entry.variant}>
      <button
        type="button"
        onClick={() => onPick?.(entry.id)}
        aria-label={`Row 3 for ${entry.name}`}
      >
        <span data-testid="feature-0052-row-3-name">{entry.name}</span>
        <span data-testid="feature-0052-row-3-score">{entry.score}</span>
        <span data-testid="feature-0052-row-3-variant">{entry.variant}</span>
      </button>
    </li>
  );
}


export function Feature0052({ label, entries, onSelect }: Feature0052Props) {
  const { state, visible, summary, setFilter, select } = useFeature0052(entries);

  const handlePick = useCallback(
    (id: Feature0052Id) => {
      select(id);
      const entry = entries.find((e) => e.id === id);
      if (entry) onSelect?.(entry);
    },
    [select, onSelect, entries],
  );

  return (
    <section data-testid="feature-0052" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-0052-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-0052-filter"
        value={state.filter}
        onChange={(event) => setFilter(event.target.value)}
      />
      <ul>
        {visible.map((entry: Feature0052Entry, index: number) => {
          const RowComponent = [Feature0052Row0, Feature0052Row1, Feature0052Row2, Feature0052Row3][index % 4];
          return <RowComponent key={entry.id} entry={entry} onPick={handlePick} />;
        })}
      </ul>
    </section>
  );
}

export default Feature0052;
