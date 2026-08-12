import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0041Id = Brand<string, 'Feature0041Id'>;

export type Feature0041Variant =
  | 'variant-0041-0'
  | 'variant-0041-1'
  | 'variant-0041-2'
  | 'variant-0041-3'
  | 'variant-0041-4'
  | 'variant-0041-5'
  | 'variant-0041-6'
  | 'variant-0041-7'
  | 'variant-0041-8'
  | 'variant-0041-9';

export interface Feature0041Entry {
  readonly id: Feature0041Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0041Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0041Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0041Entry>;
  readonly variant?: Feature0041Variant;
  readonly onSelect?: (entry: Feature0041Entry) => void;
}

export interface Feature0041State {
  readonly selectedId: Feature0041Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0041State: Feature0041State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0041Action =
  | { readonly type: 'select'; readonly id: Feature0041Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0041State['sortBy']; readonly dir: Feature0041State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
