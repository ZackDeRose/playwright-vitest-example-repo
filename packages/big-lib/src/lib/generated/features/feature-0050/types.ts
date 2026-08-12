import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0050Id = Brand<string, 'Feature0050Id'>;

export type Feature0050Variant =
  | 'variant-0050-0'
  | 'variant-0050-1'
  | 'variant-0050-2'
  | 'variant-0050-3'
  | 'variant-0050-4'
  | 'variant-0050-5'
  | 'variant-0050-6'
  | 'variant-0050-7'
  | 'variant-0050-8'
  | 'variant-0050-9';

export interface Feature0050Entry {
  readonly id: Feature0050Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0050Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0050Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0050Entry>;
  readonly variant?: Feature0050Variant;
  readonly onSelect?: (entry: Feature0050Entry) => void;
}

export interface Feature0050State {
  readonly selectedId: Feature0050Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0050State: Feature0050State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0050Action =
  | { readonly type: 'select'; readonly id: Feature0050Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0050State['sortBy']; readonly dir: Feature0050State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
