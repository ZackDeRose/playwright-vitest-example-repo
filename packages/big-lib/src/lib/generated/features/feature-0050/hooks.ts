import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0050,
  reduceFeature0050,
  sortFeature0050,
  summarizeFeature0050,
} from './logic.js';
import {
  initialFeature0050State,
  type Feature0050Entry,
  type Feature0050State,
} from './types.js';

export function useFeature0050(entries: readonly Feature0050Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0050, initialFeature0050State);
  const filtered = useMemo(
    () => filterFeature0050(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0050(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0050(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0050State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
