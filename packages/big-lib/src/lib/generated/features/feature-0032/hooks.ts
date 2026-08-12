import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0032,
  reduceFeature0032,
  sortFeature0032,
  summarizeFeature0032,
} from './logic.js';
import {
  initialFeature0032State,
  type Feature0032Entry,
  type Feature0032State,
} from './types.js';

export function useFeature0032(entries: readonly Feature0032Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0032, initialFeature0032State);
  const filtered = useMemo(
    () => filterFeature0032(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0032(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0032(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0032State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
