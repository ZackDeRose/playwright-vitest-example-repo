import type { Entry } from '../../shared/registry.js';

export interface Feature037Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature037State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature037State: Feature037State = {
  selectedId: null,
  filter: '',
};
