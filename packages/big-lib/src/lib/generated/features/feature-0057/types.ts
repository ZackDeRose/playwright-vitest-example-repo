import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0057Id = Brand<string, 'Feature0057Id'>;

export type Feature0057Variant =
  | 'variant-0057-0'
  | 'variant-0057-1'
  | 'variant-0057-2'
  | 'variant-0057-3'
  | 'variant-0057-4'
  | 'variant-0057-5'
  | 'variant-0057-6'
  | 'variant-0057-7'
  | 'variant-0057-8'
  | 'variant-0057-9';

export interface Feature0057Entry {
  readonly id: Feature0057Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0057Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0057Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0057Entry>;
  readonly variant?: Feature0057Variant;
  readonly onSelect?: (entry: Feature0057Entry) => void;
}

export interface Feature0057State {
  readonly selectedId: Feature0057Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0057State: Feature0057State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0057Action =
  | { readonly type: 'select'; readonly id: Feature0057Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0057State['sortBy']; readonly dir: Feature0057State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
