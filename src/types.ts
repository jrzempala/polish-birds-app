export type PresencePeriod = 'year-round' | 'breeding' | 'migration';

export type NameLanguage = 'pl' | 'en';

export interface Bird {
  id: string;
  namePl: string;
  nameEnglish: string;
  description: string;
  habitat: string;
  size: string;
  presencePeriod: PresencePeriod;
  imageUrl: string;
}

export interface Sighting {
  id: string;
  birdId: string;
  date: string;
  place: string;
}

export type Tab = 'birds' | 'history';
