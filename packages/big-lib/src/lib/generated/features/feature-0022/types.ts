import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0022Id = Brand<string, 'Feature0022Id'>;

export type Feature0022Variant =
  | 'variant-0022-0'
  | 'variant-0022-1'
  | 'variant-0022-2'
  | 'variant-0022-3'
  | 'variant-0022-4'
  | 'variant-0022-5'
  | 'variant-0022-6'
  | 'variant-0022-7'
  | 'variant-0022-8'
  | 'variant-0022-9';

export interface Feature0022Entry {
  readonly id: Feature0022Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0022Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0022Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0022Entry>;
  readonly variant?: Feature0022Variant;
  readonly onSelect?: (entry: Feature0022Entry) => void;
}

export interface Feature0022State {
  readonly selectedId: Feature0022Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0022State: Feature0022State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0022Action =
  | { readonly type: 'select'; readonly id: Feature0022Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0022State['sortBy']; readonly dir: Feature0022State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
