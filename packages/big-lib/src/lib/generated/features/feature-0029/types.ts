import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0029Id = Brand<string, 'Feature0029Id'>;

export type Feature0029Variant =
  | 'variant-0029-0'
  | 'variant-0029-1'
  | 'variant-0029-2'
  | 'variant-0029-3'
  | 'variant-0029-4'
  | 'variant-0029-5'
  | 'variant-0029-6'
  | 'variant-0029-7'
  | 'variant-0029-8'
  | 'variant-0029-9';

export interface Feature0029Entry {
  readonly id: Feature0029Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0029Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0029Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0029Entry>;
  readonly variant?: Feature0029Variant;
  readonly onSelect?: (entry: Feature0029Entry) => void;
}

export interface Feature0029State {
  readonly selectedId: Feature0029Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0029State: Feature0029State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0029Action =
  | { readonly type: 'select'; readonly id: Feature0029Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0029State['sortBy']; readonly dir: Feature0029State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
