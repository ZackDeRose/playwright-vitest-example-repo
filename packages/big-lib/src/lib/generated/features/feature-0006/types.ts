import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0006Id = Brand<string, 'Feature0006Id'>;

export type Feature0006Variant =
  | 'variant-0006-0'
  | 'variant-0006-1'
  | 'variant-0006-2'
  | 'variant-0006-3'
  | 'variant-0006-4'
  | 'variant-0006-5'
  | 'variant-0006-6'
  | 'variant-0006-7'
  | 'variant-0006-8'
  | 'variant-0006-9';

export interface Feature0006Entry {
  readonly id: Feature0006Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0006Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0006Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0006Entry>;
  readonly variant?: Feature0006Variant;
  readonly onSelect?: (entry: Feature0006Entry) => void;
}

export interface Feature0006State {
  readonly selectedId: Feature0006Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0006State: Feature0006State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0006Action =
  | { readonly type: 'select'; readonly id: Feature0006Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0006State['sortBy']; readonly dir: Feature0006State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
