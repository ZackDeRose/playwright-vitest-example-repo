import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0056Id = Brand<string, 'Feature0056Id'>;

export type Feature0056Variant =
  | 'variant-0056-0'
  | 'variant-0056-1'
  | 'variant-0056-2'
  | 'variant-0056-3'
  | 'variant-0056-4'
  | 'variant-0056-5'
  | 'variant-0056-6'
  | 'variant-0056-7'
  | 'variant-0056-8'
  | 'variant-0056-9';

export interface Feature0056Entry {
  readonly id: Feature0056Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0056Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0056Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0056Entry>;
  readonly variant?: Feature0056Variant;
  readonly onSelect?: (entry: Feature0056Entry) => void;
}

export interface Feature0056State {
  readonly selectedId: Feature0056Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0056State: Feature0056State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0056Action =
  | { readonly type: 'select'; readonly id: Feature0056Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0056State['sortBy']; readonly dir: Feature0056State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
