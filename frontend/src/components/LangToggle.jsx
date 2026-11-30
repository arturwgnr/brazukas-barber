import { useLang } from '../hooks/useLang';
import { FlagBR, FlagIE } from './Flags';

export default function LangToggle({ className = '' }) {
  const { lang, setLang, t } = useLang();
  return (
    <div
      className={`lang-toggle lang-toggle--${lang} ${className}`}
      role="group"
      aria-label={t('nav.langLabel')}
    >
      <span className="lang-toggle__indicator" aria-hidden="true" />
      <button
        type="button"
        className={`lang-toggle__option ${lang === 'en' ? 'is-active' : ''}`}
        aria-pressed={lang === 'en'}
        onClick={() => setLang('en')}
      >
        <FlagIE />
        <span>EN</span>
      </button>
      <button
        type="button"
        className={`lang-toggle__option ${lang === 'pt' ? 'is-active' : ''}`}
        aria-pressed={lang === 'pt'}
        onClick={() => setLang('pt')}
      >
        <FlagBR />
        <span>PT</span>
      </button>
    </div>
  );
}
