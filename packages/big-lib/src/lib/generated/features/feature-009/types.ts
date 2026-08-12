import type { Entry } from '../../shared/registry.js';

export interface Feature009Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature009State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature009State: Feature009State = {
  selectedId: null,
  filter: '',
};
