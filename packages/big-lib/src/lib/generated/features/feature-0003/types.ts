import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0003Id = Brand<string, 'Feature0003Id'>;

export type Feature0003Variant =
  | 'variant-0003-0'
  | 'variant-0003-1'
  | 'variant-0003-2'
  | 'variant-0003-3'
  | 'variant-0003-4'
  | 'variant-0003-5'
  | 'variant-0003-6'
  | 'variant-0003-7'
  | 'variant-0003-8'
  | 'variant-0003-9';

export interface Feature0003Entry {
  readonly id: Feature0003Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0003Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0003Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0003Entry>;
  readonly variant?: Feature0003Variant;
  readonly onSelect?: (entry: Feature0003Entry) => void;
}

export interface Feature0003State {
  readonly selectedId: Feature0003Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0003State: Feature0003State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0003Action =
  | { readonly type: 'select'; readonly id: Feature0003Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0003State['sortBy']; readonly dir: Feature0003State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
