import type { Entry } from '../../shared/registry.js';

export interface Feature042Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature042State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature042State: Feature042State = {
  selectedId: null,
  filter: '',
};
