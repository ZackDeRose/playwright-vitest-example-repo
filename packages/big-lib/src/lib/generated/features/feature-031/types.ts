import type { Entry } from '../../shared/registry.js';

export interface Feature031Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature031State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature031State: Feature031State = {
  selectedId: null,
  filter: '',
};
