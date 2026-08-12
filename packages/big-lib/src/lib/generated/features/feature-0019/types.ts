import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0019Id = Brand<string, 'Feature0019Id'>;

export type Feature0019Variant =
  | 'variant-0019-0'
  | 'variant-0019-1'
  | 'variant-0019-2'
  | 'variant-0019-3'
  | 'variant-0019-4'
  | 'variant-0019-5'
  | 'variant-0019-6'
  | 'variant-0019-7'
  | 'variant-0019-8'
  | 'variant-0019-9';

export interface Feature0019Entry {
  readonly id: Feature0019Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0019Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0019Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0019Entry>;
  readonly variant?: Feature0019Variant;
  readonly onSelect?: (entry: Feature0019Entry) => void;
}

export interface Feature0019State {
  readonly selectedId: Feature0019Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0019State: Feature0019State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0019Action =
  | { readonly type: 'select'; readonly id: Feature0019Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0019State['sortBy']; readonly dir: Feature0019State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
