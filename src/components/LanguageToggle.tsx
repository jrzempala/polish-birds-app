import { useLanguage } from '../hooks/useLanguage';
import type { NameLanguage } from '../types';

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="language-toggle" role="group" aria-label="Species name language">
      {(['pl', 'en'] as NameLanguage[]).map((option) => (
        <button
          key={option}
          type="button"
          className={language === option ? 'language-toggle__btn is-active' : 'language-toggle__btn'}
          onClick={() => setLanguage(option)}
          aria-pressed={language === option}
        >
          {option.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
