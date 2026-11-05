/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Language } from './data/translations';
import { parseHashParams, setHashParams } from './utils/seo';
import { ThemeMode, getStoredTheme, applyTheme } from './utils/theme';
import { LogoVariantType } from './components/VeloxLogo';

// ---------------------------------------------------------------------------
// Code splitting: secondary routes load on demand. HomePage is imported
// eagerly because it is the default route and contains the LCP element —
// lazy-loading it would add a round trip before first paint (FCP/LCP).
// ---------------------------------------------------------------------------
import { HomePage } from './pages/HomePage';

const ServicesPage = lazy(() => import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage })));
const UseCasesPage = lazy(() => import('./pages/UseCasesPage').then((m) => ({ default: m.UseCasesPage })));
const BlogPage = lazy(() => import('./pages/BlogPage').then((m) => ({ default: m.BlogPage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage').then((m) => ({ default: m.PrivacyPolicyPage })));
const TermsOfServicePage = lazy(() => import('./pages/TermsOfServicePage').then((m) => ({ default: m.TermsOfServicePage })));

// Deferred widgets — not needed for first paint.
const WhatsAppFloatingButton = lazy(() =>
  import('./components/WhatsAppFloatingButton').then((m) => ({ default: m.WhatsAppFloatingButton }))
);
const VeloxChatbot = lazy(() =>
  import('./components/VeloxChatbot').then((m) => ({ default: m.VeloxChatbot }))
);

/** Minimal, non-jarring placeholder while a route chunk loads. */
function RouteFallback() {
  return <div className="min-h-[60vh]" aria-hidden="true" />;
}

export default function App() {
  // 1. Theme State: locked to 'cyan' (Velox Cyber Azure Theme)
  const [theme] = useState<ThemeMode>('cyan');

  // 2. Logo Presentation Variant: locked to user-provided original asset
  const [logoVariant] = useState<LogoVariantType>('original-asset');

  // Enforce Velox Cyber Azure Theme on mount
  useEffect(() => {
    applyTheme('cyan');
  }, []);

  // 3. Language State with localStorage persistence (Default: Arabic, RTL)
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const stored = localStorage.getItem('velox_lang') as Language;
      if (stored === 'ar' || stored === 'en') return stored;
    } catch {
      // ignore
    }
    return 'ar';
  });

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem('velox_lang', lang);
    } catch {
      // ignore
    }
  }, []);

  // Sync HTML lang and dir attributes
  useEffect(() => {
    document.documentElement.setAttribute('lang', language);
    document.documentElement.setAttribute('dir', language === 'ar' ? 'rtl' : 'ltr');
    if (language === 'ar') {
      document.body.classList.remove('font-jakarta');
      document.body.classList.add('font-cairo');
    } else {
      document.body.classList.remove('font-cairo');
      document.body.classList.add('font-jakarta');
    }
  }, [language]);

  // 4. Routing State (path-based, SEO-friendly)
  const [activePage, setActivePage] = useState<string>('home');
  const [routeParams, setRouteParams] = useState<Record<string, string>>({});
  const [auditPrefill, setAuditPrefill] = useState<any>(null);

  const handleHashChange = useCallback(() => {
    const params = parseHashParams();
    const page = params.page || 'home';
    setActivePage(page);
    setRouteParams(params);
  }, []);

  useEffect(() => {
    handleHashChange();
    window.addEventListener('popstate', handleHashChange);
    return () => window.removeEventListener('popstate', handleHashChange);
  }, [handleHashChange]);

  const navigateTo = (pageId: string, params: Record<string, string> = {}) => {
    setActivePage(pageId);
    setRouteParams(params);
    setHashParams({ page: pageId, ...params });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRequestAudit = (prefillData?: any) => {
    if (prefillData) {
      setAuditPrefill(prefillData);
    }
    navigateTo('contact');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--theme-bg-main)] text-[var(--theme-text-body)] transition-colors duration-300 relative selection:bg-[#00d2ff]/30 selection:text-white">

      {/* Global Top Navbar */}
      <Navbar
        language={language}
        setLanguage={setLanguage}
        activePage={activePage}
        setActivePage={(page) => navigateTo(page)}
        onRequestAudit={() => handleRequestAudit()}
      />

      {/* Main Content Area */}
      <main className="flex-grow">
        <Suspense fallback={<RouteFallback />}>
          {activePage === 'home' && (
            <HomePage
              language={language}
              onNavigate={(page) => navigateTo(page)}
              onRequestAudit={handleRequestAudit}
            />
          )}

          {activePage === 'services' && (
            <ServicesPage
              language={language}
              initialServiceSlug={routeParams.service}
              onRequestAudit={handleRequestAudit}
            />
          )}

          {activePage === 'usecases' && (
            <UseCasesPage
              language={language}
              initialCaseId={routeParams.case}
              onRequestAudit={handleRequestAudit}
            />
          )}

          {activePage === 'blog' && (
            <BlogPage
              language={language}
              initialPostId={routeParams.id}
              onRequestAudit={handleRequestAudit}
            />
          )}

          {activePage === 'about' && (
            <AboutPage
              language={language}
              onRequestAudit={handleRequestAudit}
            />
          )}

          {activePage === 'contact' && (
            <ContactPage
              language={language}
              prefillData={auditPrefill}
            />
          )}

          {activePage === 'privacy' && (
            <PrivacyPolicyPage
              language={language}
              onNavigate={(page) => navigateTo(page)}
              onRequestAudit={handleRequestAudit}
            />
          )}

          {activePage === 'terms' && (
            <TermsOfServicePage
              language={language}
              onNavigate={(page) => navigateTo(page)}
              onRequestAudit={handleRequestAudit}
            />
          )}
        </Suspense>
      </main>

      {/* Deferred floating widgets — loaded after first paint */}
      <Suspense fallback={null}>
        <WhatsAppFloatingButton language={language} />
        <VeloxChatbot
          language={language}
          onRequestAudit={() => handleRequestAudit()}
        />
      </Suspense>

      {/* Global Luxury Footer */}
      <Footer
        language={language}
        onNavigate={(page) => navigateTo(page)}
        onRequestAudit={() => handleRequestAudit()}
        theme={theme}
        logoVariant={logoVariant}
      />

    </div>
  );
}
