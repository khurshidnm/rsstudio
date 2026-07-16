import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { TRANSLATIONS, type LangCode, type Translation } from './translations';

const STORAGE_KEY = 'rs-studio-lang';
const DEFAULT_LANG: LangCode = 'ru';
const LANG_CODES: LangCode[] = ['ru', 'uz', 'en'];

interface LanguageContextValue {
  lang: LangCode;
  t: Translation;
  setLang: (lang: LangCode) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function readStoredLang(): LangCode {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && LANG_CODES.includes(saved as LangCode)) {
      return saved as LangCode;
    }
  } catch {
    // localStorage unavailable (private mode, SSR, etc.) — fall back silently.
  }
  return DEFAULT_LANG;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<LangCode>(readStoredLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = TRANSLATIONS[lang].meta.title;
  }, [lang]);

  const setLang = (next: LangCode) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore write failures
    }
  };

  const value = useMemo<LanguageContextValue>(
    () => ({ lang, t: TRANSLATIONS[lang], setLang }),
    [lang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}

export { LANG_CODES };
