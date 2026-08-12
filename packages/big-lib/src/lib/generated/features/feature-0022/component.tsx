import { useCallback } from 'react';
import { useFeature0022 } from './hooks.js';
import type {
  Feature0022Entry,
  Feature0022Id,
  Feature0022Props,
} from './types.js';


function Feature0022Row0({ entry, onPick }: { entry: Feature0022Entry; onPick?: (id: Feature0022Id) => void }) {
  return (
    <li data-testid="feature-0022-row-0" data-variant={entry.variant}>
      <button
        type="button"
        onClick={() => onPick?.(entry.id)}
        aria-label={`Row 0 for ${entry.name}`}
      >
        <span data-testid="feature-0022-row-0-name">{entry.name}</span>
        <span data-testid="feature-0022-row-0-score">{entry.score}</span>
        <span data-testid="feature-0022-row-0-variant">{entry.variant}</span>
      </button>
    </li>
  );
}


function Feature0022Row1({ entry, onPick }: { entry: Feature0022Entry; onPick?: (id: Feature0022Id) => void }) {
  return (
    <li data-testid="feature-0022-row-1" data-variant={entry.variant}>
      <button
        type="button"
        onClick={() => onPick?.(entry.id)}
        aria-label={`Row 1 for ${entry.name}`}
      >
        <span data-testid="feature-0022-row-1-name">{entry.name}</span>
        <span data-testid="feature-0022-row-1-score">{entry.score}</span>
        <span data-testid="feature-0022-row-1-variant">{entry.variant}</span>
      </button>
    </li>
  );
}


function Feature0022Row2({ entry, onPick }: { entry: Feature0022Entry; onPick?: (id: Feature0022Id) => void }) {
  return (
    <li data-testid="feature-0022-row-2" data-variant={entry.variant}>
      <button
        type="button"
        onClick={() => onPick?.(entry.id)}
        aria-label={`Row 2 for ${entry.name}`}
      >
        <span data-testid="feature-0022-row-2-name">{entry.name}</span>
        <span data-testid="feature-0022-row-2-score">{entry.score}</span>
        <span data-testid="feature-0022-row-2-variant">{entry.variant}</span>
      </button>
    </li>
  );
}


function Feature0022Row3({ entry, onPick }: { entry: Feature0022Entry; onPick?: (id: Feature0022Id) => void }) {
  return (
    <li data-testid="feature-0022-row-3" data-variant={entry.variant}>
      <button
        type="button"
        onClick={() => onPick?.(entry.id)}
        aria-label={`Row 3 for ${entry.name}`}
      >
        <span data-testid="feature-0022-row-3-name">{entry.name}</span>
        <span data-testid="feature-0022-row-3-score">{entry.score}</span>
        <span data-testid="feature-0022-row-3-variant">{entry.variant}</span>
      </button>
    </li>
  );
}


export function Feature0022({ label, entries, onSelect }: Feature0022Props) {
  const { state, visible, summary, setFilter, select } = useFeature0022(entries);

  const handlePick = useCallback(
    (id: Feature0022Id) => {
      select(id);
      const entry = entries.find((e) => e.id === id);
      if (entry) onSelect?.(entry);
    },
    [select, onSelect, entries],
  );

  return (
    <section data-testid="feature-0022" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-0022-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-0022-filter"
        value={state.filter}
        onChange={(event) => setFilter(event.target.value)}
      />
      <ul>
        {visible.map((entry: Feature0022Entry, index: number) => {
          const RowComponent = [Feature0022Row0, Feature0022Row1, Feature0022Row2, Feature0022Row3][index % 4];
          return <RowComponent key={entry.id} entry={entry} onPick={handlePick} />;
        })}
      </ul>
    </section>
  );
}

export default Feature0022;
