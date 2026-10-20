import React from 'react';
import { Award, HeartHandshake, Hourglass, Zap } from 'lucide-react';
import { Language, translations } from '../data/translations';

interface ProofPointsSectionProps {
  language: Language;
}

export const ProofPointsSection: React.FC<ProofPointsSectionProps> = ({ language }) => {
  const t = translations[language].proofPoints;

  const icons = [
    <Zap key="1" className="w-6 h-6" style={{ color: 'var(--theme-accent)' }} />,
    <HeartHandshake key="2" className="w-6 h-6" style={{ color: 'var(--theme-accent)' }} />,
    <Hourglass key="3" className="w-6 h-6" style={{ color: 'var(--theme-accent)' }} />,
    <Award key="4" className="w-6 h-6" style={{ color: 'var(--theme-accent)' }} />,
  ];

  return (
    <section className="py-20 relative bg-[var(--theme-bg-main)] border-y border-[var(--theme-border)] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[var(--theme-text-title)] tracking-tight mb-3">
            {t.title}
          </h2>
          <p className="text-sm sm:text-base text-[var(--theme-text-body)]">
            {t.subtitle}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.stats.map((stat, idx) => (
            <div
              key={idx}
              className="group relative rounded-2xl bg-[var(--theme-bg-card)] border border-[var(--theme-border)] p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1 backdrop-blur-md"
              style={{
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)',
              }}
            >
              <div 
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-all border border-[var(--theme-border)]"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.04)',
                }}
              >
                {icons[idx]}
              </div>

              <div 
                className="text-3xl sm:text-4xl font-black tracking-tight text-[var(--theme-text-title)] mb-2 font-mono transition-colors"
              >
                {stat.val}
              </div>

              <div className="text-sm font-bold text-[var(--theme-text-title)] opacity-90 mb-2">
                {stat.label}
              </div>

              <p className="text-xs text-[var(--theme-text-body)] opacity-80 leading-relaxed">
                {stat.desc}
              </p>

              <div 
                className="absolute top-0 right-0 w-24 h-24 rounded-tr-2xl pointer-events-none opacity-20"
                style={{
                  background: `radial-gradient(circle at top right, var(--theme-accent) 0%, transparent 70%)`,
                }}
              ></div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
