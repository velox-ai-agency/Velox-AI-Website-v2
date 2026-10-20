/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';
import { VeloxChatbot } from './components/VeloxChatbot';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { UseCasesPage } from './pages/UseCasesPage';
import { BlogPage } from './pages/BlogPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { Language } from './data/translations';
import { parseHashParams, setHashParams } from './utils/seo';
import { ThemeMode, getStoredTheme, applyTheme } from './utils/theme';
import { LogoVariantType } from './components/VeloxLogo';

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

  // 4. Routing State based on URL Hash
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
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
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
      </main>

      {/* Floating WhatsApp Action Hub */}
      <WhatsAppFloatingButton language={language} />

      {/* Velox Gemini AI Chatbot with User-Provided Logo */}
      <VeloxChatbot
        language={language}
        onRequestAudit={() => handleRequestAudit()}
      />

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
