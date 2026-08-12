import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0026Id = Brand<string, 'Feature0026Id'>;

export type Feature0026Variant =
  | 'variant-0026-0'
  | 'variant-0026-1'
  | 'variant-0026-2'
  | 'variant-0026-3'
  | 'variant-0026-4'
  | 'variant-0026-5'
  | 'variant-0026-6'
  | 'variant-0026-7'
  | 'variant-0026-8'
  | 'variant-0026-9';

export interface Feature0026Entry {
  readonly id: Feature0026Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0026Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0026Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0026Entry>;
  readonly variant?: Feature0026Variant;
  readonly onSelect?: (entry: Feature0026Entry) => void;
}

export interface Feature0026State {
  readonly selectedId: Feature0026Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0026State: Feature0026State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0026Action =
  | { readonly type: 'select'; readonly id: Feature0026Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0026State['sortBy']; readonly dir: Feature0026State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
