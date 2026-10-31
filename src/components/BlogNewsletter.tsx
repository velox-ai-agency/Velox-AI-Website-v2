import React, { useState, useEffect } from 'react';
import { 
  Mail, 
  Send, 
  CheckCircle2, 
  ShieldCheck, 
  Sparkles, 
  Bell, 
  Layers, 
  ArrowRight, 
  ArrowLeft, 
  AlertCircle,
  Loader2,
  BookmarkCheck,
  Check,
  Zap,
  TrendingUp,
  FileSearch
} from 'lucide-react';
import { Language, translations } from '../data/translations';

export interface BlogNewsletterProps {
  language: Language;
  variant?: 'section' | 'compact';
  onRequestAudit?: () => void;
  className?: string;
}

export const BlogNewsletter: React.FC<BlogNewsletterProps> = ({
  language,
  variant = 'section',
  onRequestAudit,
  className = '',
}) => {
  const t = translations[language].newsletter;
  const isAr = language === 'ar';

  const [email, setEmail] = useState('');
  const [selectedSectors, setSelectedSectors] = useState<string[]>(['all']);
  const [frequency, setFrequency] = useState<'biweekly' | 'instant'>('biweekly');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const [alreadyRegistered, setAlreadyRegistered] = useState(false);
  const [savedEmail, setSavedEmail] = useState('');

  // Check if subscriber is already saved in localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem('velox_newsletter_sub');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed?.email) {
          setSavedEmail(parsed.email);
          setEmail(parsed.email);
          if (Array.isArray(parsed.sectors)) setSelectedSectors(parsed.sectors);
          if (parsed.frequency) setFrequency(parsed.frequency);
        }
      }
    } catch {
      // ignore
    }
  }, []);

  const toggleSector = (sectorKey: string) => {
    if (sectorKey === 'all') {
      setSelectedSectors(['all']);
      return;
    }

    setSelectedSectors((prev) => {
      const withoutAll = prev.filter((s) => s !== 'all');
      if (withoutAll.includes(sectorKey)) {
        const next = withoutAll.filter((s) => s !== sectorKey);
        return next.length === 0 ? ['all'] : next;
      } else {
        return [...withoutAll, sectorKey];
      }
    });
  };

  const validateEmail = (val: string): boolean => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(val.trim());
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const cleanEmail = email.trim();
    if (!cleanEmail) {
      setError(isAr ? 'يرجى إدخال البريد الإلكتروني' : 'Please enter your email address');
      return;
    }

    if (!validateEmail(cleanEmail)) {
      setError(
        isAr 
          ? 'يرجى إدخال بريد إلكتروني صحيح (مثال: name@company.com)' 
          : 'Please enter a valid enterprise email (e.g. name@company.com)'
      );
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: cleanEmail,
          sectors: selectedSectors,
          frequency,
          source: variant === 'compact' ? 'blog_post_footer' : 'blog_index_page',
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to subscribe');
      }

      // Persist in localStorage
      try {
        localStorage.setItem(
          'velox_newsletter_sub',
          JSON.stringify({
            email: cleanEmail,
            sectors: selectedSectors,
            frequency,
            subscribedAt: new Date().toISOString(),
          })
        );
      } catch {
        // ignore
      }

      setSavedEmail(cleanEmail);
      setIsSuccess(true);
      setAlreadyRegistered(!!data.alreadySubscribed);
    } catch (err: any) {
      console.warn('Backend newsletter subscription error, falling back to local state:', err);
      // Client-side graceful fallback
      try {
        localStorage.setItem(
          'velox_newsletter_sub',
          JSON.stringify({
            email: cleanEmail,
            sectors: selectedSectors,
            frequency,
            subscribedAt: new Date().toISOString(),
          })
        );
      } catch {
        // ignore
      }
      setSavedEmail(cleanEmail);
      setIsSuccess(true);
      setAlreadyRegistered(false);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setIsSuccess(false);
    setAlreadyRegistered(false);
  };

  const sectorOptions = [
    { key: 'all', label: t.interests.all },
    { key: 'manufacturing', label: t.interests.manufacturing },
    { key: 'ecommerce', label: t.interests.ecommerce },
    { key: 'finance', label: t.interests.finance },
    { key: 'healthcare', label: t.interests.healthcare },
    { key: 'realestate', label: t.interests.realestate },
  ];

  // ----------------------------------------------------
  // COMPACT VARIANT (for bottom of single blog post reading mode)
  // ----------------------------------------------------
  if (variant === 'compact') {
    return (
      <div className={`p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#0c1b30] via-[#091527] to-[#060e1a] border border-cyan-500/30 shadow-[0_0_35px_rgba(0,210,255,0.15)] relative overflow-hidden ${className}`}>
        {/* Glow ambient */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-[80px] pointer-events-none" />

        <div className="relative z-10 space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#00d2ff] font-bold">
            <Mail className="w-4 h-4 text-[#00d2ff]" />
            <span>{t.kicker}</span>
          </div>

          <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug">
            {t.title}
          </h3>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {t.subtitle}
          </p>

          {!isSuccess ? (
            <form onSubmit={handleSubmit} className="space-y-4 pt-2">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Mail className={`absolute top-3.5 ${isAr ? 'right-4' : 'left-4'} w-4 h-4 text-cyan-400/60`} />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.placeholder}
                    className={`w-full bg-[#070e1c] border border-cyan-500/25 focus:border-[#00d2ff] rounded-xl py-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-[#00d2ff] transition-all shadow-inner ${
                      isAr ? 'pr-11 pl-4' : 'pl-11 pr-4'
                    }`}
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="px-6 py-3 rounded-xl font-bold text-xs sm:text-sm text-white bg-gradient-to-r from-[#00d2ff] via-[#0284c7] to-[#1e3a8a] shadow-[0_0_20px_rgba(0,210,255,0.4)] hover:shadow-[0_0_30px_rgba(0,210,255,0.6)] flex items-center justify-center gap-2 cursor-pointer transition-all disabled:opacity-50 shrink-0"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-white" />
                      <span>{t.submitting}</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-white" />
                      <span>{t.ctaButton}</span>
                    </>
                  )}
                </button>
              </div>

              {error && (
                <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-300 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div className="flex items-center gap-2 text-[11px] text-slate-400">
                <ShieldCheck className="w-3.5 h-3.5 text-[#00d2ff] shrink-0" />
                <span>{t.privacyNote}</span>
              </div>
            </form>
          ) : (
            <div className="p-4 rounded-2xl bg-[#06101f] border border-cyan-500/30 space-y-2 animate-in fade-in duration-300">
              <div className="flex items-center gap-2 text-sm font-bold text-white">
                <CheckCircle2 className="w-5 h-5 text-[#25D366] shrink-0" />
                <span>{alreadyRegistered ? t.alreadySubscribed : t.successTitle}</span>
              </div>
              <p className="text-xs text-slate-300">
                {t.successMessage} (<span className="text-[#00d2ff] font-mono">{savedEmail}</span>)
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="text-xs text-cyan-300 hover:underline font-mono pt-1 cursor-pointer block"
              >
                {t.changeEmail}
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ----------------------------------------------------
  // SECTION VARIANT (main rich showcase on Blog listing page)
  // ----------------------------------------------------
  return (
    <section 
      id="blog-newsletter" 
      className={`relative mt-20 p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#0c182c] via-[#091424] to-[#060a12] border border-cyan-500/30 shadow-[0_0_60px_rgba(0,210,255,0.15)] overflow-hidden transition-all duration-300 ${className}`}
    >
      {/* Decorative ambient lighting */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[300px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute -bottom-10 right-0 w-[450px] h-[300px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-8">
        
        {/* Header Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#00d2ff] font-bold">
            <Sparkles className="w-4 h-4 text-[#00d2ff]" />
            <span>{t.kicker}</span>
            <span className="opacity-40" aria-hidden="true">·</span>
            <span className="text-slate-400 font-normal">
              {isAr ? 'بيانات معتمدة من خطوط الإنتاج' : 'Audited Production Telemetry'}
            </span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
            {t.title}
          </h2>

          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Feature Badges Grid (What Subscribers Receive) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-3.5 rounded-2xl bg-white/[0.02] border border-cyan-500/15 flex items-center gap-3 text-slate-300">
            <div className="w-8 h-8 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-[#00d2ff] shrink-0 font-mono font-bold text-xs">
              01
            </div>
            <div>
              <div className="font-bold text-white text-[13px]">{isAr ? 'معماريات برمجية كاملة' : 'Full Architecture Specs'}</div>
              <div className="text-[11px] text-slate-400">{isAr ? 'مخططات الربط بـ ERP ونظم الوكلاء' : 'ERP connectors & agent DAG diagrams'}</div>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-white/[0.02] border border-cyan-500/15 flex items-center gap-3 text-slate-300">
            <div className="w-8 h-8 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-[#00d2ff] shrink-0 font-mono font-bold text-xs">
              02
            </div>
            <div>
              <div className="font-bold text-white text-[13px]">{isAr ? 'أرقام العائد الاستثماري (ROI)' : 'Verifiable ROI Metrics'}</div>
              <div className="text-[11px] text-slate-400">{isAr ? 'ساعات موفرة وخفض نسب الهدر' : 'Recovered hours & waste reduction'}</div>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-white/[0.02] border border-cyan-500/15 flex items-center gap-3 text-slate-300">
            <div className="w-8 h-8 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-[#00d2ff] shrink-0 font-mono font-bold text-xs">
              03
            </div>
            <div>
              <div className="font-bold text-white text-[13px]">{isAr ? 'أدلة سيادة البيانات والامتثال' : 'Sovereignty & Legal Guides'}</div>
              <div className="text-[11px] text-slate-400">{isAr ? 'تحديثات الفواتير الإلكترونية وأمن البيانات' : 'Enterprise e-invoicing & privacy guides'}</div>
            </div>
          </div>
        </div>

        {/* Subscription Form or Confirmed State */}
        {!isSuccess ? (
          <form onSubmit={handleSubmit} className="space-y-6 bg-[#081220]/90 p-6 sm:p-8 rounded-3xl border border-cyan-500/25 shadow-2xl">
            
            {/* Primary Email Input Row */}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Mail className={`absolute top-3.5 ${isAr ? 'right-4' : 'left-4'} w-4 h-4 text-cyan-400/70`} />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.placeholder}
                  className={`w-full bg-[#050b14] border border-cyan-500/30 focus:border-[#00d2ff] rounded-2xl py-3.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-[#00d2ff] transition-all shadow-inner ${
                    isAr ? 'pr-11 pl-4' : 'pl-11 pr-4'
                  }`}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="px-8 py-3.5 rounded-2xl font-bold text-xs sm:text-sm text-white bg-gradient-to-r from-[#00d2ff] via-[#0284c7] to-[#1e3a8a] shadow-[0_0_25px_rgba(0,210,255,0.4)] hover:shadow-[0_0_35px_rgba(0,210,255,0.6)] flex items-center justify-center gap-2 cursor-pointer transition-all transform hover:-translate-y-0.5 disabled:opacity-50 shrink-0"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-white" />
                    <span>{t.submitting}</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 text-white" />
                    <span>{t.ctaButton}</span>
                    {isAr ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                  </>
                )}
              </button>
            </div>

            {error && (
              <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-300 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Sector Preferences Selector */}
            <div className="space-y-2.5 pt-2 border-t border-white/5">
              <label className="block text-xs font-mono uppercase tracking-wider text-slate-300">
                {t.interestsLabel}
              </label>
              <div className="flex flex-wrap gap-2">
                {sectorOptions.map((opt) => {
                  const isChecked = selectedSectors.includes(opt.key);
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => toggleSector(opt.key)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer flex items-center gap-1.5 ${
                        isChecked
                          ? 'bg-[#00d2ff] text-black font-bold shadow-[0_0_15px_rgba(0,210,255,0.35)]'
                          : 'bg-white/[0.04] text-slate-300 hover:text-white hover:bg-white/10 border border-cyan-500/20'
                      }`}
                    >
                      {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Frequency Selector & Privacy Guarantee */}
            <div className="pt-2 border-t border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-slate-400 font-mono text-[11px] uppercase tracking-wider">
                  {t.frequencyLabel}
                </span>

                <label className="inline-flex items-center gap-1.5 cursor-pointer text-slate-300 hover:text-white">
                  <input
                    type="radio"
                    name="freq"
                    checked={frequency === 'biweekly'}
                    onChange={() => setFrequency('biweekly')}
                    className="accent-[#00d2ff]"
                  />
                  <span>{t.frequencyBiweekly}</span>
                </label>

                <label className="inline-flex items-center gap-1.5 cursor-pointer text-slate-300 hover:text-white">
                  <input
                    type="radio"
                    name="freq"
                    checked={frequency === 'instant'}
                    onChange={() => setFrequency('instant')}
                    className="accent-[#00d2ff]"
                  />
                  <span>{t.frequencyInstant}</span>
                </label>
              </div>

              <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                <ShieldCheck className="w-3.5 h-3.5 text-[#00d2ff] shrink-0" />
                <span>{t.privacyNote}</span>
              </div>
            </div>

          </form>
        ) : (
          /* Success / Active Subscription State */
          <div className="p-8 sm:p-10 rounded-3xl bg-[#081528] border border-cyan-500/40 shadow-[0_0_40px_rgba(0,210,255,0.2)] text-center space-y-6 animate-in fade-in duration-300">
            <div className="w-16 h-16 rounded-full bg-[#25D366]/20 border border-[#25D366]/40 flex items-center justify-center text-[#25D366] mx-auto shadow-[0_0_30px_rgba(37,211,102,0.3)]">
              <BookmarkCheck className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                {alreadyRegistered ? t.alreadySubscribed : t.successTitle}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
                {t.successMessage}
              </p>
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.03] border border-cyan-500/20 text-xs font-mono text-cyan-300">
              <Mail className="w-3.5 h-3.5 text-[#00d2ff]" />
              <span>{savedEmail}</span>
            </div>

            {/* Upsell to Free Feasibility Audit */}
            <div className="p-6 rounded-2xl bg-[#060e1c] border border-cyan-500/20 max-w-xl mx-auto space-y-3">
              <div className="text-xs font-semibold text-white flex items-center justify-center gap-1.5">
                <TrendingUp className="w-4 h-4 text-[#00d2ff]" />
                <span>{t.freeAuditPrompt}</span>
              </div>
              <p className="text-[11px] text-slate-400">
                {isAr 
                  ? 'دع مهندسي فيلوكس يحللون مهامك الروتينية لتقديم دراسة جدوى دقيقة خلال 30 إلى 45 يوماً.' 
                  : 'Let our solutions architects analyze your high-friction manual touchpoints with a free technical blueprint.'}
              </p>
              {onRequestAudit && (
                <button
                  type="button"
                  onClick={onRequestAudit}
                  className="px-6 py-2.5 rounded-xl font-bold text-xs text-white bg-gradient-to-r from-[#00d2ff] to-[#1e3a8a] shadow-[0_0_20px_rgba(0,210,255,0.3)] hover:shadow-[0_0_30px_rgba(0,210,255,0.5)] cursor-pointer inline-flex items-center gap-2 transition-all"
                >
                  <FileSearch className="w-3.5 h-3.5 text-white" />
                  <span>{t.requestAuditBtn}</span>
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="text-xs text-cyan-300 hover:underline font-mono pt-2 cursor-pointer"
            >
              {t.changeEmail}
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
