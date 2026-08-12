import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0040Id = Brand<string, 'Feature0040Id'>;

export type Feature0040Variant =
  | 'variant-0040-0'
  | 'variant-0040-1'
  | 'variant-0040-2'
  | 'variant-0040-3'
  | 'variant-0040-4'
  | 'variant-0040-5'
  | 'variant-0040-6'
  | 'variant-0040-7'
  | 'variant-0040-8'
  | 'variant-0040-9';

export interface Feature0040Entry {
  readonly id: Feature0040Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0040Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0040Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0040Entry>;
  readonly variant?: Feature0040Variant;
  readonly onSelect?: (entry: Feature0040Entry) => void;
}

export interface Feature0040State {
  readonly selectedId: Feature0040Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0040State: Feature0040State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0040Action =
  | { readonly type: 'select'; readonly id: Feature0040Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0040State['sortBy']; readonly dir: Feature0040State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
