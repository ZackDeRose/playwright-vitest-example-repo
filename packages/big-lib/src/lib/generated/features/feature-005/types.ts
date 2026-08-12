import type { Entry } from '../../shared/registry.js';

export interface Feature005Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature005State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature005State: Feature005State = {
  selectedId: null,
  filter: '',
};
