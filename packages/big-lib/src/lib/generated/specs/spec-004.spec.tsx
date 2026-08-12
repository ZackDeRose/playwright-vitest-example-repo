import { fireEvent, render, screen, cleanup } from '@testing-library/react';
import { Feature010, summarizeFeature010 } from '../features/feature-010/index.js';
import { Feature011, summarizeFeature011 } from '../features/feature-011/index.js';
import { Feature012, summarizeFeature012 } from '../features/feature-012/index.js';
import { Feature013, summarizeFeature013 } from '../features/feature-013/index.js';
import { Feature014, summarizeFeature014 } from '../features/feature-014/index.js';
import { Feature015, summarizeFeature015 } from '../features/feature-015/index.js';
import { Feature016, summarizeFeature016 } from '../features/feature-016/index.js';
import { Feature017, summarizeFeature017 } from '../features/feature-017/index.js';
import { seedEntries } from '../test-helpers.js';

afterEach(() => cleanup());

describe('spec-004', () => {
  it('renders Feature010 and reacts to filter', () => {
    const entries = seedEntries('004-010', 6);
    render(<Feature010 label="Feature010 #0" entries={entries} />);
    expect(screen.getByTestId('feature-010')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-010-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-010-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature010 returns a non-empty string', () => {
    expect(summarizeFeature010(seedEntries('004-010', 4))).toMatch(/entries/);
  });

  it('renders Feature011 and reacts to filter', () => {
    const entries = seedEntries('004-011', 6);
    render(<Feature011 label="Feature011 #1" entries={entries} />);
    expect(screen.getByTestId('feature-011')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-011-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-011-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature011 returns a non-empty string', () => {
    expect(summarizeFeature011(seedEntries('004-011', 4))).toMatch(/entries/);
  });

  it('renders Feature012 and reacts to filter', () => {
    const entries = seedEntries('004-012', 6);
    render(<Feature012 label="Feature012 #2" entries={entries} />);
    expect(screen.getByTestId('feature-012')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-012-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-012-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature012 returns a non-empty string', () => {
    expect(summarizeFeature012(seedEntries('004-012', 4))).toMatch(/entries/);
  });

  it('renders Feature013 and reacts to filter', () => {
    const entries = seedEntries('004-013', 6);
    render(<Feature013 label="Feature013 #3" entries={entries} />);
    expect(screen.getByTestId('feature-013')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-013-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-013-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature013 returns a non-empty string', () => {
    expect(summarizeFeature013(seedEntries('004-013', 4))).toMatch(/entries/);
  });

  it('renders Feature014 and reacts to filter', () => {
    const entries = seedEntries('004-014', 6);
    render(<Feature014 label="Feature014 #4" entries={entries} />);
    expect(screen.getByTestId('feature-014')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-014-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-014-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature014 returns a non-empty string', () => {
    expect(summarizeFeature014(seedEntries('004-014', 4))).toMatch(/entries/);
  });

  it('renders Feature015 and reacts to filter', () => {
    const entries = seedEntries('004-015', 6);
    render(<Feature015 label="Feature015 #5" entries={entries} />);
    expect(screen.getByTestId('feature-015')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-015-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-015-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature015 returns a non-empty string', () => {
    expect(summarizeFeature015(seedEntries('004-015', 4))).toMatch(/entries/);
  });

  it('renders Feature016 and reacts to filter', () => {
    const entries = seedEntries('004-016', 6);
    render(<Feature016 label="Feature016 #6" entries={entries} />);
    expect(screen.getByTestId('feature-016')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-016-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-016-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature016 returns a non-empty string', () => {
    expect(summarizeFeature016(seedEntries('004-016', 4))).toMatch(/entries/);
  });

  it('renders Feature017 and reacts to filter', () => {
    const entries = seedEntries('004-017', 6);
    render(<Feature017 label="Feature017 #7" entries={entries} />);
    expect(screen.getByTestId('feature-017')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-017-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-017-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature017 returns a non-empty string', () => {
    expect(summarizeFeature017(seedEntries('004-017', 4))).toMatch(/entries/);
  });
});
