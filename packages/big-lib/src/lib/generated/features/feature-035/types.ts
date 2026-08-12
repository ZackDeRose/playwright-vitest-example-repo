import type { Entry } from '../../shared/registry.js';

export interface Feature035Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature035State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature035State: Feature035State = {
  selectedId: null,
  filter: '',
};
