import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0052Id = Brand<string, 'Feature0052Id'>;

export type Feature0052Variant =
  | 'variant-0052-0'
  | 'variant-0052-1'
  | 'variant-0052-2'
  | 'variant-0052-3'
  | 'variant-0052-4'
  | 'variant-0052-5'
  | 'variant-0052-6'
  | 'variant-0052-7'
  | 'variant-0052-8'
  | 'variant-0052-9';

export interface Feature0052Entry {
  readonly id: Feature0052Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0052Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0052Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0052Entry>;
  readonly variant?: Feature0052Variant;
  readonly onSelect?: (entry: Feature0052Entry) => void;
}

export interface Feature0052State {
  readonly selectedId: Feature0052Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0052State: Feature0052State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0052Action =
  | { readonly type: 'select'; readonly id: Feature0052Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0052State['sortBy']; readonly dir: Feature0052State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
