import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0044,
  reduceFeature0044,
  sortFeature0044,
  summarizeFeature0044,
} from './logic.js';
import {
  initialFeature0044State,
  type Feature0044Entry,
  type Feature0044State,
} from './types.js';

export function useFeature0044(entries: readonly Feature0044Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0044, initialFeature0044State);
  const filtered = useMemo(
    () => filterFeature0044(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0044(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0044(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0044State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
