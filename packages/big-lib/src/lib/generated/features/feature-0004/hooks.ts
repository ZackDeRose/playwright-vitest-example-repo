import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0004,
  reduceFeature0004,
  sortFeature0004,
  summarizeFeature0004,
} from './logic.js';
import {
  initialFeature0004State,
  type Feature0004Entry,
  type Feature0004State,
} from './types.js';

export function useFeature0004(entries: readonly Feature0004Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0004, initialFeature0004State);
  const filtered = useMemo(
    () => filterFeature0004(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0004(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0004(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0004State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
