import type { Bird, NameLanguage } from '../types';

export function getBirdName(bird: Bird, lang: NameLanguage): string {
  return lang === 'pl' ? bird.namePl : bird.nameEnglish;
}
