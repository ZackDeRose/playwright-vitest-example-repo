import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0025Id = Brand<string, 'Feature0025Id'>;

export type Feature0025Variant =
  | 'variant-0025-0'
  | 'variant-0025-1'
  | 'variant-0025-2'
  | 'variant-0025-3'
  | 'variant-0025-4'
  | 'variant-0025-5'
  | 'variant-0025-6'
  | 'variant-0025-7'
  | 'variant-0025-8'
  | 'variant-0025-9';

export interface Feature0025Entry {
  readonly id: Feature0025Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0025Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0025Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0025Entry>;
  readonly variant?: Feature0025Variant;
  readonly onSelect?: (entry: Feature0025Entry) => void;
}

export interface Feature0025State {
  readonly selectedId: Feature0025Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0025State: Feature0025State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0025Action =
  | { readonly type: 'select'; readonly id: Feature0025Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0025State['sortBy']; readonly dir: Feature0025State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
