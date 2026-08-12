import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0059Id = Brand<string, 'Feature0059Id'>;

export type Feature0059Variant =
  | 'variant-0059-0'
  | 'variant-0059-1'
  | 'variant-0059-2'
  | 'variant-0059-3'
  | 'variant-0059-4'
  | 'variant-0059-5'
  | 'variant-0059-6'
  | 'variant-0059-7'
  | 'variant-0059-8'
  | 'variant-0059-9';

export interface Feature0059Entry {
  readonly id: Feature0059Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0059Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0059Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0059Entry>;
  readonly variant?: Feature0059Variant;
  readonly onSelect?: (entry: Feature0059Entry) => void;
}

export interface Feature0059State {
  readonly selectedId: Feature0059Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0059State: Feature0059State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0059Action =
  | { readonly type: 'select'; readonly id: Feature0059Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0059State['sortBy']; readonly dir: Feature0059State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
