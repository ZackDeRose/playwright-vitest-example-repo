import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0053Id = Brand<string, 'Feature0053Id'>;

export type Feature0053Variant =
  | 'variant-0053-0'
  | 'variant-0053-1'
  | 'variant-0053-2'
  | 'variant-0053-3'
  | 'variant-0053-4'
  | 'variant-0053-5'
  | 'variant-0053-6'
  | 'variant-0053-7'
  | 'variant-0053-8'
  | 'variant-0053-9';

export interface Feature0053Entry {
  readonly id: Feature0053Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0053Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0053Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0053Entry>;
  readonly variant?: Feature0053Variant;
  readonly onSelect?: (entry: Feature0053Entry) => void;
}

export interface Feature0053State {
  readonly selectedId: Feature0053Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0053State: Feature0053State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0053Action =
  | { readonly type: 'select'; readonly id: Feature0053Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0053State['sortBy']; readonly dir: Feature0053State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
