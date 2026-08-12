import { useCallback } from 'react';
import { useFeature0054 } from './hooks.js';
import type {
  Feature0054Entry,
  Feature0054Id,
  Feature0054Props,
} from './types.js';


function Feature0054Row0({ entry, onPick }: { entry: Feature0054Entry; onPick?: (id: Feature0054Id) => void }) {
  return (
    <li data-testid="feature-0054-row-0" data-variant={entry.variant}>
      <button
        type="button"
        onClick={() => onPick?.(entry.id)}
        aria-label={`Row 0 for ${entry.name}`}
      >
        <span data-testid="feature-0054-row-0-name">{entry.name}</span>
        <span data-testid="feature-0054-row-0-score">{entry.score}</span>
        <span data-testid="feature-0054-row-0-variant">{entry.variant}</span>
      </button>
    </li>
  );
}


function Feature0054Row1({ entry, onPick }: { entry: Feature0054Entry; onPick?: (id: Feature0054Id) => void }) {
  return (
    <li data-testid="feature-0054-row-1" data-variant={entry.variant}>
      <button
        type="button"
        onClick={() => onPick?.(entry.id)}
        aria-label={`Row 1 for ${entry.name}`}
      >
        <span data-testid="feature-0054-row-1-name">{entry.name}</span>
        <span data-testid="feature-0054-row-1-score">{entry.score}</span>
        <span data-testid="feature-0054-row-1-variant">{entry.variant}</span>
      </button>
    </li>
  );
}


function Feature0054Row2({ entry, onPick }: { entry: Feature0054Entry; onPick?: (id: Feature0054Id) => void }) {
  return (
    <li data-testid="feature-0054-row-2" data-variant={entry.variant}>
      <button
        type="button"
        onClick={() => onPick?.(entry.id)}
        aria-label={`Row 2 for ${entry.name}`}
      >
        <span data-testid="feature-0054-row-2-name">{entry.name}</span>
        <span data-testid="feature-0054-row-2-score">{entry.score}</span>
        <span data-testid="feature-0054-row-2-variant">{entry.variant}</span>
      </button>
    </li>
  );
}


function Feature0054Row3({ entry, onPick }: { entry: Feature0054Entry; onPick?: (id: Feature0054Id) => void }) {
  return (
    <li data-testid="feature-0054-row-3" data-variant={entry.variant}>
      <button
        type="button"
        onClick={() => onPick?.(entry.id)}
        aria-label={`Row 3 for ${entry.name}`}
      >
        <span data-testid="feature-0054-row-3-name">{entry.name}</span>
        <span data-testid="feature-0054-row-3-score">{entry.score}</span>
        <span data-testid="feature-0054-row-3-variant">{entry.variant}</span>
      </button>
    </li>
  );
}


export function Feature0054({ label, entries, onSelect }: Feature0054Props) {
  const { state, visible, summary, setFilter, select } = useFeature0054(entries);

  const handlePick = useCallback(
    (id: Feature0054Id) => {
      select(id);
      const entry = entries.find((e) => e.id === id);
      if (entry) onSelect?.(entry);
    },
    [select, onSelect, entries],
  );

  return (
    <section data-testid="feature-0054" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-0054-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-0054-filter"
        value={state.filter}
        onChange={(event) => setFilter(event.target.value)}
      />
      <ul>
        {visible.map((entry: Feature0054Entry, index: number) => {
          const RowComponent = [Feature0054Row0, Feature0054Row1, Feature0054Row2, Feature0054Row3][index % 4];
          return <RowComponent key={entry.id} entry={entry} onPick={handlePick} />;
        })}
      </ul>
    </section>
  );
}

export default Feature0054;
