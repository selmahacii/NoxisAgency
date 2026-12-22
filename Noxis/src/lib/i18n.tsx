import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Lang, Text } from "@/content/services";

interface I18nValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  /** Choisit la version d'un texte bilingue : tr({ fr, ar }). */
  tr: (text: Text) => string;
}

const I18nContext = createContext<I18nValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("fr");

  useEffect(() => {
    try {
      const stored = localStorage.getItem("noxis-lang");
      if (stored === "ar") setLangState(stored);
    } catch {
      // Stockage indisponible : on reste en français.
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem("noxis-lang", next);
    } catch {
      // Préférence non conservée.
    }
  };

  return (
    <I18nContext.Provider value={{ lang, setLang, tr: (text) => text[lang] }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside I18nProvider");
  return ctx;
}
