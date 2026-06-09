"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { CONTENT, type Content, type Lang } from "@/lib/content";
import { LeadModal } from "@/components/LeadModal";

interface AppContextValue {
  lang: Lang;
  t: Content;
  toggleLang: () => void;
  openLeadModal: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within <LanguageProvider>");
  return ctx;
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  const [modalOpen, setModalOpen] = useState(false);

  const t = CONTENT[lang];

  // Keep <html lang/dir> in sync so RTL flips correctly.
  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = t.dir;
  }, [lang, t.dir]);

  // Restore saved preference on first load.
  useEffect(() => {
    const saved = window.localStorage.getItem("lang");
    if (saved === "ar" || saved === "en") setLang(saved);
  }, []);

  const toggleLang = useCallback(() => {
    setLang((prev) => {
      const next = prev === "en" ? "ar" : "en";
      window.localStorage.setItem("lang", next);
      return next;
    });
  }, []);

  const openLeadModal = useCallback(() => setModalOpen(true), []);

  const value = useMemo<AppContextValue>(
    () => ({ lang, t, toggleLang, openLeadModal }),
    [lang, t, toggleLang, openLeadModal]
  );

  return (
    <AppContext.Provider value={value}>
      {children}
      <LeadModal open={modalOpen} onClose={() => setModalOpen(false)} t={t} lang={lang} />
    </AppContext.Provider>
  );
}
