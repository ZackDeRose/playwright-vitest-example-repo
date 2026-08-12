import { fireEvent, render, screen, cleanup } from '@testing-library/react';
import { Feature001, summarizeFeature001 } from '../features/feature-001/index.js';
import { Feature002, summarizeFeature002 } from '../features/feature-002/index.js';
import { Feature003, summarizeFeature003 } from '../features/feature-003/index.js';
import { Feature004, summarizeFeature004 } from '../features/feature-004/index.js';
import { Feature005, summarizeFeature005 } from '../features/feature-005/index.js';
import { Feature006, summarizeFeature006 } from '../features/feature-006/index.js';
import { Feature007, summarizeFeature007 } from '../features/feature-007/index.js';
import { Feature008, summarizeFeature008 } from '../features/feature-008/index.js';
import { seedEntries } from '../test-helpers.js';

afterEach(() => cleanup());

describe('spec-001', () => {
  it('renders Feature001 and reacts to filter', () => {
    const entries = seedEntries('001-001', 6);
    render(<Feature001 label="Feature001 #0" entries={entries} />);
    expect(screen.getByTestId('feature-001')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-001-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-001-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature001 returns a non-empty string', () => {
    expect(summarizeFeature001(seedEntries('001-001', 4))).toMatch(/entries/);
  });

  it('renders Feature002 and reacts to filter', () => {
    const entries = seedEntries('001-002', 6);
    render(<Feature002 label="Feature002 #1" entries={entries} />);
    expect(screen.getByTestId('feature-002')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-002-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-002-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature002 returns a non-empty string', () => {
    expect(summarizeFeature002(seedEntries('001-002', 4))).toMatch(/entries/);
  });

  it('renders Feature003 and reacts to filter', () => {
    const entries = seedEntries('001-003', 6);
    render(<Feature003 label="Feature003 #2" entries={entries} />);
    expect(screen.getByTestId('feature-003')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-003-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-003-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature003 returns a non-empty string', () => {
    expect(summarizeFeature003(seedEntries('001-003', 4))).toMatch(/entries/);
  });

  it('renders Feature004 and reacts to filter', () => {
    const entries = seedEntries('001-004', 6);
    render(<Feature004 label="Feature004 #3" entries={entries} />);
    expect(screen.getByTestId('feature-004')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-004-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-004-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature004 returns a non-empty string', () => {
    expect(summarizeFeature004(seedEntries('001-004', 4))).toMatch(/entries/);
  });

  it('renders Feature005 and reacts to filter', () => {
    const entries = seedEntries('001-005', 6);
    render(<Feature005 label="Feature005 #4" entries={entries} />);
    expect(screen.getByTestId('feature-005')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-005-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-005-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature005 returns a non-empty string', () => {
    expect(summarizeFeature005(seedEntries('001-005', 4))).toMatch(/entries/);
  });

  it('renders Feature006 and reacts to filter', () => {
    const entries = seedEntries('001-006', 6);
    render(<Feature006 label="Feature006 #5" entries={entries} />);
    expect(screen.getByTestId('feature-006')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-006-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-006-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature006 returns a non-empty string', () => {
    expect(summarizeFeature006(seedEntries('001-006', 4))).toMatch(/entries/);
  });

  it('renders Feature007 and reacts to filter', () => {
    const entries = seedEntries('001-007', 6);
    render(<Feature007 label="Feature007 #6" entries={entries} />);
    expect(screen.getByTestId('feature-007')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-007-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-007-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature007 returns a non-empty string', () => {
    expect(summarizeFeature007(seedEntries('001-007', 4))).toMatch(/entries/);
  });

  it('renders Feature008 and reacts to filter', () => {
    const entries = seedEntries('001-008', 6);
    render(<Feature008 label="Feature008 #7" entries={entries} />);
    expect(screen.getByTestId('feature-008')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-008-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-008-entry').length).toBeGreaterThan(0);
  });

  it('summarizeFeature008 returns a non-empty string', () => {
    expect(summarizeFeature008(seedEntries('001-008', 4))).toMatch(/entries/);
  });
});
