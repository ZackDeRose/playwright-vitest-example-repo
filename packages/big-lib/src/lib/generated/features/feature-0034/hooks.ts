import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0034,
  reduceFeature0034,
  sortFeature0034,
  summarizeFeature0034,
} from './logic.js';
import {
  initialFeature0034State,
  type Feature0034Entry,
  type Feature0034State,
} from './types.js';

export function useFeature0034(entries: readonly Feature0034Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0034, initialFeature0034State);
  const filtered = useMemo(
    () => filterFeature0034(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0034(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0034(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0034State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
