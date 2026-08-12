import { useCallback } from 'react';
import { useFeature0011 } from './hooks.js';
import type {
  Feature0011Entry,
  Feature0011Id,
  Feature0011Props,
} from './types.js';


function Feature0011Row0({ entry, onPick }: { entry: Feature0011Entry; onPick?: (id: Feature0011Id) => void }) {
  return (
    <li data-testid="feature-0011-row-0" data-variant={entry.variant}>
      <button
        type="button"
        onClick={() => onPick?.(entry.id)}
        aria-label={`Row 0 for ${entry.name}`}
      >
        <span data-testid="feature-0011-row-0-name">{entry.name}</span>
        <span data-testid="feature-0011-row-0-score">{entry.score}</span>
        <span data-testid="feature-0011-row-0-variant">{entry.variant}</span>
      </button>
    </li>
  );
}


function Feature0011Row1({ entry, onPick }: { entry: Feature0011Entry; onPick?: (id: Feature0011Id) => void }) {
  return (
    <li data-testid="feature-0011-row-1" data-variant={entry.variant}>
      <button
        type="button"
        onClick={() => onPick?.(entry.id)}
        aria-label={`Row 1 for ${entry.name}`}
      >
        <span data-testid="feature-0011-row-1-name">{entry.name}</span>
        <span data-testid="feature-0011-row-1-score">{entry.score}</span>
        <span data-testid="feature-0011-row-1-variant">{entry.variant}</span>
      </button>
    </li>
  );
}


function Feature0011Row2({ entry, onPick }: { entry: Feature0011Entry; onPick?: (id: Feature0011Id) => void }) {
  return (
    <li data-testid="feature-0011-row-2" data-variant={entry.variant}>
      <button
        type="button"
        onClick={() => onPick?.(entry.id)}
        aria-label={`Row 2 for ${entry.name}`}
      >
        <span data-testid="feature-0011-row-2-name">{entry.name}</span>
        <span data-testid="feature-0011-row-2-score">{entry.score}</span>
        <span data-testid="feature-0011-row-2-variant">{entry.variant}</span>
      </button>
    </li>
  );
}


function Feature0011Row3({ entry, onPick }: { entry: Feature0011Entry; onPick?: (id: Feature0011Id) => void }) {
  return (
    <li data-testid="feature-0011-row-3" data-variant={entry.variant}>
      <button
        type="button"
        onClick={() => onPick?.(entry.id)}
        aria-label={`Row 3 for ${entry.name}`}
      >
        <span data-testid="feature-0011-row-3-name">{entry.name}</span>
        <span data-testid="feature-0011-row-3-score">{entry.score}</span>
        <span data-testid="feature-0011-row-3-variant">{entry.variant}</span>
      </button>
    </li>
  );
}


export function Feature0011({ label, entries, onSelect }: Feature0011Props) {
  const { state, visible, summary, setFilter, select } = useFeature0011(entries);

  const handlePick = useCallback(
    (id: Feature0011Id) => {
      select(id);
      const entry = entries.find((e) => e.id === id);
      if (entry) onSelect?.(entry);
    },
    [select, onSelect, entries],
  );

  return (
    <section data-testid="feature-0011" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-0011-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-0011-filter"
        value={state.filter}
        onChange={(event) => setFilter(event.target.value)}
      />
      <ul>
        {visible.map((entry: Feature0011Entry, index: number) => {
          const RowComponent = [Feature0011Row0, Feature0011Row1, Feature0011Row2, Feature0011Row3][index % 4];
          return <RowComponent key={entry.id} entry={entry} onPick={handlePick} />;
        })}
      </ul>
    </section>
  );
}

export default Feature0011;
