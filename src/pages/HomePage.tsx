import React, { useEffect } from 'react';
import { HeroSlider } from '../components/HeroSlider';
import { TrustedBySection } from '../components/TrustedBySection';
import { ProofPointsSection } from '../components/ProofPointsSection';
import { ServicesSection } from '../components/ServicesSection';
import { SuccessStoriesSection } from '../components/SuccessStoriesSection';
import { AiAuditSection } from '../components/AiAuditSection';
import { FaqSection } from '../components/FaqSection';
import { Language, translations } from '../data/translations';
import { useCasesData } from '../data/useCasesData';
import { 
  Layers, 
  ArrowRight, 
  ArrowLeft, 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  TrendingUp, 
  ShieldCheck, 
  FileSearch,
  Bot
} from 'lucide-react';
import { updateMetaTags } from '../utils/seo';

interface HomePageProps {
  language: Language;
  onNavigate: (pageId: string) => void;
  onRequestAudit: (prefillData?: any) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  language,
  onNavigate,
  onRequestAudit,
}) => {
  const t = translations[language];
  const isAr = language === 'ar';

  useEffect(() => {
    updateMetaTags({
      title: isAr
        ? 'فيلوكس للذكاء الاصطناعي | وكالة أتمتة الذكاء الاصطناعي لمصر والخليج'
        : 'Velox AI | AI Automation Agency for Egypt & the GCC',
      description: 'Velox AI deploys intelligent AI assistants and operations automation for enterprise teams in Egypt, Saudi Arabia, and UAE. 500+ automations delivered.',
      keywords: 'AI automation Egypt, AI chatbot GCC, automation agency Middle East, وكالة أتمتة الذكاء الاصطناعي, شات بوت الخليج, أتمتة العمليات',
    });
  }, [language, isAr]);

  return (
    <div className="space-y-0">
      
      {/* 1. Hero Slider */}
      <HeroSlider
        language={language}
        onRequestAudit={() => onRequestAudit()}
        onExploreUseCases={() => onNavigate('usecases')}
      />

      {/* 2. Trusted By Industry Sectors (Manufacturing, E-commerce, Finance) */}
      <TrustedBySection
        language={language}
        onRequestAudit={() => onRequestAudit()}
        onExploreUseCases={() => onNavigate('usecases')}
      />

      {/* 3. Proof Points Stats */}
      <ProofPointsSection language={language} />

      {/* 3. Core Services Preview */}
      <ServicesSection
        language={language}
        onSelectService={(serviceSlug) => {
          onNavigate('services');
          window.location.hash = `page=services&service=${serviceSlug}`;
        }}
        onExploreDetailed={() => onNavigate('services')}
      />

      {/* 4. Client Success Stories & Verifiable Business Metrics Carousel */}
      <SuccessStoriesSection
        language={language}
        onRequestAudit={(prefill) => {
          onNavigate('contact');
          onRequestAudit(prefill);
        }}
        onExploreUseCases={() => onNavigate('usecases')}
      />

      {/* 5. Live AI Automation Diagnostic Tool */}
      <AiAuditSection
        language={language}
        onBookConsultation={(auditData) => {
          onNavigate('contact');
          onRequestAudit(auditData);
        }}
      />

      {/* 5. Featured Use Cases Showcase */}
      <section className="py-24 bg-[var(--theme-bg-main)] border-t border-cyan-500/10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#00d2ff]/10 border border-cyan-500/30 text-xs font-semibold text-cyan-200 mb-4 font-mono">
                <Layers className="w-3.5 h-3.5 text-[#00d2ff]" />
                <span>{t.useCases.badge}</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
                {t.useCases.title}
              </h2>
              <p className="text-sm sm:text-base text-slate-400">
                {t.useCases.subtitle}
              </p>
            </div>

            <button
              onClick={() => onNavigate('usecases')}
              className="px-6 py-3 rounded-xl font-bold text-xs sm:text-sm text-white bg-gradient-to-r from-[#00d2ff] via-[#0284c7] to-[#1e3a8a] shadow-[0_0_25px_rgba(0,210,255,0.35)] transition-all flex items-center gap-2 cursor-pointer self-start md:self-auto shrink-0"
            >
              <span>{isAr ? 'عرض كافة حالات الاستخدام الـ 10' : 'View All 10 Deployed Systems'}</span>
              {isAr ? <ArrowLeft className="w-4 h-4 text-white" /> : <ArrowRight className="w-4 h-4 text-white" />}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {useCasesData.slice(0, 4).map((item) => (
              <div
                key={item.id}
                onClick={() => {
                  onNavigate('usecases');
                  window.location.hash = `page=usecases&case=${item.slug}`;
                }}
                className="group rounded-2xl bg-gradient-to-b from-[#0b1626] to-[#070d18] border border-cyan-500/20 hover:border-cyan-400/60 p-6 cursor-pointer transition-all duration-300 hover:shadow-[0_0_25px_rgba(0,210,255,0.2)] hover:-translate-y-1 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3 text-[11px] font-mono">
                    <span className="text-[#00d2ff] px-2 py-0.5 rounded bg-[#00d2ff]/10">
                      {item.vehicleSpecs.modelClass}
                    </span>
                    <span className="text-slate-400">
                      {isAr ? item.industryAr : item.industry}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-white mb-2 group-hover:text-cyan-200 transition-colors line-clamp-2">
                    {item.title[language]}
                  </h3>

                  <p className="text-xs text-slate-300 leading-relaxed line-clamp-2 mb-4">
                    {item.tagline[language]}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/5 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">{isAr ? 'العائد المتوقع:' : 'Est. ROI:'}</span>
                    <span className="font-extrabold text-[#00d2ff] font-mono">{item.metrics.roiMultiple}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">{isAr ? 'ساعات التوفير:' : 'Reclaimed:'}</span>
                    <span className="font-bold text-[#00d2ff] font-mono">{item.metrics.hoursSavedMonthly}</span>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. Frequently Asked Questions (Implementation, Timelines, Security & ROI) */}
      <FaqSection
        language={language}
        onRequestAudit={() => onRequestAudit()}
      />

      {/* 7. High-Impact CTA Banner */}
      <section className="py-20 bg-gradient-to-r from-[#060e1b] via-[#091b35] to-[#060e1b] border-t border-cyan-500/25 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00d2ff]/10 border border-cyan-500/30 text-xs font-semibold text-cyan-200 font-mono">
            <Sparkles className="w-3.5 h-3.5 text-[#00d2ff]" />
            <span>{isAr ? 'عائد استثماري مضمون في 30-45 يوماً' : 'Guaranteed 30-45 Day Time-to-Value'}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
            {isAr
              ? 'هل فريقك مستعد لنقل العمليات اليدوية إلى مسار الذكاء الاصطناعي الذاتي؟'
              : 'Ready to Transform Manual Bottlenecks into Autonomous Pipelines?'}
          </h2>

          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            {isAr
              ? 'ابدأ اليوم بطلب تدقيق أتمتة مجاني وشامل لمؤسستك. مهندسونا في القاهرة والرياض ودبي جاهزون لتحليل عملياتك.'
              : 'Take the first step with a comprehensive automation audit. Our solutions architects in Cairo, Riyadh, and Dubai are ready to evaluate your workflows.'}
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => onRequestAudit()}
              className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-sm sm:text-base text-white bg-gradient-to-r from-[#00d2ff] via-[#0284c7] to-[#1e3a8a] shadow-[0_0_35px_rgba(0,210,255,0.45)] hover:shadow-[0_0_50px_rgba(0,210,255,0.7)] transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <FileSearch className="w-5 h-5 text-white" />
              <span>{t.hero.primaryCta}</span>
            </button>

            <a
              href="https://wa.me/201001668771?text=Hello%20Velox%20AI,%20I%20would%20like%20to%20request%20an%20automation%20audit."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-4 rounded-xl font-semibold text-sm sm:text-base text-white bg-[#25D366]/15 hover:bg-[#25D366]/25 border border-[#25D366]/30 transition-colors flex items-center justify-center gap-2"
            >
              <span>{isAr ? 'واتساب مباشر للمشاريع: +201001668771' : 'Live WhatsApp Desk: +20 100 166 8771'}</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
};
