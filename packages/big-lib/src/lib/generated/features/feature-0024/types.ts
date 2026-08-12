import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0024Id = Brand<string, 'Feature0024Id'>;

export type Feature0024Variant =
  | 'variant-0024-0'
  | 'variant-0024-1'
  | 'variant-0024-2'
  | 'variant-0024-3'
  | 'variant-0024-4'
  | 'variant-0024-5'
  | 'variant-0024-6'
  | 'variant-0024-7'
  | 'variant-0024-8'
  | 'variant-0024-9';

export interface Feature0024Entry {
  readonly id: Feature0024Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0024Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0024Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0024Entry>;
  readonly variant?: Feature0024Variant;
  readonly onSelect?: (entry: Feature0024Entry) => void;
}

export interface Feature0024State {
  readonly selectedId: Feature0024Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0024State: Feature0024State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0024Action =
  | { readonly type: 'select'; readonly id: Feature0024Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0024State['sortBy']; readonly dir: Feature0024State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
