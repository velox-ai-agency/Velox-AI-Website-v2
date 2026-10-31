import React from 'react';
import { 
  Workflow, 
  Cpu, 
  TrendingUp, 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  Zap
} from 'lucide-react';
import { Language, translations } from '../data/translations';
import { servicesData } from '../data/servicesData';

interface ServicesSectionProps {
  language: Language;
  onSelectService?: (serviceSlug: string) => void;
  onExploreDetailed?: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  language,
  onSelectService,
  onExploreDetailed,
}) => {
  const t = translations[language].services;
  const isAr = language === 'ar';

  const getIcon = (name: string) => {
    switch (name) {
      case 'Workflow':
        return <Workflow className="w-6 h-6" style={{ color: 'var(--theme-accent)' }} />;
      case 'Cpu':
        return <Cpu className="w-6 h-6" style={{ color: 'var(--theme-accent)' }} />;
      case 'TrendingUp':
        return <TrendingUp className="w-6 h-6" style={{ color: 'var(--theme-accent)' }} />;
      default:
        return <Zap className="w-6 h-6" style={{ color: 'var(--theme-accent)' }} />;
    }
  };

  return (
    <section id="services-section" className="py-24 relative bg-[var(--theme-bg-main)] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.04] border border-[var(--theme-border)] text-xs font-semibold mb-4">
              <Zap className="w-3.5 h-3.5" style={{ color: 'var(--theme-accent)' }} />
              <span className="text-[var(--theme-text-title)]">{t.badge}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[var(--theme-text-title)] tracking-tight mb-4">
              {t.title}
            </h2>
            <p className="text-sm sm:text-base text-[var(--theme-text-body)] leading-relaxed">
              {t.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <span 
              className="hidden sm:inline-block text-xs font-mono px-3 py-1.5 rounded-lg border border-[var(--theme-border)]"
              style={{
                color: 'var(--theme-accent)',
                backgroundColor: 'rgba(255, 255, 255, 0.03)',
              }}
            >
              {t.deliveryTime}
            </span>
            {onExploreDetailed && (
              <button
                onClick={onExploreDetailed}
                className="px-5 py-2.5 rounded-xl font-medium text-xs sm:text-sm text-[var(--theme-text-title)] bg-white/5 hover:bg-white/10 border border-[var(--theme-border)] transition-colors flex items-center gap-2 cursor-pointer"
              >
                <span>{t.viewAll}</span>
                {isAr ? (
                  <ArrowLeft className="w-4 h-4" style={{ color: 'var(--theme-accent)' }} />
                ) : (
                  <ArrowRight className="w-4 h-4" style={{ color: 'var(--theme-accent)' }} />
                )}
              </button>
            )}
          </div>
        </div>

        {/* 3 Major Service Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {servicesData.map((service) => (
            <div
              key={service.id}
              className="group relative rounded-3xl bg-[var(--theme-bg-card)] border border-[var(--theme-border)] p-8 card-lift flex flex-col justify-between backdrop-blur-md overflow-hidden"
            >
              {/* Subtle top edge glow beam on hover */}
              <div 
                className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[var(--theme-accent)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" 
              />

              <div>
                
                {/* Icon & Timeline Badge */}
                <div className="flex items-center justify-between mb-6">
                  <div 
                    className="w-14 h-14 rounded-2xl border border-[var(--theme-border)] group-hover:border-[var(--theme-accent)] flex items-center justify-center group-hover:scale-105 group-hover:rotate-1 transition-all duration-300 shadow-sm"
                    style={{ backgroundColor: 'rgba(255, 255, 255, 0.04)' }}
                  >
                    {getIcon(service.iconName)}
                  </div>
                  <span 
                    className="text-[11px] font-mono px-2.5 py-1 rounded-full border border-[var(--theme-border)] group-hover:border-[var(--theme-accent)] transition-colors"
                    style={{
                      color: 'var(--theme-accent)',
                      backgroundColor: 'rgba(255, 255, 255, 0.03)',
                    }}
                  >
                    {service.timeline}
                  </span>
                </div>

                {/* Title & Tagline */}
                <h3 className="text-xl sm:text-2xl font-bold text-[var(--theme-text-title)] mb-2 transition-colors">
                  {service.title[language]}
                </h3>
                
                <p 
                  className="text-xs font-semibold mb-4"
                  style={{ color: 'var(--theme-accent)' }}
                >
                  {service.tagline[language]}
                </p>

                <p className="text-xs text-[var(--theme-text-body)] leading-relaxed mb-6">
                  {service.overview[language]}
                </p>

                {/* Deliverables List */}
                <div className="space-y-2.5 pt-4 border-t border-[var(--theme-border)] mb-6">
                  <span className="block text-[11px] font-bold opacity-75 uppercase tracking-wider mb-2 font-mono text-[var(--theme-text-body)]">
                    {isAr ? 'المخرجات الهندسية الرئيسية:' : 'Core Engineering Deliverables:'}
                  </span>
                  {service.deliverables.slice(0, 3).map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-[var(--theme-text-title)] opacity-90">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: 'var(--theme-accent)' }} />
                      <span className="line-clamp-2">{item[language]}</span>
                    </div>
                  ))}
                </div>

              </div>

              {/* Bottom Specs & CTA */}
              <div>
                <div className="grid grid-cols-2 gap-2 p-3 rounded-xl bg-white/[0.02] border border-[var(--theme-border)] text-[11px] mb-6">
                  <div>
                    <span className="block text-[var(--theme-text-body)] opacity-70">{isAr ? 'العائد المتوقع:' : 'Target ROI:'}</span>
                    <span className="font-extrabold" style={{ color: 'var(--theme-accent)' }}>{service.expectedRoi}</span>
                  </div>
                  <div>
                    <span className="block text-[var(--theme-text-body)] opacity-70">{isAr ? 'التوفير الشهري:' : 'Reclaimed:'}</span>
                    <span className="font-bold text-[var(--theme-text-title)]">
                      {typeof service.metrics.hoursReclaimed === 'object' 
                        ? service.metrics.hoursReclaimed[language] 
                        : service.metrics.hoursReclaimed}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => onSelectService?.(service.slug)}
                  className="w-full py-3 px-4 rounded-xl font-semibold text-xs sm:text-sm text-[var(--theme-text-title)] bg-white/5 hover:bg-white/10 border border-[var(--theme-border)] transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>{t.exploreService}</span>
                  {isAr ? (
                    <ArrowLeft className="w-4 h-4" style={{ color: 'var(--theme-accent)' }} />
                  ) : (
                    <ArrowRight className="w-4 h-4" style={{ color: 'var(--theme-accent)' }} />
                  )}
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
