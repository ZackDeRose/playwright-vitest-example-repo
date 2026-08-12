import { useCallback } from 'react';
import { useFeature0026 } from './hooks.js';
import type {
  Feature0026Entry,
  Feature0026Props,
} from './types.js';


function Feature0026Row0({ entry, onPick }: { entry: Feature0026Entry; onPick?: (entry: Feature0026Entry) => void }) {
  return (
    <li data-testid="feature-0026-row-0" data-variant={entry.variant}>
      <button
        type="button"
        onClick={() => onPick?.(entry)}
        aria-label={`Row 0 for ${entry.name}`}
      >
        <span data-testid="feature-0026-row-0-name">{entry.name}</span>
        <span data-testid="feature-0026-row-0-score">{entry.score}</span>
        <span data-testid="feature-0026-row-0-variant">{entry.variant}</span>
      </button>
    </li>
  );
}


function Feature0026Row1({ entry, onPick }: { entry: Feature0026Entry; onPick?: (entry: Feature0026Entry) => void }) {
  return (
    <li data-testid="feature-0026-row-1" data-variant={entry.variant}>
      <button
        type="button"
        onClick={() => onPick?.(entry)}
        aria-label={`Row 1 for ${entry.name}`}
      >
        <span data-testid="feature-0026-row-1-name">{entry.name}</span>
        <span data-testid="feature-0026-row-1-score">{entry.score}</span>
        <span data-testid="feature-0026-row-1-variant">{entry.variant}</span>
      </button>
    </li>
  );
}


function Feature0026Row2({ entry, onPick }: { entry: Feature0026Entry; onPick?: (entry: Feature0026Entry) => void }) {
  return (
    <li data-testid="feature-0026-row-2" data-variant={entry.variant}>
      <button
        type="button"
        onClick={() => onPick?.(entry)}
        aria-label={`Row 2 for ${entry.name}`}
      >
        <span data-testid="feature-0026-row-2-name">{entry.name}</span>
        <span data-testid="feature-0026-row-2-score">{entry.score}</span>
        <span data-testid="feature-0026-row-2-variant">{entry.variant}</span>
      </button>
    </li>
  );
}


function Feature0026Row3({ entry, onPick }: { entry: Feature0026Entry; onPick?: (entry: Feature0026Entry) => void }) {
  return (
    <li data-testid="feature-0026-row-3" data-variant={entry.variant}>
      <button
        type="button"
        onClick={() => onPick?.(entry)}
        aria-label={`Row 3 for ${entry.name}`}
      >
        <span data-testid="feature-0026-row-3-name">{entry.name}</span>
        <span data-testid="feature-0026-row-3-score">{entry.score}</span>
        <span data-testid="feature-0026-row-3-variant">{entry.variant}</span>
      </button>
    </li>
  );
}


export function Feature0026({ label, entries, onSelect }: Feature0026Props) {
  const { state, visible, summary, setFilter, select } = useFeature0026(entries);

  const handlePick = useCallback(
    (entry: Feature0026Entry) => {
      select(entry.id);
      onSelect?.(entry);
    },
    [select, onSelect],
  );

  return (
    <section data-testid="feature-0026" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-0026-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-0026-filter"
        value={state.filter}
        onChange={(event) => setFilter(event.target.value)}
      />
      <ul>
        {visible.map((entry: Feature0026Entry, index: number) => {
          const RowComponent = [Feature0026Row0, Feature0026Row1, Feature0026Row2, Feature0026Row3][index % 4];
          return <RowComponent key={entry.id} entry={entry} onPick={handlePick} />;
        })}
      </ul>
    </section>
  );
}

export default Feature0026;
