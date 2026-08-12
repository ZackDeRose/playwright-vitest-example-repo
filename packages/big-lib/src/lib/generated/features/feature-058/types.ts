import type { Entry } from '../../shared/registry.js';

export interface Feature058Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature058State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature058State: Feature058State = {
  selectedId: null,
  filter: '',
};
