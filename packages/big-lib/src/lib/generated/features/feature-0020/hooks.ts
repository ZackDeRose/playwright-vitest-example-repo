import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0020,
  reduceFeature0020,
  sortFeature0020,
  summarizeFeature0020,
} from './logic.js';
import {
  initialFeature0020State,
  type Feature0020Entry,
  type Feature0020State,
} from './types.js';

export function useFeature0020(entries: readonly Feature0020Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0020, initialFeature0020State);
  const filtered = useMemo(
    () => filterFeature0020(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0020(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0020(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0020State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
