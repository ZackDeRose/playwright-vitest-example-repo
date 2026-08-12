import { fireEvent, render, screen, cleanup } from '@testing-library/react';
import { Feature0001, summarizeFeature0001 } from '../features/feature-0001/index.js';
import type { Feature0001Entry, Feature0001Id } from '../features/feature-0001/types.js';
import { Feature0002, summarizeFeature0002 } from '../features/feature-0002/index.js';
import type { Feature0002Entry, Feature0002Id } from '../features/feature-0002/types.js';
import { Feature0003, summarizeFeature0003 } from '../features/feature-0003/index.js';
import type { Feature0003Entry, Feature0003Id } from '../features/feature-0003/types.js';
import { Feature0004, summarizeFeature0004 } from '../features/feature-0004/index.js';
import type { Feature0004Entry, Feature0004Id } from '../features/feature-0004/types.js';
import { Feature0005, summarizeFeature0005 } from '../features/feature-0005/index.js';
import type { Feature0005Entry, Feature0005Id } from '../features/feature-0005/types.js';
import { Feature0006, summarizeFeature0006 } from '../features/feature-0006/index.js';
import type { Feature0006Entry, Feature0006Id } from '../features/feature-0006/types.js';
import { Feature0007, summarizeFeature0007 } from '../features/feature-0007/index.js';
import type { Feature0007Entry, Feature0007Id } from '../features/feature-0007/types.js';
import { Feature0008, summarizeFeature0008 } from '../features/feature-0008/index.js';
import type { Feature0008Entry, Feature0008Id } from '../features/feature-0008/types.js';
import { seedEntries } from '../test-helpers.js';

afterEach(() => cleanup());
void seedEntries;

describe('spec-0001', () => {
  it('renders Feature0001 and reacts to filter', () => {
    const entries: Feature0001Entry[] = Array.from({ length: 6 }, (_, k) => ({
      id: (`Feature0001-${k}`) as Feature0001Id,
      name: `Entry ${k}`,
      score: (k * 13) % 100,
      variant: 'variant-0001-0' as const,
      meta: {},
    }));
    render(<Feature0001 label="Feature0001 #0" entries={entries} />);
    expect(screen.getByTestId('feature-0001')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-0001-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-0001-row-0').length).toBeGreaterThan(0);
  });

  it('summarizeFeature0001 returns a non-empty string', () => {
    expect(summarizeFeature0001([])).toMatch(/empty/);
  });

  it('renders Feature0002 and reacts to filter', () => {
    const entries: Feature0002Entry[] = Array.from({ length: 6 }, (_, k) => ({
      id: (`Feature0002-${k}`) as Feature0002Id,
      name: `Entry ${k}`,
      score: (k * 13) % 100,
      variant: 'variant-0002-0' as const,
      meta: {},
    }));
    render(<Feature0002 label="Feature0002 #1" entries={entries} />);
    expect(screen.getByTestId('feature-0002')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-0002-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-0002-row-0').length).toBeGreaterThan(0);
  });

  it('summarizeFeature0002 returns a non-empty string', () => {
    expect(summarizeFeature0002([])).toMatch(/empty/);
  });

  it('renders Feature0003 and reacts to filter', () => {
    const entries: Feature0003Entry[] = Array.from({ length: 6 }, (_, k) => ({
      id: (`Feature0003-${k}`) as Feature0003Id,
      name: `Entry ${k}`,
      score: (k * 13) % 100,
      variant: 'variant-0003-0' as const,
      meta: {},
    }));
    render(<Feature0003 label="Feature0003 #2" entries={entries} />);
    expect(screen.getByTestId('feature-0003')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-0003-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-0003-row-0').length).toBeGreaterThan(0);
  });

  it('summarizeFeature0003 returns a non-empty string', () => {
    expect(summarizeFeature0003([])).toMatch(/empty/);
  });

  it('renders Feature0004 and reacts to filter', () => {
    const entries: Feature0004Entry[] = Array.from({ length: 6 }, (_, k) => ({
      id: (`Feature0004-${k}`) as Feature0004Id,
      name: `Entry ${k}`,
      score: (k * 13) % 100,
      variant: 'variant-0004-0' as const,
      meta: {},
    }));
    render(<Feature0004 label="Feature0004 #3" entries={entries} />);
    expect(screen.getByTestId('feature-0004')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-0004-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-0004-row-0').length).toBeGreaterThan(0);
  });

  it('summarizeFeature0004 returns a non-empty string', () => {
    expect(summarizeFeature0004([])).toMatch(/empty/);
  });

  it('renders Feature0005 and reacts to filter', () => {
    const entries: Feature0005Entry[] = Array.from({ length: 6 }, (_, k) => ({
      id: (`Feature0005-${k}`) as Feature0005Id,
      name: `Entry ${k}`,
      score: (k * 13) % 100,
      variant: 'variant-0005-0' as const,
      meta: {},
    }));
    render(<Feature0005 label="Feature0005 #4" entries={entries} />);
    expect(screen.getByTestId('feature-0005')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-0005-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-0005-row-0').length).toBeGreaterThan(0);
  });

  it('summarizeFeature0005 returns a non-empty string', () => {
    expect(summarizeFeature0005([])).toMatch(/empty/);
  });

  it('renders Feature0006 and reacts to filter', () => {
    const entries: Feature0006Entry[] = Array.from({ length: 6 }, (_, k) => ({
      id: (`Feature0006-${k}`) as Feature0006Id,
      name: `Entry ${k}`,
      score: (k * 13) % 100,
      variant: 'variant-0006-0' as const,
      meta: {},
    }));
    render(<Feature0006 label="Feature0006 #5" entries={entries} />);
    expect(screen.getByTestId('feature-0006')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-0006-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-0006-row-0').length).toBeGreaterThan(0);
  });

  it('summarizeFeature0006 returns a non-empty string', () => {
    expect(summarizeFeature0006([])).toMatch(/empty/);
  });

  it('renders Feature0007 and reacts to filter', () => {
    const entries: Feature0007Entry[] = Array.from({ length: 6 }, (_, k) => ({
      id: (`Feature0007-${k}`) as Feature0007Id,
      name: `Entry ${k}`,
      score: (k * 13) % 100,
      variant: 'variant-0007-0' as const,
      meta: {},
    }));
    render(<Feature0007 label="Feature0007 #6" entries={entries} />);
    expect(screen.getByTestId('feature-0007')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-0007-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-0007-row-0').length).toBeGreaterThan(0);
  });

  it('summarizeFeature0007 returns a non-empty string', () => {
    expect(summarizeFeature0007([])).toMatch(/empty/);
  });

  it('renders Feature0008 and reacts to filter', () => {
    const entries: Feature0008Entry[] = Array.from({ length: 6 }, (_, k) => ({
      id: (`Feature0008-${k}`) as Feature0008Id,
      name: `Entry ${k}`,
      score: (k * 13) % 100,
      variant: 'variant-0008-0' as const,
      meta: {},
    }));
    render(<Feature0008 label="Feature0008 #7" entries={entries} />);
    expect(screen.getByTestId('feature-0008')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-0008-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-0008-row-0').length).toBeGreaterThan(0);
  });

  it('summarizeFeature0008 returns a non-empty string', () => {
    expect(summarizeFeature0008([])).toMatch(/empty/);
  });
});
