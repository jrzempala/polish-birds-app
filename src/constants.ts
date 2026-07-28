import type { PresencePeriod } from './types';

export const SIGHTINGS_STORAGE_KEY = 'polish-birds-sightings';
export const LANGUAGE_STORAGE_KEY = 'polish-birds-language';

export const PRESENCE_LABELS: Record<PresencePeriod, string> = {
  'year-round': 'Year-round',
  breeding: 'Breeding season',
  migration: 'Migration',
};
