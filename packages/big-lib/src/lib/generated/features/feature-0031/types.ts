import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0031Id = Brand<string, 'Feature0031Id'>;

export type Feature0031Variant =
  | 'variant-0031-0'
  | 'variant-0031-1'
  | 'variant-0031-2'
  | 'variant-0031-3'
  | 'variant-0031-4'
  | 'variant-0031-5'
  | 'variant-0031-6'
  | 'variant-0031-7'
  | 'variant-0031-8'
  | 'variant-0031-9';

export interface Feature0031Entry {
  readonly id: Feature0031Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0031Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0031Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0031Entry>;
  readonly variant?: Feature0031Variant;
  readonly onSelect?: (entry: Feature0031Entry) => void;
}

export interface Feature0031State {
  readonly selectedId: Feature0031Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0031State: Feature0031State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0031Action =
  | { readonly type: 'select'; readonly id: Feature0031Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0031State['sortBy']; readonly dir: Feature0031State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
