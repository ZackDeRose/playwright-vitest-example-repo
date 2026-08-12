import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0015Id = Brand<string, 'Feature0015Id'>;

export type Feature0015Variant =
  | 'variant-0015-0'
  | 'variant-0015-1'
  | 'variant-0015-2'
  | 'variant-0015-3'
  | 'variant-0015-4'
  | 'variant-0015-5'
  | 'variant-0015-6'
  | 'variant-0015-7'
  | 'variant-0015-8'
  | 'variant-0015-9';

export interface Feature0015Entry {
  readonly id: Feature0015Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0015Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0015Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0015Entry>;
  readonly variant?: Feature0015Variant;
  readonly onSelect?: (entry: Feature0015Entry) => void;
}

export interface Feature0015State {
  readonly selectedId: Feature0015Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0015State: Feature0015State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0015Action =
  | { readonly type: 'select'; readonly id: Feature0015Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0015State['sortBy']; readonly dir: Feature0015State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
