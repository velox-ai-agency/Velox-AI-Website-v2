import React, { useState, useEffect } from 'react';
import { 
  Workflow, 
  Cpu, 
  TrendingUp, 
  Clock, 
  ShieldCheck, 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  Layers, 
  Zap, 
  ChevronRight,
  Database,
  Lock,
  MessageSquare,
  FileSearch
} from 'lucide-react';
import { Language, translations } from '../data/translations';
import { servicesData, ServiceItem } from '../data/servicesData';
import { updateMetaTags } from '../utils/seo';

interface ServicesPageProps {
  language: Language;
  initialServiceSlug?: string;
  onRequestAudit: () => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  language,
  initialServiceSlug,
  onRequestAudit,
}) => {
  const t = translations[language].services;
  const isAr = language === 'ar';

  const [selectedSlug, setSelectedSlug] = useState<string>(
    initialServiceSlug || 'operations'
  );

  useEffect(() => {
    if (initialServiceSlug) {
      setSelectedSlug(initialServiceSlug);
    }
  }, [initialServiceSlug]);

  const activeService = servicesData.find((s) => s.slug === selectedSlug) || servicesData[0];

  useEffect(() => {
    updateMetaTags({
      title: isAr
        ? `${activeService.title.ar} | خدمات فيلوكس للذكاء الاصطناعي`
        : `${activeService.title.en} | Velox AI Services`,
      description: activeService.overview[language],
      keywords: 'AI automation Egypt, AI chatbot GCC, automation agency Middle East, Operations Automation, Custom Systems, Growth Lead Generation',
    });
  }, [activeService, language, isAr]);

  return (
    <div className="py-16 sm:py-24 bg-[var(--theme-bg-main)] min-h-screen text-[var(--theme-text-body)] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00d2ff]/10 border border-cyan-500/30 text-xs font-semibold text-cyan-200 mb-4 font-mono">
            <Zap className="w-4 h-4 text-[#00d2ff]" />
            <span>{t.badge}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-4">
            {t.title}
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Service Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {servicesData.map((service) => {
            const isCurrent = service.slug === activeService.slug;
            return (
              <button
                key={service.id}
                onClick={() => {
                  setSelectedSlug(service.slug);
                  window.location.hash = `page=services&service=${service.slug}`;
                }}
                className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer flex items-center gap-2.5 ${
                  isCurrent
                    ? 'bg-[#00d2ff] text-slate-950 font-bold shadow-[0_0_25px_rgba(0,210,255,0.4)]'
                    : 'bg-[#0b1626] text-slate-300 hover:text-white hover:bg-[#0f1f35] border border-cyan-500/15'
                }`}
              >
                <span>{service.title[language]}</span>
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                  isCurrent ? 'bg-black/20 text-slate-900 font-bold' : 'bg-cyan-500/10 text-[#00d2ff]'
                }`}>
                  {service.timeline}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Service Detailed Dossier */}
        <div className="luxury-card rounded-3xl p-6 sm:p-12 border border-cyan-500/20 shadow-2xl space-y-12">
          
          {/* Top Overview & Metrics */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-block px-3 py-1 rounded-lg bg-[#00d2ff]/10 border border-cyan-500/30 text-xs font-semibold text-cyan-200 font-mono">
                {activeService.tagline[language]}
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
                {activeService.title[language]}
              </h2>
              <p className="text-base text-slate-300 leading-relaxed">
                {activeService.overview[language]}
              </p>
            </div>

            <div className="lg:col-span-4 grid grid-cols-1 gap-3">
              <div className="p-4 rounded-2xl bg-[#0b1628] border border-cyan-500/30">
                <span className="block text-xs uppercase tracking-wider text-slate-400 mb-1 font-mono">
                  {isAr ? 'العائد الاستثماري المتوقع' : 'Projected Enterprise ROI'}
                </span>
                <span className="text-2xl font-black text-[#00d2ff] font-mono">
                  {activeService.expectedRoi}
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-[#0b1628] border border-cyan-500/15">
                <span className="block text-xs uppercase tracking-wider text-slate-400 mb-1 font-mono">
                  {isAr ? 'زمن النشر والتشغيل الكامل' : 'Guaranteed Time-to-Value'}
                </span>
                <span className="text-xl font-bold text-white font-mono">
                  {activeService.timeline}
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-[#0b1628] border border-cyan-500/15">
                <span className="block text-xs uppercase tracking-wider text-slate-400 mb-1 font-mono">
                  {isAr ? 'الساعات الموفرة شهرياً' : 'Monthly Reclaimed Capacity'}
                </span>
                <span className="text-xl font-bold text-[#00d2ff] font-mono">
                  {typeof activeService.metrics.hoursReclaimed === 'object'
                    ? activeService.metrics.hoursReclaimed[language]
                    : activeService.metrics.hoursReclaimed}
                </span>
              </div>
            </div>

          </div>

          {/* Deliverables Section */}
          <div className="pt-8 border-t border-white/10">
            <h3 className="text-lg sm:text-xl font-bold text-white mb-6 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#00d2ff]" />
              <span>{isAr ? 'المخرجات الهندسية والبرمجية المعتمدة' : 'Verified Engineering Deliverables'}</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activeService.deliverables.map((item, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-[#081220] border border-cyan-500/15 flex items-start gap-3">
                  <div className="w-6 h-6 rounded-lg bg-cyan-500/15 flex items-center justify-center text-[#00d2ff] shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <span className="text-sm text-slate-200 leading-relaxed font-medium">
                    {item[language]}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 5-Step Execution Workflow */}
          <div className="pt-8 border-t border-white/10">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
                  <Workflow className="w-5 h-5 text-[#00d2ff]" />
                  <span>{isAr ? 'خارطة طريق التنفيذ (30 إلى 45 يوماً)' : 'Standard 30-45 Day Deployment Roadmap'}</span>
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  {isAr ? 'مراحل صارمة تضمن عدم تعطيل سير العمل الحالي مع تحقيق أقصى دقة' : 'Staged methodology guaranteeing zero disruption and >99% operational precision'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {activeService.workflowSteps.map((step) => (
                <div key={step.step} className="p-4 rounded-2xl bg-[#091424] border border-cyan-500/15 flex flex-col justify-between">
                  <div>
                    <div className="w-8 h-8 rounded-full bg-cyan-500/20 border border-cyan-500/40 text-cyan-200 font-bold text-xs flex items-center justify-center mb-3 font-mono">
                      {step.step}
                    </div>
                    <h4 className="text-xs font-bold text-white mb-2 leading-tight">
                      {step.title[language]}
                    </h4>
                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      {step.desc[language]}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Supported Integrations Grid */}
          <div className="pt-8 border-t border-white/10">
            <span className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
              {isAr ? 'الأنظمة والبرمجيات المدعومة للتكامل المباشر:' : 'Certified Enterprise API Integrations:'}
            </span>
            <div className="flex flex-wrap gap-2">
              {activeService.supportedIntegrations.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1.5 rounded-xl bg-white/[0.04] border border-cyan-500/20 text-xs font-medium text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Bottom Audit CTA */}
          <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6 bg-gradient-to-r from-[#0a1728] to-[#070e1b] p-6 sm:p-8 rounded-2xl border border-cyan-500/30">
            <div>
              <h4 className="text-lg font-bold text-white mb-1">
                {isAr ? `هل ترغب في تطبيق ${activeService.title.ar} بمؤسستك؟` : `Ready to deploy ${activeService.title.en}?`}
              </h4>
              <p className="text-xs text-slate-400">
                {isAr ? 'احصل على تدقيق هندسي مجاني ودراسة جدوى مخصصة لبيئة عملك.' : 'Receive an architected engineering roadmap and projected time savings.'}
              </p>
            </div>

            <button
              onClick={onRequestAudit}
              className="px-7 py-3.5 rounded-xl font-bold text-xs sm:text-sm text-white bg-gradient-to-r from-[#00d2ff] via-[#0284c7] to-[#1e3a8a] shadow-lg hover:shadow-[0_0_25px_rgba(0,210,255,0.4)] transition-all flex items-center gap-2 cursor-pointer shrink-0"
            >
              <FileSearch className="w-4 h-4 text-white" />
              <span>{t.exploreService}</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
