import { fireEvent, render, screen, cleanup } from '@testing-library/react';
import { Feature013, summarizeFeature013 } from '../features/feature-013/index.js';
import { Feature014, summarizeFeature014 } from '../features/feature-014/index.js';
import { Feature015, summarizeFeature015 } from '../features/feature-015/index.js';
import { Feature016, summarizeFeature016 } from '../features/feature-016/index.js';
import { Feature017, summarizeFeature017 } from '../features/feature-017/index.js';
import { Feature018, summarizeFeature018 } from '../features/feature-018/index.js';
import { Feature019, summarizeFeature019 } from '../features/feature-019/index.js';
import { Feature020, summarizeFeature020 } from '../features/feature-020/index.js';
import { seedEntries } from '../test-helpers.js';

afterEach(() => cleanup());

describe('spec-005', () => {
  it('renders Feature013 and reacts to filter', () => {
    const entries = seedEntries('005-013', 6);
    render(<Feature013 label="Feature013 #0" entries={entries} />);
    expect(screen.getByTestId('feature-013')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-013-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-013-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature013 returns a non-empty string', () => {
    expect(summarizeFeature013(seedEntries('005-013', 4))).toMatch(/entries/);
  });

  it('renders Feature014 and reacts to filter', () => {
    const entries = seedEntries('005-014', 6);
    render(<Feature014 label="Feature014 #1" entries={entries} />);
    expect(screen.getByTestId('feature-014')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-014-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-014-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature014 returns a non-empty string', () => {
    expect(summarizeFeature014(seedEntries('005-014', 4))).toMatch(/entries/);
  });

  it('renders Feature015 and reacts to filter', () => {
    const entries = seedEntries('005-015', 6);
    render(<Feature015 label="Feature015 #2" entries={entries} />);
    expect(screen.getByTestId('feature-015')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-015-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-015-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature015 returns a non-empty string', () => {
    expect(summarizeFeature015(seedEntries('005-015', 4))).toMatch(/entries/);
  });

  it('renders Feature016 and reacts to filter', () => {
    const entries = seedEntries('005-016', 6);
    render(<Feature016 label="Feature016 #3" entries={entries} />);
    expect(screen.getByTestId('feature-016')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-016-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-016-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature016 returns a non-empty string', () => {
    expect(summarizeFeature016(seedEntries('005-016', 4))).toMatch(/entries/);
  });

  it('renders Feature017 and reacts to filter', () => {
    const entries = seedEntries('005-017', 6);
    render(<Feature017 label="Feature017 #4" entries={entries} />);
    expect(screen.getByTestId('feature-017')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-017-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-017-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature017 returns a non-empty string', () => {
    expect(summarizeFeature017(seedEntries('005-017', 4))).toMatch(/entries/);
  });

  it('renders Feature018 and reacts to filter', () => {
    const entries = seedEntries('005-018', 6);
    render(<Feature018 label="Feature018 #5" entries={entries} />);
    expect(screen.getByTestId('feature-018')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-018-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-018-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature018 returns a non-empty string', () => {
    expect(summarizeFeature018(seedEntries('005-018', 4))).toMatch(/entries/);
  });

  it('renders Feature019 and reacts to filter', () => {
    const entries = seedEntries('005-019', 6);
    render(<Feature019 label="Feature019 #6" entries={entries} />);
    expect(screen.getByTestId('feature-019')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-019-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-019-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature019 returns a non-empty string', () => {
    expect(summarizeFeature019(seedEntries('005-019', 4))).toMatch(/entries/);
  });

  it('renders Feature020 and reacts to filter', () => {
    const entries = seedEntries('005-020', 6);
    render(<Feature020 label="Feature020 #7" entries={entries} />);
    expect(screen.getByTestId('feature-020')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-020-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-020-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature020 returns a non-empty string', () => {
    expect(summarizeFeature020(seedEntries('005-020', 4))).toMatch(/entries/);
  });
});
