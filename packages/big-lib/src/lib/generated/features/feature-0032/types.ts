import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0032Id = Brand<string, 'Feature0032Id'>;

export type Feature0032Variant =
  | 'variant-0032-0'
  | 'variant-0032-1'
  | 'variant-0032-2'
  | 'variant-0032-3'
  | 'variant-0032-4'
  | 'variant-0032-5'
  | 'variant-0032-6'
  | 'variant-0032-7'
  | 'variant-0032-8'
  | 'variant-0032-9';

export interface Feature0032Entry {
  readonly id: Feature0032Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0032Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0032Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0032Entry>;
  readonly variant?: Feature0032Variant;
  readonly onSelect?: (entry: Feature0032Entry) => void;
}

export interface Feature0032State {
  readonly selectedId: Feature0032Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0032State: Feature0032State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0032Action =
  | { readonly type: 'select'; readonly id: Feature0032Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0032State['sortBy']; readonly dir: Feature0032State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
