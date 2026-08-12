import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0058Id = Brand<string, 'Feature0058Id'>;

export type Feature0058Variant =
  | 'variant-0058-0'
  | 'variant-0058-1'
  | 'variant-0058-2'
  | 'variant-0058-3'
  | 'variant-0058-4'
  | 'variant-0058-5'
  | 'variant-0058-6'
  | 'variant-0058-7'
  | 'variant-0058-8'
  | 'variant-0058-9';

export interface Feature0058Entry {
  readonly id: Feature0058Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0058Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0058Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0058Entry>;
  readonly variant?: Feature0058Variant;
  readonly onSelect?: (entry: Feature0058Entry) => void;
}

export interface Feature0058State {
  readonly selectedId: Feature0058Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0058State: Feature0058State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0058Action =
  | { readonly type: 'select'; readonly id: Feature0058Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0058State['sortBy']; readonly dir: Feature0058State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
