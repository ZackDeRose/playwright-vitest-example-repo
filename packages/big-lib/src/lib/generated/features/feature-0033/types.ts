import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0033Id = Brand<string, 'Feature0033Id'>;

export type Feature0033Variant =
  | 'variant-0033-0'
  | 'variant-0033-1'
  | 'variant-0033-2'
  | 'variant-0033-3'
  | 'variant-0033-4'
  | 'variant-0033-5'
  | 'variant-0033-6'
  | 'variant-0033-7'
  | 'variant-0033-8'
  | 'variant-0033-9';

export interface Feature0033Entry {
  readonly id: Feature0033Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0033Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0033Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0033Entry>;
  readonly variant?: Feature0033Variant;
  readonly onSelect?: (entry: Feature0033Entry) => void;
}

export interface Feature0033State {
  readonly selectedId: Feature0033Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0033State: Feature0033State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0033Action =
  | { readonly type: 'select'; readonly id: Feature0033Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0033State['sortBy']; readonly dir: Feature0033State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
