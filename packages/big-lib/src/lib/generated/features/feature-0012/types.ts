import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0012Id = Brand<string, 'Feature0012Id'>;

export type Feature0012Variant =
  | 'variant-0012-0'
  | 'variant-0012-1'
  | 'variant-0012-2'
  | 'variant-0012-3'
  | 'variant-0012-4'
  | 'variant-0012-5'
  | 'variant-0012-6'
  | 'variant-0012-7'
  | 'variant-0012-8'
  | 'variant-0012-9';

export interface Feature0012Entry {
  readonly id: Feature0012Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0012Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0012Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0012Entry>;
  readonly variant?: Feature0012Variant;
  readonly onSelect?: (entry: Feature0012Entry) => void;
}

export interface Feature0012State {
  readonly selectedId: Feature0012Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0012State: Feature0012State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0012Action =
  | { readonly type: 'select'; readonly id: Feature0012Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0012State['sortBy']; readonly dir: Feature0012State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
