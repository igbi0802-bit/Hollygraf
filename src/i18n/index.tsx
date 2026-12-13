import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import * as Localization from 'expo-localization';
import { translations, type Locale } from './translations';

type Messages = (typeof translations)[Locale];

type I18nContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Messages;
};

const I18nContext = createContext<I18nContextValue | null>(null);

function resolveLocale(): Locale {
  const device = Localization.getLocales()[0]?.languageCode;
  return device === 'en' ? 'en' : 'uk';
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(resolveLocale);

  const value = useMemo(
    () => ({
      locale,
      setLocale,
      t: translations[locale] as Messages,
    }),
    [locale],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
}
