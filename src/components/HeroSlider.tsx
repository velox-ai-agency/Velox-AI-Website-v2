import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  ArrowLeft, 
  ChevronRight, 
  ChevronLeft, 
  Clock, 
  TrendingUp, 
  FileSearch,
  Layers,
  Sparkles
} from 'lucide-react';
import { Language, translations } from '../data/translations';
import { VeloxLogo } from './VeloxLogo';

interface HeroSliderProps {
  language: Language;
  onRequestAudit: () => void;
  onExploreUseCases: () => void;
}

export const HeroSlider: React.FC<HeroSliderProps> = ({
  language,
  onRequestAudit,
  onExploreUseCases,
}) => {
  const t = translations[language].hero;
  const isAr = language === 'ar';

  const [activeSlide, setActiveSlide] = useState(0);

  const slides = t.sliderItems;

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-8 pb-20 overflow-hidden bg-[var(--theme-bg-main)] transition-colors duration-300">
      {/* Subtle luxury ambient lighting */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[800px] h-[450px] bg-[var(--theme-accent)] opacity-10 rounded-full blur-[160px] pointer-events-none"></div>
      <div className="absolute top-1/3 -left-40 w-[450px] h-[450px] bg-[var(--theme-accent)] opacity-5 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-10 -right-40 w-[450px] h-[450px] bg-[var(--theme-accent)] opacity-5 rounded-full blur-[140px] pointer-events-none"></div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        
        {/* Top Tagline Badge with Brand Mark */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[var(--theme-bg-elevated)]/90 border border-[var(--theme-border)] shadow-lg backdrop-blur-md">
            <VeloxLogo size="xs" showText={false} animated={false} />
            <span className="text-xs sm:text-sm font-semibold tracking-wide text-[var(--theme-text-title)]">
              {t.badge}
            </span>
            <span className="opacity-30">|</span>
            <span className="text-[11px] opacity-75 font-mono hidden sm:inline-block">
              {isAr ? 'مصر ودول مجلس التعاون' : 'Egypt & GCC'}
            </span>
          </div>
        </div>

        {/* Main Headline */}
        <div className="text-center max-w-4xl mx-auto mb-8">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[var(--theme-text-title)] leading-[1.15] sm:leading-[1.12]">
            <span>{t.titleLine1}</span>{' '}
            <span className="theme-gradient-text block sm:inline mt-1 sm:mt-0 font-black">
              {t.titleHighlight}
            </span>{' '}
            <span className="block mt-1 sm:mt-0">{t.titleLine2}</span>
          </h1>
          
          <p className="mt-6 text-base sm:text-xl text-[var(--theme-text-body)] max-w-3xl mx-auto leading-relaxed font-normal">
            {t.subtitle}
          </p>
        </div>

        {/* Action CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <button
            onClick={onRequestAudit}
            className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-sm sm:text-base text-white shadow-xl transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 flex items-center justify-center gap-2.5 cursor-pointer group"
            style={{
              background: `linear-gradient(135deg, var(--theme-accent) 0%, #1e3a8a 100%)`,
              boxShadow: `0 0 25px var(--theme-glow)`,
            }}
          >
            <FileSearch className="w-5 h-5 text-white" />
            <span>{t.primaryCta}</span>
            {isAr ? (
              <ArrowLeft className="w-4 h-4 text-white group-hover:-translate-x-1 transition-transform" />
            ) : (
              <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
            )}
          </button>

          <button
            onClick={onExploreUseCases}
            className="w-full sm:w-auto px-7 py-4 rounded-xl font-semibold text-sm sm:text-base text-[var(--theme-text-title)] bg-[var(--theme-bg-elevated)]/80 hover:bg-[var(--theme-bg-elevated)] border border-[var(--theme-border)] shadow-lg backdrop-blur-md transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
          >
            <Layers className="w-4 h-4" style={{ color: 'var(--theme-accent)' }} />
            <span>{t.secondaryCta}</span>
          </button>
        </div>

        {/* Hero Slider Card: Marquee Deployed Automations */}
        <div className="max-w-4xl mx-auto relative">
          
          {/* Outer Border Glow Frame */}
          <div 
            className="relative rounded-3xl p-1 shadow-2xl"
            style={{
              background: `linear-gradient(180deg, var(--theme-border) 0%, transparent 100%)`,
            }}
          >
            <div className="rounded-[22px] bg-[var(--theme-bg-elevated)]/95 backdrop-blur-2xl p-6 sm:p-8 border border-[var(--theme-border)] relative overflow-hidden">
              
              {/* Top Bar of Slider */}
              <div className="flex items-center justify-between pb-4 border-b border-[var(--theme-border)] mb-6">
                <div className="flex items-center gap-2.5">
                  <span 
                    className="w-2.5 h-2.5 rounded-full animate-pulse"
                    style={{ backgroundColor: 'var(--theme-accent)' }}
                  ></span>
                  <span 
                    className="text-xs uppercase font-mono tracking-wider font-semibold"
                    style={{ color: 'var(--theme-accent)' }}
                  >
                    {isAr ? 'منظومة حية في بيئة الإنتاج' : 'Active Enterprise Deployment'}
                  </span>
                </div>

                {/* Slider Controls */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={prevSlide}
                    className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-[var(--theme-text-body)] hover:text-[var(--theme-text-title)] border border-white/10 transition-colors cursor-pointer"
                    aria-label="Previous slide"
                  >
                    {isAr ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
                  </button>
                  <span className="text-xs font-mono opacity-70 px-1 text-[var(--theme-text-body)]">
                    {activeSlide + 1} / {slides.length}
                  </span>
                  <button
                    onClick={nextSlide}
                    className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-[var(--theme-text-body)] hover:text-[var(--theme-text-title)] border border-white/10 transition-colors cursor-pointer"
                    aria-label="Next slide"
                  >
                    {isAr ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Slide Content — min-height reserves space so the card does not
                  resize between slides (CLS). */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center min-h-[230px] sm:min-h-[210px] md:min-h-[170px]">
                
                <div className="md:col-span-8 space-y-3">
                  <div 
                    className="inline-block px-2.5 py-1 rounded-md text-xs font-semibold font-mono"
                    style={{
                      backgroundColor: 'rgba(255, 255, 255, 0.05)',
                      color: 'var(--theme-accent)',
                      border: '1px solid var(--theme-border)',
                    }}
                  >
                    {slides[activeSlide].category}
                  </div>
                  
                  <h3 className="text-xl sm:text-2xl font-bold text-[var(--theme-text-title)] tracking-tight">
                    {slides[activeSlide].title}
                  </h3>
                  
                  <p className="text-sm text-[var(--theme-text-body)] leading-relaxed">
                    {slides[activeSlide].description}
                  </p>
                </div>

                <div className="md:col-span-4 flex flex-col justify-center items-start md:items-end">
                  <div className="p-4 rounded-2xl bg-[var(--theme-bg-main)]/60 border border-[var(--theme-border)] shadow-lg w-full text-left md:text-right">
                    <span className="block text-[11px] uppercase tracking-wider text-[var(--theme-text-body)] opacity-70 mb-1">
                      {isAr ? 'الأثر التشغيلي المحقق' : 'Verified Operational Impact'}
                    </span>
                    <span 
                      className="block text-lg sm:text-xl font-extrabold"
                      style={{ color: 'var(--theme-accent)' }}
                    >
                      {slides[activeSlide].metric}
                    </span>
                  </div>
                </div>

              </div>

              {/* Slider Dots */}
              <div className="flex items-center justify-center gap-1.5 mt-6 pt-4 border-t border-[var(--theme-border)]">
                {slides.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveSlide(i)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === activeSlide ? 'w-8' : 'w-2 bg-white/20 hover:bg-white/40'
                    }`}
                    style={i === activeSlide ? { backgroundColor: 'var(--theme-accent)' } : {}}
                    aria-label={`Show hero highlight ${i + 1} of ${slides.length}`}
                    aria-current={i === activeSlide ? 'true' : undefined}
                  />
                ))}
              </div>

            </div>
          </div>

          {/* Floating Metric Badges */}
          <div className="hidden lg:flex absolute -bottom-6 -left-6 px-4 py-2.5 rounded-2xl bg-[var(--theme-bg-elevated)]/95 border border-[var(--theme-border)] shadow-xl backdrop-blur-md items-center gap-3">
            <div 
              className="w-8 h-8 rounded-xl flex items-center justify-center"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                color: 'var(--theme-accent)',
              }}
            >
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-[var(--theme-text-title)]">{t.floatingStat1Val}</div>
              <div className="text-[10px] text-[var(--theme-text-body)] opacity-70">{t.floatingStat1Label}</div>
            </div>
          </div>

          <div className="hidden lg:flex absolute -top-6 -right-6 px-4 py-2.5 rounded-2xl bg-[var(--theme-bg-elevated)]/95 border border-[var(--theme-border)] shadow-xl backdrop-blur-md items-center gap-3">
            <div 
              className="w-8 h-8 rounded-xl flex items-center justify-center"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                color: 'var(--theme-accent)',
              }}
            >
              <TrendingUp className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold" style={{ color: 'var(--theme-accent)' }}>{t.floatingStat2Val}</div>
              <div className="text-[10px] text-[var(--theme-text-body)] opacity-70">{t.floatingStat2Label}</div>
            </div>
          </div>

        </div>

        {/* Regional Trust Bar */}
        <div className="mt-16 text-center">
          <p className="text-xs uppercase tracking-widest text-[var(--theme-text-body)] opacity-60 mb-4 font-mono">
            {t.trustedBy}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-12 opacity-70">
            <span className="text-sm font-semibold tracking-wider text-[var(--theme-text-title)]">CAIRO HQ</span>
            <span className="opacity-30">•</span>
            <span className="text-sm font-semibold tracking-wider text-[var(--theme-text-title)]">RIYADH HUB</span>
            <span className="opacity-30">•</span>
            <span className="text-sm font-semibold tracking-wider text-[var(--theme-text-title)]">DUBAI DIFC</span>
            <span className="opacity-30">•</span>
            <span className="text-sm font-semibold tracking-wider text-[var(--theme-text-title)]">DOHA &amp; KUWAIT</span>
          </div>
        </div>

      </div>
    </section>
  );
};
