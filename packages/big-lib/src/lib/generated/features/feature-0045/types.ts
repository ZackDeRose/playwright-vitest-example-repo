import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0045Id = Brand<string, 'Feature0045Id'>;

export type Feature0045Variant =
  | 'variant-0045-0'
  | 'variant-0045-1'
  | 'variant-0045-2'
  | 'variant-0045-3'
  | 'variant-0045-4'
  | 'variant-0045-5'
  | 'variant-0045-6'
  | 'variant-0045-7'
  | 'variant-0045-8'
  | 'variant-0045-9';

export interface Feature0045Entry {
  readonly id: Feature0045Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0045Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0045Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0045Entry>;
  readonly variant?: Feature0045Variant;
  readonly onSelect?: (entry: Feature0045Entry) => void;
}

export interface Feature0045State {
  readonly selectedId: Feature0045Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0045State: Feature0045State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0045Action =
  | { readonly type: 'select'; readonly id: Feature0045Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0045State['sortBy']; readonly dir: Feature0045State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
