import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0007Id = Brand<string, 'Feature0007Id'>;

export type Feature0007Variant =
  | 'variant-0007-0'
  | 'variant-0007-1'
  | 'variant-0007-2'
  | 'variant-0007-3'
  | 'variant-0007-4'
  | 'variant-0007-5'
  | 'variant-0007-6'
  | 'variant-0007-7'
  | 'variant-0007-8'
  | 'variant-0007-9';

export interface Feature0007Entry {
  readonly id: Feature0007Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0007Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0007Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0007Entry>;
  readonly variant?: Feature0007Variant;
  readonly onSelect?: (entry: Feature0007Entry) => void;
}

export interface Feature0007State {
  readonly selectedId: Feature0007Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0007State: Feature0007State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0007Action =
  | { readonly type: 'select'; readonly id: Feature0007Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0007State['sortBy']; readonly dir: Feature0007State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
