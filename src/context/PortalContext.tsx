import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { LanguageCode, PageRoute, FileAttachment } from '../types/portal';
import { NAVIGATION_I18N, ROUTE_METADATA, NavTranslationBundle } from '../data/navigationI18n';

interface PortalContextValue {
  route: PageRoute;
  navigate: (nextRoute: PageRoute) => void;
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: NavTranslationBundle;
  fontScale: number;
  adjustFontScale: (direction: 'decrease' | 'reset' | 'increase') => void;
  highContrast: boolean;
  toggleHighContrast: () => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  activeDocumentPreview: FileAttachment | null;
  setActiveDocumentPreview: (doc: FileAttachment | null) => void;
  liveAnnouncement: string;
  announce: (message: string) => void;
}

const PortalContext = createContext<PortalContextValue | null>(null);

const VALID_ROUTES = Object.keys(ROUTE_METADATA) as PageRoute[];

function parseHashRoute(): PageRoute {
  const raw = window.location.hash.replace(/^#\/?/, '').trim() as PageRoute;
  return VALID_ROUTES.includes(raw) ? raw : 'home';
}

export const PortalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [route, setRoute] = useState<PageRoute>(() => parseHashRoute());
  const [language, setLanguageState] = useState<LanguageCode>(() => {
    const saved = localStorage.getItem('gp_language') as LanguageCode | null;
    return saved && (saved === 'en' || saved === 'as' || saved === 'hi') ? saved : 'en';
  });
  const [fontScale, setFontScale] = useState<number>(() => {
    const saved = Number(localStorage.getItem('gp_font_scale'));
    return saved >= 0.875 && saved <= 1.25 ? saved : 1;
  });
  const [highContrast, setHighContrast] = useState<boolean>(() => {
    return localStorage.getItem('gp_high_contrast') === 'true';
  });
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeDocumentPreview, setActiveDocumentPreview] = useState<FileAttachment | null>(null);
  const [liveAnnouncement, setLiveAnnouncement] = useState('');

  const announce = useCallback((message: string) => {
    setLiveAnnouncement('');
    window.setTimeout(() => setLiveAnnouncement(message), 40);
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashRoute();
      setRoute(next);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const meta = ROUTE_METADATA[route];
    document.title =
      route === 'home'
        ? 'Goalpara Polytechnic | Government of Assam Technical Education Portal'
        : `${meta.title} | Goalpara Polytechnic`;
  }, [route]);

  useEffect(() => {
    document.documentElement.style.setProperty('--font-scale', String(fontScale));
    localStorage.setItem('gp_font_scale', String(fontScale));
  }, [fontScale]);

  useEffect(() => {
    if (highContrast) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('gp_high_contrast', String(highContrast));
  }, [highContrast]);

  useEffect(() => {
    localStorage.setItem('gp_language', language);
    document.documentElement.lang = language === 'as' ? 'as' : language === 'hi' ? 'hi' : 'en';
  }, [language]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navigate = useCallback(
    (nextRoute: PageRoute) => {
      setRoute(nextRoute);
      window.location.hash = nextRoute === 'home' ? '' : `#/${nextRoute}`;
      window.scrollTo({ top: 0, behavior: 'auto' });
      const meta = ROUTE_METADATA[nextRoute];
      announce(`Navigated to ${meta.title}`);
      window.setTimeout(() => {
        const mainEl = document.getElementById('main-content');
        if (mainEl) {
          mainEl.focus({ preventScroll: true });
        }
      }, 50);
    },
    [announce]
  );

  const setLanguage = useCallback(
    (lang: LanguageCode) => {
      setLanguageState(lang);
      const label = lang === 'en' ? 'English' : lang === 'as' ? 'Assamese' : 'Hindi';
      announce(`Navigation language changed to ${label}`);
    },
    [announce]
  );

  const adjustFontScale = useCallback(
    (direction: 'decrease' | 'reset' | 'increase') => {
      setFontScale((prev) => {
        let next = prev;
        if (direction === 'decrease') next = Math.max(0.875, Number((prev - 0.125).toFixed(3)));
        if (direction === 'reset') next = 1;
        if (direction === 'increase') next = Math.min(1.25, Number((prev + 0.125).toFixed(3)));
        announce(`Text size set to ${Math.round(next * 100)} percent`);
        return next;
      });
    },
    [announce]
  );

  const toggleHighContrast = useCallback(() => {
    setHighContrast((prev) => {
      const next = !prev;
      announce(next ? 'High contrast dark view enabled' : 'Standard light view enabled');
      return next;
    });
  }, [announce]);

  return (
    <PortalContext.Provider
      value={{
        route,
        navigate,
        language,
        setLanguage,
        t: NAVIGATION_I18N[language],
        fontScale,
        adjustFontScale,
        highContrast,
        toggleHighContrast,
        searchOpen,
        setSearchOpen,
        activeDocumentPreview,
        setActiveDocumentPreview,
        liveAnnouncement,
        announce,
      }}
    >
      {children}
    </PortalContext.Provider>
  );
};

export function usePortal() {
  const ctx = useContext(PortalContext);
  if (!ctx) {
    throw new Error('usePortal must be used within PortalProvider');
  }
  return ctx;
}
