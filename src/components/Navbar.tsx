import React, { useState, useEffect } from 'react';
import { Language, translations } from '../data/translations';
import { 
  Globe, 
  Menu, 
  X, 
  FileSearch,
  MessageSquare
} from 'lucide-react';
import { VeloxLogo } from './VeloxLogo';
import { themes } from '../utils/theme';

interface NavbarProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  activePage: string;
  setActivePage: (page: string) => void;
  onRequestAudit: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  language,
  setLanguage,
  activePage,
  setActivePage,
  onRequestAudit,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = Math.min(100, Math.max(0, (window.scrollY / totalHeight) * 100));
        setScrollProgress(progress);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const t = translations[language];
  const isAr = language === 'ar';

  const navLinks = [
    { id: 'home', label: t.nav.home },
    { id: 'services', label: t.nav.services },
    { id: 'usecases', label: t.nav.useCases },
    { id: 'blog', label: t.nav.blog },
    { id: 'about', label: t.nav.about },
    { id: 'contact', label: t.nav.contact },
  ];

  const toggleLanguage = () => {
    const nextLang = language === 'ar' ? 'en' : 'ar';
    setLanguage(nextLang);
  };

  const handleNavClick = (pageId: string) => {
    setActivePage(pageId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentThemeConfig = themes.cyan;

  return (
    <header className="sticky top-0 z-40 w-full bg-[var(--theme-bg-main)]/95 backdrop-blur-xl border-b border-[var(--theme-border)] transition-colors duration-300">
      {/* Scroll Reading Progress Bar */}
      <div 
        className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-transparent via-[#00d2ff] to-[#38bdf8] transition-all duration-150 ease-out z-50 pointer-events-none"
        style={{ 
          width: `${scrollProgress}%`,
          boxShadow: '0 0 10px rgba(0, 210, 255, 0.7)'
        }}
        aria-hidden="true"
      />

      {/* Top subtle announcement ticker */}
      <div className="bg-[var(--theme-bg-elevated)] border-b border-[var(--theme-border)] py-1.5 px-4 text-xs text-center font-medium flex items-center justify-center gap-2">
        <span 
          className="inline-block w-1.5 h-1.5 rounded-full animate-pulse"
          style={{ backgroundColor: currentThemeConfig.accentHex }}
        ></span>
        <span className="text-[var(--theme-text-title)] text-opacity-90">
          {isAr
            ? 'مساعدو ذكاء اصطناعي معتمدون لفرق العمل والمؤسسات • تسليم متكامل في 30-45 يوماً'
            : 'Enterprise AI Assistants & Autonomous Workflows • 30-45 Day Time-to-Value'}
        </span>
        <span className="hidden sm:inline-block opacity-30">|</span>
        <span 
          className="hidden sm:inline-block font-mono text-[11px]"
          style={{ color: currentThemeConfig.accentHex }}
        >
          veloxai.work
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Brand (Using User-Provided Logo) */}
          <div 
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3.5 cursor-pointer group select-none"
          >
            <div className="transition-transform duration-300 group-hover:scale-105 relative">
              <VeloxLogo 
                size="md" 
                showText={false} 
                animated={true} 
                variant="original-asset"
                theme="cyan"
              />
            </div>
            
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="text-xl sm:text-2xl font-black tracking-tight text-[var(--theme-text-title)]">
                  VELOX <span style={{ color: currentThemeConfig.accentHex }}>AI</span>
                </span>
                <span 
                  className="px-1.5 py-0.5 text-[9px] uppercase font-mono font-bold tracking-wider rounded"
                  style={{
                    backgroundColor: `${currentThemeConfig.accentHex}15`,
                    color: currentThemeConfig.accentHex,
                    border: `1px solid ${currentThemeConfig.accentHex}35`,
                  }}
                >
                  MENA
                </span>
              </div>
              <span className="text-[11px] text-[var(--theme-text-body)] tracking-wide font-normal truncate max-w-[200px] sm:max-w-none">
                {isAr ? 'وكالة أتمتة الذكاء الاصطناعي' : 'Enterprise Automation Agency'}
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const isActive = activePage === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 relative ${
                    isActive
                      ? 'shadow-sm font-bold'
                      : 'text-[var(--theme-text-body)] hover:text-[var(--theme-text-title)] hover:bg-white/[0.04]'
                  }`}
                  style={isActive ? {
                    color: currentThemeConfig.accentHex,
                    backgroundColor: `${currentThemeConfig.accentHex}15`,
                    borderColor: `${currentThemeConfig.accentHex}30`,
                    borderWidth: '1px',
                  } : {}}
                >
                  {link.label}
                  {isActive && (
                    <span 
                      className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-4 h-0.5 rounded-full"
                      style={{ backgroundColor: currentThemeConfig.accentHex }}
                    ></span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Action CTAs: Language Switcher & Free Audit */}
          <div className="hidden md:flex items-center gap-3">
            {/* Language Switcher */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-[var(--theme-text-title)] bg-white/[0.04] hover:bg-white/[0.08] border border-[var(--theme-border)] transition-colors cursor-pointer"
              title="Toggle Language / تغيير اللغة"
            >
              <Globe className="w-3.5 h-3.5" style={{ color: currentThemeConfig.accentHex }} />
              <span>{language === 'ar' ? 'English (EN)' : 'العربية (AR)'}</span>
            </button>

            {/* Free Audit Button */}
            <button
              onClick={onRequestAudit}
              className="relative group overflow-hidden px-4.5 py-2.5 rounded-xl font-bold text-xs sm:text-sm text-white shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2 cursor-pointer"
              style={{
                background: `linear-gradient(135deg, ${currentThemeConfig.accentHex} 0%, #1e3a8a 100%)`,
                boxShadow: `0 0 20px ${currentThemeConfig.accentHex}40`,
              }}
            >
              <FileSearch className="w-4 h-4 text-white" />
              <span>{t.nav.requestAudit}</span>
            </button>
          </div>

          {/* Mobile Menu Button & Quick Language Toggle */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={toggleLanguage}
              className="px-2.5 py-2 rounded-xl text-xs font-bold text-[var(--theme-text-title)] bg-white/[0.05] border border-[var(--theme-border)]"
            >
              {language === 'ar' ? 'EN' : 'عربي'}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl text-[var(--theme-text-title)] bg-white/[0.05] border border-[var(--theme-border)] focus:outline-none cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[var(--theme-bg-elevated)] border-b border-[var(--theme-border)] px-4 pt-3 pb-6 space-y-3 animate-in fade-in duration-200">
          <div className="grid grid-cols-1 gap-1">
            {navLinks.map((link) => {
              const isActive = activePage === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`w-full text-right rtl:text-right ltr:text-left py-3 px-4 rounded-xl text-base font-semibold flex items-center justify-between ${
                    isActive
                      ? 'bg-white/[0.08] font-bold'
                      : 'text-[var(--theme-text-body)] hover:bg-white/[0.04]'
                  }`}
                  style={isActive ? { color: currentThemeConfig.accentHex } : {}}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span 
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: currentThemeConfig.accentHex }}
                    ></span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="pt-2 border-t border-[var(--theme-border)] flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onRequestAudit();
              }}
              className="w-full py-3.5 px-4 rounded-xl font-bold text-sm text-white flex items-center justify-center gap-2 shadow-lg"
              style={{
                background: `linear-gradient(135deg, ${currentThemeConfig.accentHex} 0%, #1e3a8a 100%)`,
              }}
            >
              <FileSearch className="w-4 h-4 text-white" />
              <span>{t.nav.requestAudit}</span>
            </button>

            <a
              href="https://wa.me/201001668771?text=Hello%20Velox%20AI,%20I%20would%20like%20to%20inquire%20about%20enterprise%20automation%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 rounded-xl font-medium text-sm text-white bg-[#25D366]/15 hover:bg-[#25D366]/25 border border-[#25D366]/30 flex items-center justify-center gap-2 text-center"
            >
              <MessageSquare className="w-4 h-4 text-[#25D366]" />
              <span>{isAr ? 'تواصل معنا مباشرة عبر الواتساب' : 'Direct WhatsApp Chat'}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
