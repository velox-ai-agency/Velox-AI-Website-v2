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
              className="group relative rounded-2xl bg-[var(--theme-bg-card)] border border-[var(--theme-border)] p-6 sm:p-8 card-lift backdrop-blur-md overflow-hidden cursor-default"
            >
              {/* Subtle top edge glow beam on hover */}
              <div 
                className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[var(--theme-accent)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" 
              />

              <div 
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-1 transition-transform duration-300 border border-[var(--theme-border)] group-hover:border-[var(--theme-accent)] shadow-sm"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.04)',
                }}
              >
                {icons[idx]}
              </div>

              <div 
                className="text-3xl sm:text-4xl font-black tracking-tight text-[var(--theme-text-title)] group-hover:text-[var(--theme-accent)] mb-2 font-mono transition-colors duration-300"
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
                className="absolute top-0 right-0 w-24 h-24 rounded-tr-2xl pointer-events-none opacity-20 group-hover:opacity-40 transition-opacity duration-300"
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
