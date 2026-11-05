import React from 'react';
import { MapPin, ShieldCheck, MessageCircle, ArrowUp, Instagram, Linkedin, Youtube } from 'lucide-react';
import { Language, translations } from '../data/translations';
import { VeloxLogo, LogoVariantType } from './VeloxLogo';
import { ThemeMode, themes } from '../utils/theme';
import { companyData } from '../data/companyData';

interface FooterProps {
  language: Language;
  onNavigate: (pageId: string) => void;
  onRequestAudit: () => void;
  theme?: ThemeMode;
  logoVariant?: LogoVariantType;
}

export const Footer: React.FC<FooterProps> = ({
  language,
  onNavigate,
  onRequestAudit,
  theme = 'cyan',
  logoVariant = 'original-asset',
}) => {
  const t = translations[language].footer;
  const nav = translations[language].nav;
  const isAr = language === 'ar';
  const currentTheme = themes[theme] || themes.cyan;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[var(--theme-bg-main)] border-t border-[var(--theme-border)] text-[var(--theme-text-body)] text-xs relative overflow-hidden transition-colors duration-300">
      
      {/* Decorative top accent glow line */}
      <div 
        className="h-[2px] w-full"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${currentTheme.accentHex} 50%, transparent 100%)`,
        }}
      ></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Brand Info & Mission */}
          <div className="lg:col-span-2 space-y-4">
            <div 
              onClick={() => onNavigate('home')}
              className="flex items-center gap-3 cursor-pointer group w-fit"
            >
              <VeloxLogo 
                size="md" 
                showText={false} 
                animated={true}
                variant={logoVariant}
                theme={theme}
              />
              <span className="text-xl font-bold tracking-tight text-[var(--theme-text-title)]">
                VELOX <span style={{ color: currentTheme.accentHex }}>AI</span>
              </span>
            </div>

            <p className="text-xs text-[var(--theme-text-body)] opacity-80 leading-relaxed max-w-sm">
              {t.description}
            </p>

            <div className="p-3 rounded-xl bg-white/[0.02] border border-[var(--theme-border)] space-y-1.5 text-[11px]">
              <button 
                onClick={() => onNavigate('privacy')}
                className="flex items-center gap-2 text-left rtl:text-right hover:text-[var(--theme-text-title)] transition-colors cursor-pointer w-full"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
                <span>{isAr ? 'متوافق مع لوائح حماية البيانات وسيادة المعلومات والأمن السيبراني' : 'Enterprise Data Sovereignty & Cybersecurity Compliance'}</span>
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-[var(--theme-text-title)] uppercase tracking-wider">
              {t.quickLinks}
            </h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="hover:text-[var(--theme-text-title)] transition-colors cursor-pointer"
                >
                  {nav.home}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('services')}
                  className="hover:text-[var(--theme-text-title)] transition-colors cursor-pointer"
                >
                  {nav.services}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('usecases')}
                  className="hover:text-[var(--theme-text-title)] transition-colors cursor-pointer"
                >
                  {nav.useCases}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('blog')}
                  className="hover:text-[var(--theme-text-title)] transition-colors cursor-pointer"
                >
                  {nav.blog}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="hover:text-[var(--theme-text-title)] transition-colors cursor-pointer"
                >
                  {nav.about}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contact')}
                  className="hover:text-[var(--theme-text-title)] transition-colors cursor-pointer"
                >
                  {nav.contact}
                </button>
              </li>
              <li className="pt-1 border-t border-[var(--theme-border)]/50">
                <button
                  onClick={() => onNavigate('privacy')}
                  className="hover:text-[var(--theme-text-title)] text-[#00d2ff] opacity-90 hover:opacity-100 transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <span>{t.privacy}</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('terms')}
                  className="hover:text-[var(--theme-text-title)] text-[#00d2ff] opacity-90 hover:opacity-100 transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <span>{t.terms}</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Core Industries */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-[var(--theme-text-title)] uppercase tracking-wider">
              {isAr ? 'القطاعات الرئيسية' : 'Industries'}
            </h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => {
                    onNavigate('usecases');
                    window.location.hash = 'page=usecases&case=healthcare-triage';
                  }}
                  className="hover:text-[var(--theme-text-title)] transition-colors"
                >
                  {isAr ? 'الرعاية الصحية والمستشفيات' : 'Healthcare Systems'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onNavigate('usecases');
                    window.location.hash = 'page=usecases&case=logistics-crossborder';
                  }}
                  className="hover:text-[var(--theme-text-title)] transition-colors"
                >
                  {isAr ? 'اللوجستيات والشحن الإقليمي' : 'Cross-Border Logistics'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onNavigate('usecases');
                    window.location.hash = 'page=usecases&case=finance-einvoice';
                  }}
                  className="hover:text-[var(--theme-text-title)] transition-colors"
                >
                  {isAr ? 'الخدمات المالية وZATCA' : 'Financial & E-Invoicing'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onNavigate('usecases');
                    window.location.hash = 'page=usecases&case=realestate-hnw-concierge';
                  }}
                  className="hover:text-[var(--theme-text-title)] transition-colors"
                >
                  {isAr ? 'العقارات الفاخرة والوساطة' : 'Luxury Real Estate'}
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Direct CTA */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-[var(--theme-text-title)] uppercase tracking-wider">
              {isAr ? 'التواصل المباشر' : 'Direct Access'}
            </h4>
            <div className="space-y-2 opacity-80">
              <div>veloxai.work@gmail.com</div>
              <div>+20 100 166 8771 (WhatsApp & Calls)</div>
            </div>

            <div className="pt-2">
              <a
                href="https://wa.me/201001668771"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-[#25D366]/15 hover:bg-[#25D366]/25 border border-[#25D366]/30 text-[#25D366] font-semibold text-[11px] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp (+201001668771)</span>
              </a>
            </div>

            {/* Official Social Links */}
            <div className="pt-2">
              <span className="block text-[10px] font-mono uppercase tracking-wider text-[var(--theme-text-body)] opacity-70 mb-2">
                {isAr ? 'قنواتنا الرسمية:' : 'Official Channels:'}
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={companyData.socialLinks.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/15 border border-[var(--theme-border)] hover:border-white/40 flex items-center justify-center text-[var(--theme-text-title)] transition-all hover:scale-105"
                  title="Follow Velox AI on X (@VeloxAi92328)"
                  aria-label="X (formerly Twitter)"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </a>

                <a
                  href={companyData.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-white/5 hover:bg-[#0A66C2]/20 border border-[var(--theme-border)] hover:border-[#0A66C2] flex items-center justify-center text-[var(--theme-text-title)] hover:text-[#0A66C2] transition-all hover:scale-105"
                  title="Connect on LinkedIn (velox-ai-aa)"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>

                <a
                  href={companyData.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-white/5 hover:bg-[#E4405F]/20 border border-[var(--theme-border)] hover:border-[#E4405F] flex items-center justify-center text-[var(--theme-text-title)] hover:text-[#E4405F] transition-all hover:scale-105"
                  title="Follow on Instagram (@veloxai2000)"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>

                <a
                  href={companyData.socialLinks.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-white/5 hover:bg-[#FF0000]/20 border border-[var(--theme-border)] hover:border-[#FF0000] flex items-center justify-center text-[var(--theme-text-title)] hover:text-[#FF0000] transition-all hover:scale-105"
                  title="Subscribe on YouTube"
                  aria-label="YouTube"
                >
                  <Youtube className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-[var(--theme-border)] flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] opacity-60">
          <div>{t.allRightsReserved}</div>

          <div className="flex items-center gap-6">
            <button
              onClick={() => onNavigate('privacy')}
              className="hover:text-[var(--theme-text-title)] transition-colors cursor-pointer"
            >
              {t.privacy}
            </button>
            <span>•</span>
            <button
              onClick={() => onNavigate('terms')}
              className="hover:text-[var(--theme-text-title)] transition-colors cursor-pointer"
            >
              {t.terms}
            </button>
            <span>•</span>
            <button
              onClick={scrollToTop}
              className="transition-colors flex items-center gap-1 hover:opacity-100"
              style={{ color: currentTheme.accentHex }}
            >
              <span>{isAr ? 'للأعلى' : 'Top'}</span>
              <ArrowUp className="w-3 h-3" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
