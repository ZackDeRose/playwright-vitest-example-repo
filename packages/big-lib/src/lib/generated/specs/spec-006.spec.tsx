import { fireEvent, render, screen, cleanup } from '@testing-library/react';
import { Feature016, summarizeFeature016 } from '../features/feature-016/index.js';
import { Feature017, summarizeFeature017 } from '../features/feature-017/index.js';
import { Feature018, summarizeFeature018 } from '../features/feature-018/index.js';
import { Feature019, summarizeFeature019 } from '../features/feature-019/index.js';
import { Feature020, summarizeFeature020 } from '../features/feature-020/index.js';
import { Feature021, summarizeFeature021 } from '../features/feature-021/index.js';
import { Feature022, summarizeFeature022 } from '../features/feature-022/index.js';
import { Feature023, summarizeFeature023 } from '../features/feature-023/index.js';
import { seedEntries } from '../test-helpers.js';

afterEach(() => cleanup());

describe('spec-006', () => {
  it('renders Feature016 and reacts to filter', () => {
    const entries = seedEntries('006-016', 6);
    render(<Feature016 label="Feature016 #0" entries={entries} />);
    expect(screen.getByTestId('feature-016')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-016-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-016-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature016 returns a non-empty string', () => {
    expect(summarizeFeature016(seedEntries('006-016', 4))).toMatch(/entries/);
  });

  it('renders Feature017 and reacts to filter', () => {
    const entries = seedEntries('006-017', 6);
    render(<Feature017 label="Feature017 #1" entries={entries} />);
    expect(screen.getByTestId('feature-017')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-017-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-017-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature017 returns a non-empty string', () => {
    expect(summarizeFeature017(seedEntries('006-017', 4))).toMatch(/entries/);
  });

  it('renders Feature018 and reacts to filter', () => {
    const entries = seedEntries('006-018', 6);
    render(<Feature018 label="Feature018 #2" entries={entries} />);
    expect(screen.getByTestId('feature-018')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-018-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-018-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature018 returns a non-empty string', () => {
    expect(summarizeFeature018(seedEntries('006-018', 4))).toMatch(/entries/);
  });

  it('renders Feature019 and reacts to filter', () => {
    const entries = seedEntries('006-019', 6);
    render(<Feature019 label="Feature019 #3" entries={entries} />);
    expect(screen.getByTestId('feature-019')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-019-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-019-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature019 returns a non-empty string', () => {
    expect(summarizeFeature019(seedEntries('006-019', 4))).toMatch(/entries/);
  });

  it('renders Feature020 and reacts to filter', () => {
    const entries = seedEntries('006-020', 6);
    render(<Feature020 label="Feature020 #4" entries={entries} />);
    expect(screen.getByTestId('feature-020')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-020-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-020-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature020 returns a non-empty string', () => {
    expect(summarizeFeature020(seedEntries('006-020', 4))).toMatch(/entries/);
  });

  it('renders Feature021 and reacts to filter', () => {
    const entries = seedEntries('006-021', 6);
    render(<Feature021 label="Feature021 #5" entries={entries} />);
    expect(screen.getByTestId('feature-021')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-021-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-021-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature021 returns a non-empty string', () => {
    expect(summarizeFeature021(seedEntries('006-021', 4))).toMatch(/entries/);
  });

  it('renders Feature022 and reacts to filter', () => {
    const entries = seedEntries('006-022', 6);
    render(<Feature022 label="Feature022 #6" entries={entries} />);
    expect(screen.getByTestId('feature-022')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-022-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-022-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature022 returns a non-empty string', () => {
    expect(summarizeFeature022(seedEntries('006-022', 4))).toMatch(/entries/);
  });

  it('renders Feature023 and reacts to filter', () => {
    const entries = seedEntries('006-023', 6);
    render(<Feature023 label="Feature023 #7" entries={entries} />);
    expect(screen.getByTestId('feature-023')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-023-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-023-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature023 returns a non-empty string', () => {
    expect(summarizeFeature023(seedEntries('006-023', 4))).toMatch(/entries/);
  });
});
