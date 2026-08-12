import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0054Id = Brand<string, 'Feature0054Id'>;

export type Feature0054Variant =
  | 'variant-0054-0'
  | 'variant-0054-1'
  | 'variant-0054-2'
  | 'variant-0054-3'
  | 'variant-0054-4'
  | 'variant-0054-5'
  | 'variant-0054-6'
  | 'variant-0054-7'
  | 'variant-0054-8'
  | 'variant-0054-9';

export interface Feature0054Entry {
  readonly id: Feature0054Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0054Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0054Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0054Entry>;
  readonly variant?: Feature0054Variant;
  readonly onSelect?: (entry: Feature0054Entry) => void;
}

export interface Feature0054State {
  readonly selectedId: Feature0054Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0054State: Feature0054State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0054Action =
  | { readonly type: 'select'; readonly id: Feature0054Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0054State['sortBy']; readonly dir: Feature0054State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
