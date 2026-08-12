import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0005,
  reduceFeature0005,
  sortFeature0005,
  summarizeFeature0005,
} from './logic.js';
import {
  initialFeature0005State,
  type Feature0005Entry,
  type Feature0005State,
} from './types.js';

export function useFeature0005(entries: readonly Feature0005Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0005, initialFeature0005State);
  const filtered = useMemo(
    () => filterFeature0005(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0005(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0005(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0005State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
