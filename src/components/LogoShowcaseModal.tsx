import React from 'react';
import { X, Check, Sparkles, ExternalLink, ShieldCheck } from 'lucide-react';
import { LogoVariantType, logoVariationsData } from './VeloxLogo';
import { Language } from '../data/translations';

interface LogoShowcaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeVariant: LogoVariantType;
  onSelectVariant: (variant: LogoVariantType) => void;
  language: Language;
}

export const LogoShowcaseModal: React.FC<LogoShowcaseModalProps> = ({
  isOpen,
  onClose,
  activeVariant,
  onSelectVariant,
  language,
}) => {
  if (!isOpen) return null;

  const isAr = language === 'ar';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[var(--theme-bg-elevated)] border border-[var(--theme-border)] shadow-2xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-6 border-b border-[var(--theme-border)] mb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2 h-2 rounded-full bg-[#00d2ff] animate-ping"></span>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#00d2ff]">
                {isAr ? 'استوديو تصميم الهوية البصرية لـ Velox AI' : 'Velox AI Brand Identity Studio'}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-[var(--theme-text-title)] tracking-tight">
              {isAr ? 'شعارات فاخرة بدقة متناهية (ذهب وسيان ميتاليك)' : 'Luxury Logo Icons: Gold & Cyan Metallic Accents'}
            </h2>
            <p className="text-xs sm:text-sm text-[var(--theme-text-body)] mt-1">
              {isAr
                ? 'تم توليد 4 تنويعات بصرية تجريدية تجمع بين السرعة الفائقة والذكاء الاصطناعي لبيئة العرض الداكنة.'
                : '4 modern, abstract variations conveying speed & intelligence with gold and cyan metallic accents.'}
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-[var(--theme-text-body)] hover:text-[var(--theme-text-title)] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 4 Variations Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
          {logoVariationsData.slice(0, 4).map((variant, idx) => {
            const isSelected = activeVariant === variant.id;
            return (
              <div
                key={variant.id}
                onClick={() => onSelectVariant(variant.id)}
                className={`group relative rounded-2xl p-5 border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'bg-white/[0.08] border-[#00d2ff] shadow-[0_0_30px_rgba(0,210,255,0.3)] ring-1 ring-[#00d2ff]'
                    : 'bg-white/[0.02] border-[var(--theme-border)] hover:border-white/30 hover:bg-white/[0.05]'
                }`}
              >
                <div>
                  {/* Badge & Check */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-white/5 text-slate-300 border border-white/10">
                      Variation 0{idx + 1}
                    </span>
                    {isSelected && (
                      <span className="flex items-center gap-1 text-[11px] font-bold text-[#00d2ff] bg-[#00d2ff]/10 px-2 py-0.5 rounded-full border border-[#00d2ff]/30">
                        <Check className="w-3.5 h-3.5" />
                        {isAr ? 'الشعار النشط حالياً' : 'Active'}
                      </span>
                    )}
                  </div>

                  {/* High-res Image Preview */}
                  <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-black/60 border border-white/10 mb-4 group-hover:scale-[1.02] transition-transform duration-300 flex items-center justify-center shadow-inner">
                    <img
                      src={variant.src}
                      alt={variant.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                      <span className="text-[11px] font-mono text-white/90">
                        {isAr ? 'اضغط للتفعيل' : 'Click to apply as brand icon'}
                      </span>
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-base font-bold text-[var(--theme-text-title)] mb-1">
                    {variant.name}
                  </h3>
                  <p className="text-xs text-[var(--theme-text-body)] leading-relaxed">
                    {variant.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between">
                  <span className="text-[10px] uppercase font-mono text-slate-400">
                    Metallic Gold + Cyan Accents
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectVariant(variant.id);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      isSelected
                        ? 'bg-[#00d2ff] text-slate-950 shadow-md'
                        : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    {isSelected ? (isAr ? 'مُفعّل' : 'Applied') : (isAr ? 'تطبيق هذا الشعار' : 'Apply')}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Note */}
        <div className="p-4 rounded-2xl bg-white/[0.03] border border-[var(--theme-border)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--theme-text-body)]">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#00d2ff] shrink-0" />
            <span>
              {isAr
                ? 'يتم تطبيق الشعار المختار فوراً عبر شريط التنقل، الفوتر، وشاشة البداية، مع حفظ الاختيار تلقائياً.'
                : 'Selected icon is instantly applied across navigation, footer, and hero, with persistent settings.'}
            </span>
          </div>

          <button
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2 rounded-xl bg-white/10 hover:bg-white/20 font-semibold text-[var(--theme-text-title)] transition-colors"
          >
            {isAr ? 'إغلاق المعرض' : 'Done & Close'}
          </button>
        </div>

      </div>
    </div>
  );
};
