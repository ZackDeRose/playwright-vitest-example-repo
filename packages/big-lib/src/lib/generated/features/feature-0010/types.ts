import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0010Id = Brand<string, 'Feature0010Id'>;

export type Feature0010Variant =
  | 'variant-0010-0'
  | 'variant-0010-1'
  | 'variant-0010-2'
  | 'variant-0010-3'
  | 'variant-0010-4'
  | 'variant-0010-5'
  | 'variant-0010-6'
  | 'variant-0010-7'
  | 'variant-0010-8'
  | 'variant-0010-9';

export interface Feature0010Entry {
  readonly id: Feature0010Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0010Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0010Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0010Entry>;
  readonly variant?: Feature0010Variant;
  readonly onSelect?: (entry: Feature0010Entry) => void;
}

export interface Feature0010State {
  readonly selectedId: Feature0010Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0010State: Feature0010State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0010Action =
  | { readonly type: 'select'; readonly id: Feature0010Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0010State['sortBy']; readonly dir: Feature0010State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
