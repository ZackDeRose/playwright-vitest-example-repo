import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0039,
  reduceFeature0039,
  sortFeature0039,
  summarizeFeature0039,
} from './logic.js';
import {
  initialFeature0039State,
  type Feature0039Entry,
  type Feature0039State,
} from './types.js';

export function useFeature0039(entries: readonly Feature0039Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0039, initialFeature0039State);
  const filtered = useMemo(
    () => filterFeature0039(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0039(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0039(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0039State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
