import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0051,
  reduceFeature0051,
  sortFeature0051,
  summarizeFeature0051,
} from './logic.js';
import {
  initialFeature0051State,
  type Feature0051Entry,
  type Feature0051State,
} from './types.js';

export function useFeature0051(entries: readonly Feature0051Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0051, initialFeature0051State);
  const filtered = useMemo(
    () => filterFeature0051(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0051(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0051(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0051State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
