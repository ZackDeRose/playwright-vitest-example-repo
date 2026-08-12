import { fireEvent, render, screen, cleanup } from '@testing-library/react';
import { Feature004, summarizeFeature004 } from '../features/feature-004/index.js';
import { Feature005, summarizeFeature005 } from '../features/feature-005/index.js';
import { Feature006, summarizeFeature006 } from '../features/feature-006/index.js';
import { Feature007, summarizeFeature007 } from '../features/feature-007/index.js';
import { Feature008, summarizeFeature008 } from '../features/feature-008/index.js';
import { Feature009, summarizeFeature009 } from '../features/feature-009/index.js';
import { Feature010, summarizeFeature010 } from '../features/feature-010/index.js';
import { Feature011, summarizeFeature011 } from '../features/feature-011/index.js';
import { seedEntries } from '../test-helpers.js';

afterEach(() => cleanup());

describe('spec-002', () => {
  it('renders Feature004 and reacts to filter', () => {
    const entries = seedEntries('002-004', 6);
    render(<Feature004 label="Feature004 #0" entries={entries} />);
    expect(screen.getByTestId('feature-004')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-004-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-004-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature004 returns a non-empty string', () => {
    expect(summarizeFeature004(seedEntries('002-004', 4))).toMatch(/entries/);
  });

  it('renders Feature005 and reacts to filter', () => {
    const entries = seedEntries('002-005', 6);
    render(<Feature005 label="Feature005 #1" entries={entries} />);
    expect(screen.getByTestId('feature-005')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-005-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-005-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature005 returns a non-empty string', () => {
    expect(summarizeFeature005(seedEntries('002-005', 4))).toMatch(/entries/);
  });

  it('renders Feature006 and reacts to filter', () => {
    const entries = seedEntries('002-006', 6);
    render(<Feature006 label="Feature006 #2" entries={entries} />);
    expect(screen.getByTestId('feature-006')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-006-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-006-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature006 returns a non-empty string', () => {
    expect(summarizeFeature006(seedEntries('002-006', 4))).toMatch(/entries/);
  });

  it('renders Feature007 and reacts to filter', () => {
    const entries = seedEntries('002-007', 6);
    render(<Feature007 label="Feature007 #3" entries={entries} />);
    expect(screen.getByTestId('feature-007')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-007-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-007-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature007 returns a non-empty string', () => {
    expect(summarizeFeature007(seedEntries('002-007', 4))).toMatch(/entries/);
  });

  it('renders Feature008 and reacts to filter', () => {
    const entries = seedEntries('002-008', 6);
    render(<Feature008 label="Feature008 #4" entries={entries} />);
    expect(screen.getByTestId('feature-008')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-008-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-008-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature008 returns a non-empty string', () => {
    expect(summarizeFeature008(seedEntries('002-008', 4))).toMatch(/entries/);
  });

  it('renders Feature009 and reacts to filter', () => {
    const entries = seedEntries('002-009', 6);
    render(<Feature009 label="Feature009 #5" entries={entries} />);
    expect(screen.getByTestId('feature-009')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-009-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-009-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature009 returns a non-empty string', () => {
    expect(summarizeFeature009(seedEntries('002-009', 4))).toMatch(/entries/);
  });

  it('renders Feature010 and reacts to filter', () => {
    const entries = seedEntries('002-010', 6);
    render(<Feature010 label="Feature010 #6" entries={entries} />);
    expect(screen.getByTestId('feature-010')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-010-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-010-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature010 returns a non-empty string', () => {
    expect(summarizeFeature010(seedEntries('002-010', 4))).toMatch(/entries/);
  });

  it('renders Feature011 and reacts to filter', () => {
    const entries = seedEntries('002-011', 6);
    render(<Feature011 label="Feature011 #7" entries={entries} />);
    expect(screen.getByTestId('feature-011')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-011-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-011-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature011 returns a non-empty string', () => {
    expect(summarizeFeature011(seedEntries('002-011', 4))).toMatch(/entries/);
  });
});
