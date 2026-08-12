import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0016Id = Brand<string, 'Feature0016Id'>;

export type Feature0016Variant =
  | 'variant-0016-0'
  | 'variant-0016-1'
  | 'variant-0016-2'
  | 'variant-0016-3'
  | 'variant-0016-4'
  | 'variant-0016-5'
  | 'variant-0016-6'
  | 'variant-0016-7'
  | 'variant-0016-8'
  | 'variant-0016-9';

export interface Feature0016Entry {
  readonly id: Feature0016Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0016Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0016Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0016Entry>;
  readonly variant?: Feature0016Variant;
  readonly onSelect?: (entry: Feature0016Entry) => void;
}

export interface Feature0016State {
  readonly selectedId: Feature0016Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0016State: Feature0016State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0016Action =
  | { readonly type: 'select'; readonly id: Feature0016Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0016State['sortBy']; readonly dir: Feature0016State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
