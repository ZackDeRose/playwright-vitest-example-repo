import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0016,
  reduceFeature0016,
  sortFeature0016,
  summarizeFeature0016,
} from './logic.js';
import {
  initialFeature0016State,
  type Feature0016Entry,
  type Feature0016State,
} from './types.js';

export function useFeature0016(entries: readonly Feature0016Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0016, initialFeature0016State);
  const filtered = useMemo(
    () => filterFeature0016(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0016(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0016(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0016State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
