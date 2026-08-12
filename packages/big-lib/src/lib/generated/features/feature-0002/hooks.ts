import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0002,
  reduceFeature0002,
  sortFeature0002,
  summarizeFeature0002,
} from './logic.js';
import {
  initialFeature0002State,
  type Feature0002Entry,
  type Feature0002State,
} from './types.js';

export function useFeature0002(entries: readonly Feature0002Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0002, initialFeature0002State);
  const filtered = useMemo(
    () => filterFeature0002(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0002(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0002(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0002State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
