import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0021Id = Brand<string, 'Feature0021Id'>;

export type Feature0021Variant =
  | 'variant-0021-0'
  | 'variant-0021-1'
  | 'variant-0021-2'
  | 'variant-0021-3'
  | 'variant-0021-4'
  | 'variant-0021-5'
  | 'variant-0021-6'
  | 'variant-0021-7'
  | 'variant-0021-8'
  | 'variant-0021-9';

export interface Feature0021Entry {
  readonly id: Feature0021Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0021Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0021Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0021Entry>;
  readonly variant?: Feature0021Variant;
  readonly onSelect?: (entry: Feature0021Entry) => void;
}

export interface Feature0021State {
  readonly selectedId: Feature0021Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0021State: Feature0021State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0021Action =
  | { readonly type: 'select'; readonly id: Feature0021Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0021State['sortBy']; readonly dir: Feature0021State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
