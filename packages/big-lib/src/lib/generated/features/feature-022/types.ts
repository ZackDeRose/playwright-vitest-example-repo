import type { Entry } from '../../shared/registry.js';

export interface Feature022Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature022State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature022State: Feature022State = {
  selectedId: null,
  filter: '',
};
