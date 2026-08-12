import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0015,
  reduceFeature0015,
  sortFeature0015,
  summarizeFeature0015,
} from './logic.js';
import {
  initialFeature0015State,
  type Feature0015Entry,
  type Feature0015State,
} from './types.js';

export function useFeature0015(entries: readonly Feature0015Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0015, initialFeature0015State);
  const filtered = useMemo(
    () => filterFeature0015(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0015(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0015(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0015State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
