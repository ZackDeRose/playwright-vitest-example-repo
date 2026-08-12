import type { Entry } from '../../shared/registry.js';

export interface Feature056Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature056State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature056State: Feature056State = {
  selectedId: null,
  filter: '',
};
