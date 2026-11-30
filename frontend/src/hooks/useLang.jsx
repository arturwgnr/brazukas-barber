import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import en from '../i18n/en.json';
import pt from '../i18n/pt.json';

const DICTS = { en, pt };
const STORAGE_KEY = 'brazukas-lang';
const LangContext = createContext(null);

function readStoredLang() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === 'pt' ? 'pt' : 'en';
  } catch {
    return 'en';
  }
}

// Resolves "a.b.c" paths and fills {placeholders}.
function resolve(dict, path, vars) {
  const value = path.split('.').reduce((acc, key) => (acc == null ? acc : acc[key]), dict);
  if (typeof value !== 'string' || !vars) return value;
  return value.replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? `{${k}}`));
}

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(readStoredLang);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = DICTS[lang].meta.lang;
    root.dataset.theme = lang;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* storage unavailable: the choice just won't persist */
    }
  }, [lang]);

  const setLang = useCallback((next) => setLangState(next === 'pt' ? 'pt' : 'en'), []);
  const t = useCallback((path, vars) => resolve(DICTS[lang], path, vars), [lang]);

  const value = useMemo(
    () => ({ lang, setLang, t, locale: DICTS[lang].meta.locale }),
    [lang, setLang, t]
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used inside <LangProvider>');
  return ctx;
}
