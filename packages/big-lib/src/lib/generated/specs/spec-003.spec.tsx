import { fireEvent, render, screen, cleanup } from '@testing-library/react';
import { Feature007, summarizeFeature007 } from '../features/feature-007/index.js';
import { Feature008, summarizeFeature008 } from '../features/feature-008/index.js';
import { Feature009, summarizeFeature009 } from '../features/feature-009/index.js';
import { Feature010, summarizeFeature010 } from '../features/feature-010/index.js';
import { Feature011, summarizeFeature011 } from '../features/feature-011/index.js';
import { Feature012, summarizeFeature012 } from '../features/feature-012/index.js';
import { Feature013, summarizeFeature013 } from '../features/feature-013/index.js';
import { Feature014, summarizeFeature014 } from '../features/feature-014/index.js';
import { seedEntries } from '../test-helpers.js';

afterEach(() => cleanup());

describe('spec-003', () => {
  it('renders Feature007 and reacts to filter', () => {
    const entries = seedEntries('003-007', 6);
    render(<Feature007 label="Feature007 #0" entries={entries} />);
    expect(screen.getByTestId('feature-007')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-007-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-007-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature007 returns a non-empty string', () => {
    expect(summarizeFeature007(seedEntries('003-007', 4))).toMatch(/entries/);
  });

  it('renders Feature008 and reacts to filter', () => {
    const entries = seedEntries('003-008', 6);
    render(<Feature008 label="Feature008 #1" entries={entries} />);
    expect(screen.getByTestId('feature-008')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-008-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-008-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature008 returns a non-empty string', () => {
    expect(summarizeFeature008(seedEntries('003-008', 4))).toMatch(/entries/);
  });

  it('renders Feature009 and reacts to filter', () => {
    const entries = seedEntries('003-009', 6);
    render(<Feature009 label="Feature009 #2" entries={entries} />);
    expect(screen.getByTestId('feature-009')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-009-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-009-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature009 returns a non-empty string', () => {
    expect(summarizeFeature009(seedEntries('003-009', 4))).toMatch(/entries/);
  });

  it('renders Feature010 and reacts to filter', () => {
    const entries = seedEntries('003-010', 6);
    render(<Feature010 label="Feature010 #3" entries={entries} />);
    expect(screen.getByTestId('feature-010')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-010-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-010-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature010 returns a non-empty string', () => {
    expect(summarizeFeature010(seedEntries('003-010', 4))).toMatch(/entries/);
  });

  it('renders Feature011 and reacts to filter', () => {
    const entries = seedEntries('003-011', 6);
    render(<Feature011 label="Feature011 #4" entries={entries} />);
    expect(screen.getByTestId('feature-011')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-011-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-011-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature011 returns a non-empty string', () => {
    expect(summarizeFeature011(seedEntries('003-011', 4))).toMatch(/entries/);
  });

  it('renders Feature012 and reacts to filter', () => {
    const entries = seedEntries('003-012', 6);
    render(<Feature012 label="Feature012 #5" entries={entries} />);
    expect(screen.getByTestId('feature-012')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-012-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-012-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature012 returns a non-empty string', () => {
    expect(summarizeFeature012(seedEntries('003-012', 4))).toMatch(/entries/);
  });

  it('renders Feature013 and reacts to filter', () => {
    const entries = seedEntries('003-013', 6);
    render(<Feature013 label="Feature013 #6" entries={entries} />);
    expect(screen.getByTestId('feature-013')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-013-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-013-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature013 returns a non-empty string', () => {
    expect(summarizeFeature013(seedEntries('003-013', 4))).toMatch(/entries/);
  });

  it('renders Feature014 and reacts to filter', () => {
    const entries = seedEntries('003-014', 6);
    render(<Feature014 label="Feature014 #7" entries={entries} />);
    expect(screen.getByTestId('feature-014')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-014-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-014-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature014 returns a non-empty string', () => {
    expect(summarizeFeature014(seedEntries('003-014', 4))).toMatch(/entries/);
  });
});
