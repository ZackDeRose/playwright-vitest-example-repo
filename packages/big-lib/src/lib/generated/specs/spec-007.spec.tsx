import { fireEvent, render, screen, cleanup } from '@testing-library/react';
import { Feature019, summarizeFeature019 } from '../features/feature-019/index.js';
import { Feature020, summarizeFeature020 } from '../features/feature-020/index.js';
import { Feature021, summarizeFeature021 } from '../features/feature-021/index.js';
import { Feature022, summarizeFeature022 } from '../features/feature-022/index.js';
import { Feature023, summarizeFeature023 } from '../features/feature-023/index.js';
import { Feature024, summarizeFeature024 } from '../features/feature-024/index.js';
import { Feature025, summarizeFeature025 } from '../features/feature-025/index.js';
import { Feature026, summarizeFeature026 } from '../features/feature-026/index.js';
import { seedEntries } from '../test-helpers.js';

afterEach(() => cleanup());

describe('spec-007', () => {
  it('renders Feature019 and reacts to filter', () => {
    const entries = seedEntries('007-019', 6);
    render(<Feature019 label="Feature019 #0" entries={entries} />);
    expect(screen.getByTestId('feature-019')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-019-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-019-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature019 returns a non-empty string', () => {
    expect(summarizeFeature019(seedEntries('007-019', 4))).toMatch(/entries/);
  });

  it('renders Feature020 and reacts to filter', () => {
    const entries = seedEntries('007-020', 6);
    render(<Feature020 label="Feature020 #1" entries={entries} />);
    expect(screen.getByTestId('feature-020')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-020-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-020-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature020 returns a non-empty string', () => {
    expect(summarizeFeature020(seedEntries('007-020', 4))).toMatch(/entries/);
  });

  it('renders Feature021 and reacts to filter', () => {
    const entries = seedEntries('007-021', 6);
    render(<Feature021 label="Feature021 #2" entries={entries} />);
    expect(screen.getByTestId('feature-021')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-021-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-021-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature021 returns a non-empty string', () => {
    expect(summarizeFeature021(seedEntries('007-021', 4))).toMatch(/entries/);
  });

  it('renders Feature022 and reacts to filter', () => {
    const entries = seedEntries('007-022', 6);
    render(<Feature022 label="Feature022 #3" entries={entries} />);
    expect(screen.getByTestId('feature-022')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-022-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-022-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature022 returns a non-empty string', () => {
    expect(summarizeFeature022(seedEntries('007-022', 4))).toMatch(/entries/);
  });

  it('renders Feature023 and reacts to filter', () => {
    const entries = seedEntries('007-023', 6);
    render(<Feature023 label="Feature023 #4" entries={entries} />);
    expect(screen.getByTestId('feature-023')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-023-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-023-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature023 returns a non-empty string', () => {
    expect(summarizeFeature023(seedEntries('007-023', 4))).toMatch(/entries/);
  });

  it('renders Feature024 and reacts to filter', () => {
    const entries = seedEntries('007-024', 6);
    render(<Feature024 label="Feature024 #5" entries={entries} />);
    expect(screen.getByTestId('feature-024')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-024-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-024-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature024 returns a non-empty string', () => {
    expect(summarizeFeature024(seedEntries('007-024', 4))).toMatch(/entries/);
  });

  it('renders Feature025 and reacts to filter', () => {
    const entries = seedEntries('007-025', 6);
    render(<Feature025 label="Feature025 #6" entries={entries} />);
    expect(screen.getByTestId('feature-025')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-025-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-025-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature025 returns a non-empty string', () => {
    expect(summarizeFeature025(seedEntries('007-025', 4))).toMatch(/entries/);
  });

  it('renders Feature026 and reacts to filter', () => {
    const entries = seedEntries('007-026', 6);
    render(<Feature026 label="Feature026 #7" entries={entries} />);
    expect(screen.getByTestId('feature-026')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-026-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-026-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature026 returns a non-empty string', () => {
    expect(summarizeFeature026(seedEntries('007-026', 4))).toMatch(/entries/);
  });
});
