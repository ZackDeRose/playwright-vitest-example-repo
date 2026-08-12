import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0004Id = Brand<string, 'Feature0004Id'>;

export type Feature0004Variant =
  | 'variant-0004-0'
  | 'variant-0004-1'
  | 'variant-0004-2'
  | 'variant-0004-3'
  | 'variant-0004-4'
  | 'variant-0004-5'
  | 'variant-0004-6'
  | 'variant-0004-7'
  | 'variant-0004-8'
  | 'variant-0004-9';

export interface Feature0004Entry {
  readonly id: Feature0004Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0004Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0004Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0004Entry>;
  readonly variant?: Feature0004Variant;
  readonly onSelect?: (entry: Feature0004Entry) => void;
}

export interface Feature0004State {
  readonly selectedId: Feature0004Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0004State: Feature0004State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0004Action =
  | { readonly type: 'select'; readonly id: Feature0004Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0004State['sortBy']; readonly dir: Feature0004State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
