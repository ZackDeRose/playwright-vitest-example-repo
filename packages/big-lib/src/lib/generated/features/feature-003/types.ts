import type { Entry } from '../../shared/registry.js';

export interface Feature003Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature003State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature003State: Feature003State = {
  selectedId: null,
  filter: '',
};
