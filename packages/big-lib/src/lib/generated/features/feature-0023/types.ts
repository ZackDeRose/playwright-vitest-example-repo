import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0023Id = Brand<string, 'Feature0023Id'>;

export type Feature0023Variant =
  | 'variant-0023-0'
  | 'variant-0023-1'
  | 'variant-0023-2'
  | 'variant-0023-3'
  | 'variant-0023-4'
  | 'variant-0023-5'
  | 'variant-0023-6'
  | 'variant-0023-7'
  | 'variant-0023-8'
  | 'variant-0023-9';

export interface Feature0023Entry {
  readonly id: Feature0023Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0023Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0023Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0023Entry>;
  readonly variant?: Feature0023Variant;
  readonly onSelect?: (entry: Feature0023Entry) => void;
}

export interface Feature0023State {
  readonly selectedId: Feature0023Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0023State: Feature0023State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0023Action =
  | { readonly type: 'select'; readonly id: Feature0023Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0023State['sortBy']; readonly dir: Feature0023State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
