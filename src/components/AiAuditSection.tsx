import React, { useState } from 'react';
import { 
  Sparkles, 
  FileText, 
  Cpu, 
  Clock, 
  TrendingUp, 
  ShieldCheck, 
  ArrowRight, 
  ArrowLeft,
  CheckCircle2, 
  Send,
  Loader2,
  Calendar,
  Building2,
  AlertCircle
} from 'lucide-react';
import { Language, translations } from '../data/translations';

interface AuditResult {
  estimatedHoursSavedMonthly: string;
  roiMultiple: string;
  timeToValueDays: string;
  executiveSummary: string;
  recommendedAgents: Array<{ name: string; description: string }>;
  roadmapPhases: Array<{ phase: string; deliverable: string }>;
  regionalComplianceNote: string;
}

interface AiAuditSectionProps {
  language: Language;
  onBookConsultation?: (auditData?: any) => void;
}

export const AiAuditSection: React.FC<AiAuditSectionProps> = ({ language, onBookConsultation }) => {
  const t = translations[language].auditTool;
  const isAr = language === 'ar';

  const [companyName, setCompanyName] = useState('');
  const [industry, setIndustry] = useState('');
  const [bottleneck, setBottleneck] = useState('');
  const [targetGoal, setTargetGoal] = useState('');

  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AuditResult | null>(null);

  const industries = isAr ? [
    'الرعاية الصحية والمستشفيات',
    'اللوجستيات وسلاسل الإمداد',
    'الخدمات المالية والتأمين',
    'العقارات والتطوير العقاري',
    'التجارة الإلكترونية والتجزئة',
    'الصناعة والمقاولات',
    'قطاع آخر',
  ] : [
    'Healthcare & Hospitals',
    'Logistics & Freight',
    'Financial Services & FinTech',
    'Real Estate & Development',
    'E-Commerce & Retail',
    'Manufacturing & Industrial',
    'Other Enterprise Sector',
  ];

  const loadingSteps = isAr ? [
    'تحليل الاختناقات التشغيلية وسياق القطاع...',
    'مطابقة لوائح الامتثال الإقليمية (مصر والخليج)...',
    'صياغة بنية الوكلاء الذكية المخصصة...',
    'حساب العائد الاستثماري المتوقع وجدول الـ 45 يوماً...',
  ] : [
    'Diagnosing operational bottlenecks and industry telemetry...',
    'Benchmarking regional compliance matrices (Egypt PDPL & Saudi NCA)...',
    'Architecting autonomous agent workflows...',
    'Synthesizing ROI projections and 45-day deployment roadmap...',
  ];

  const handleGenerateAudit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName || !industry || !bottleneck) {
      setError(isAr ? 'يرجى ملء اسم الشركة، القطاع، وطبيعة التحدي الحالي' : 'Please provide Company Name, Industry, and Current Bottleneck');
      return;
    }

    setError(null);
    setLoading(true);
    setLoadingStep(0);

    const stepInterval = setInterval(() => {
      setLoadingStep((prev) => (prev < loadingSteps.length - 1 ? prev + 1 : prev));
    }, 1200);

    try {
      const response = await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          companyName,
          industry,
          currentBottleneck: bottleneck,
          targetGoal: targetGoal || (isAr ? 'خفض التكاليف وتسريع زمن الاستجابة' : 'Reduce costs and response latency'),
          language,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate audit');
      }

      const data = await response.json();
      setResult(data);
    } catch (err: any) {
      console.error(err);
      setError(
        isAr
          ? 'تعذر إنشاء التقرير حالياً. يمكنك التحدث مباشرة مع مهندسينا عبر الواتساب للحصول على تدقيق يدوي فوري.'
          : 'Unable to complete AI audit right now. You can chat directly with our engineers via WhatsApp for an immediate assessment.'
      );
    } finally {
      clearInterval(stepInterval);
      setLoading(false);
    }
  };

  const handleExportWhatsApp = () => {
    if (!result) return;
    const text = isAr
      ? `تقرير تدقيق فيلوكس للذكاء الاصطناعي لمؤسسة: ${companyName}\nالقطاع: ${industry}\nالتحدي: ${bottleneck}\nالساعات الموفرة شهرياً: ${result.estimatedHoursSavedMonthly}\nالعائد المتوقع: ${result.roiMultiple}\nمدة التنفيذ: ${result.timeToValueDays}\nأود مناقشة هذا التقرير مع فريق المهندسين.`
      : `Velox AI Automation Audit for: ${companyName}\nIndustry: ${industry}\nBottleneck: ${bottleneck}\nHours Saved: ${result.estimatedHoursSavedMonthly}\nEstimated ROI: ${result.roiMultiple}\nTimeline: ${result.timeToValueDays}\nI would like to discuss this blueprint with your solutions team.`;

    window.open(`https://wa.me/201001668771?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section id="automation-audit" className="py-24 relative overflow-hidden bg-[var(--theme-bg-main)] transition-colors duration-300">
      {/* Background glowing effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#00d2ff]/8 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute -bottom-10 right-0 w-[400px] h-[400px] bg-[#0284c7]/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-semibold text-cyan-200 mb-4 font-mono">
            <Sparkles className="w-4 h-4 text-[#00d2ff]" />
            <span>{t.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4">
            {t.title}
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Audit Tool Card */}
        <div className="luxury-card rounded-3xl p-6 sm:p-10 border border-cyan-500/20 shadow-2xl relative">
          
          {!result ? (
            <form onSubmit={handleGenerateAudit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Company Name */}
                <div>
                  <label htmlFor="audit-company" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2 font-mono">
                    {isAr ? 'اسم الشركة أو المؤسسة *' : 'Company or Organization Name *'}
                  </label>
                  <div className="relative">
                    <Building2 className={`absolute top-3.5 ${isAr ? 'right-4' : 'left-4'} w-4 h-4 text-slate-500`} />
                    <input
                      id="audit-company"
                      name="company"
                      type="text"
                      required
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder={isAr ? 'مثال: مستشفى النيل التخصصي / شركة العروبة للنقل' : 'e.g. Apex Logistics or Al-Amal Health'}
                      className={`w-full bg-[#0a1424] border border-cyan-500/20 focus:border-[#00d2ff] rounded-xl py-3 text-sm text-white placeholder-slate-500 focus:outline-none transition-all ${isAr ? 'pr-11 pl-4' : 'pl-11 pr-4'}`}
                    />
                  </div>
                </div>

                {/* Industry Selection */}
                <div>
                  <label htmlFor="audit-industry" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2 font-mono">
                    {isAr ? 'القطاع الرئيسي *' : 'Primary Industry Sector *'}
                  </label>
                  <select
                    id="audit-industry"
                    name="industry"
                    required
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    className="w-full bg-[#0a1424] border border-cyan-500/20 focus:border-[#00d2ff] rounded-xl py-3 px-4 text-sm text-white focus:outline-none transition-all appearance-none cursor-pointer"
                  >
                    <option value="" disabled className="bg-[#0a1424] text-slate-500">
                      {isAr ? '-- اختر القطاع --' : '-- Select Industry --'}
                    </option>
                    {industries.map((ind, i) => (
                      <option key={i} value={ind} className="bg-[#0a1424] text-white">
                        {ind}
                      </option>
                    ))}
                  </select>
                </div>

              </div>

              {/* Current Bottleneck */}
              <div>
                <label htmlFor="audit-bottleneck" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2 font-mono">
                  {isAr ? 'العملية اليدوية أو العائق التشغيلي الأبرز *' : 'Primary Manual Bottleneck *'}
                </label>
                <textarea
                  id="audit-bottleneck"
                  name="bottleneck"
                  required
                  rows={3}
                  value={bottleneck}
                  onChange={(e) => setBottleneck(e.target.value)}
                  placeholder={isAr ? 'مثال: نقضي أكثر من 25 ساعة أسبوعياً في فرز فواتير الموردين ومطابقتها يدوياً مع أذون الاستلام على نظام Odoo...' : 'e.g. Our team spends 30+ hours weekly cross-referencing vendor bills against delivery slips in SAP...'}
                  className="w-full bg-[#0a1424] border border-cyan-500/20 focus:border-[#00d2ff] rounded-xl p-4 text-sm text-white placeholder-slate-500 focus:outline-none transition-all resize-none"
                />
              </div>

              {/* Target Goal / KPI */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2 font-mono">
                  {isAr ? 'الهدف المرجو تحقيقه (اختياري)' : 'Target Goal or Desired Metric (Optional)'}
                </label>
                <input
                  type="text"
                  value={targetGoal}
                  onChange={(e) => setTargetGoal(e.target.value)}
                  placeholder={isAr ? 'مثال: تقليص زمن إنجاز المعاملة إلى دقيقتين وخفض تكلفة المراجعة بنسبة 50%' : 'e.g. Reduce processing time to <2 mins and eliminate manual entry errors'}
                  className="w-full bg-[#0a1424] border border-cyan-500/20 focus:border-[#00d2ff] rounded-xl py-3 px-4 text-sm text-white placeholder-slate-500 focus:outline-none transition-all"
                />
              </div>

              {error && (
                <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-300 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {/* Submit CTA */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <ShieldCheck className="w-4 h-4 text-[#00d2ff]" />
                  <span>{isAr ? 'بياناتك مشفرة ولا تتم مشاركتها خارج فيلوكس' : 'Confidential analysis under enterprise NDA standards'}</span>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-[#00d2ff] via-[#0284c7] to-[#1e3a8a] shadow-[0_0_25px_rgba(0,210,255,0.4)] hover:shadow-[0_0_35px_rgba(0,210,255,0.7)] transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-white" />
                      <span>{t.generatingBtn}</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 text-white" />
                      <span>{t.generateBtn}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Loading progress bar */}
              {loading && (
                <div className="pt-4 border-t border-white/5 space-y-2">
                  <div className="flex items-center justify-between text-xs text-[#00d2ff] font-semibold font-mono">
                    <span>{loadingSteps[loadingStep]}</span>
                    <span>{Math.round(((loadingStep + 1) / loadingSteps.length) * 100)}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-[#00d2ff] to-[#38bdf8] transition-all duration-500 rounded-full"
                      style={{ width: `${((loadingStep + 1) / loadingSteps.length) * 100}%` }}
                    ></div>
                  </div>
                </div>
              )}

            </form>
          ) : (
            /* Generated Result View */
            <div className="space-y-8 animate-in fade-in duration-300">
              
              {/* Header result bar */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#00d2ff] animate-ping"></span>
                    <span className="text-xs uppercase tracking-wider text-[#00d2ff] font-semibold font-mono">
                      {isAr ? 'تم إنشاء التقرير الهندسي بنجاح' : 'Feasibility Blueprint Synthesized'}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    {companyName} — {industry}
                  </h3>
                </div>

                <button
                  onClick={() => setResult(null)}
                  className="text-xs text-slate-400 hover:text-white underline cursor-pointer"
                >
                  {isAr ? '← إجراء فحص آخر لشركة مختلفة' : '← Run Another Diagnostic'}
                </button>
              </div>

              {/* Key Metric Badges */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                
                <div className="p-4 rounded-2xl bg-[#0b172a] border border-cyan-500/30">
                  <div className="flex items-center gap-2 text-[#00d2ff] text-xs font-semibold mb-1">
                    <Clock className="w-4 h-4" />
                    <span>{t.monthlyHoursSaved}</span>
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono">
                    {result.estimatedHoursSavedMonthly}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-1">
                    {isAr ? 'تحرير كوادر الفريق من الإدخال اليدوي' : 'Reclaimed staff capacity'}
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#0b172a] border border-cyan-500/30">
                  <div className="flex items-center gap-2 text-[#00d2ff] text-xs font-semibold mb-1">
                    <TrendingUp className="w-4 h-4" />
                    <span>{t.roiEstimated}</span>
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#00d2ff] font-mono">
                    {result.roiMultiple}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-1">
                    {isAr ? 'خلال أول 12 شهراً من التشغيل' : 'First-year realized multiple'}
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#0b172a] border border-cyan-500/30">
                  <div className="flex items-center gap-2 text-[#00d2ff] text-xs font-semibold mb-1">
                    <Calendar className="w-4 h-4" />
                    <span>{t.timeframe}</span>
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono">
                    {result.timeToValueDays} {isAr ? 'يوماً' : 'Days'}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-1">
                    {isAr ? 'من التدقيق إلى بيئة الإنتاج' : 'From scoping to production'}
                  </div>
                </div>

              </div>

              {/* Executive Summary */}
              <div className="p-5 rounded-2xl bg-[#0d1b30] border border-cyan-500/20 text-sm text-slate-200 leading-relaxed">
                <span className="block font-bold text-[#00d2ff] mb-1.5 text-xs uppercase tracking-wider font-mono">
                  {isAr ? 'الملخص التنفيذي للأتمتة' : 'Executive AI Architecture Summary'}
                </span>
                <p>{result.executiveSummary}</p>
              </div>

              {/* Recommended Custom Agents */}
              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider text-slate-300 mb-3 flex items-center gap-2 font-mono">
                  <Cpu className="w-4 h-4 text-[#00d2ff]" />
                  <span>{t.recommendedStack}</span>
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {result.recommendedAgents?.map((agent, i) => (
                    <div key={i} className="p-4 rounded-xl bg-[#0a1628] border border-cyan-500/20">
                      <div className="font-bold text-cyan-200 text-sm mb-1 flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#00d2ff]" />
                        <span>{agent.name}</span>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {agent.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 45-Day Execution Roadmap */}
              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider text-slate-300 mb-3 flex items-center gap-2 font-mono">
                  <Clock className="w-4 h-4 text-[#00d2ff]" />
                  <span>{t.roadmap}</span>
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {result.roadmapPhases?.map((phase, i) => (
                    <div key={i} className="p-3.5 rounded-xl bg-[#091424] border border-cyan-500/15">
                      <div className="text-xs font-bold text-[#00d2ff] mb-1 font-mono">
                        {phase.phase}
                      </div>
                      <p className="text-xs text-slate-300">
                        {phase.deliverable}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Regional Compliance Seal */}
              <div className="p-3.5 rounded-xl bg-cyan-950/30 border border-cyan-500/30 flex items-center gap-3 text-xs text-cyan-200">
                <ShieldCheck className="w-5 h-5 text-[#00d2ff] shrink-0" />
                <span>{result.regionalComplianceNote}</span>
              </div>

              {/* Actions */}
              <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                <button
                  onClick={handleExportWhatsApp}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl font-medium text-xs sm:text-sm text-white bg-[#25D366]/20 hover:bg-[#25D366]/30 border border-[#25D366]/40 flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4 text-[#25D366]" />
                  <span>{isAr ? 'إرسال التقرير لمحادثة الواتساب المباشرة' : 'Discuss Report on WhatsApp'}</span>
                </button>

                <button
                  onClick={() => onBookConsultation?.({ companyName, industry, bottleneck, result })}
                  className="w-full sm:w-auto px-7 py-3 rounded-xl font-bold text-xs sm:text-sm text-white bg-gradient-to-r from-[#00d2ff] via-[#0284c7] to-[#1e3a8a] shadow-[0_0_25px_rgba(0,210,255,0.4)] flex items-center justify-center gap-2 cursor-pointer hover:shadow-[0_0_35px_rgba(0,210,255,0.7)] transition-all"
                >
                  <span>{t.bookAuditSession}</span>
                  {isAr ? <ArrowLeft className="w-4 h-4 text-white" /> : <ArrowRight className="w-4 h-4 text-white" />}
                </button>
              </div>

            </div>
          )}

        </div>

      </div>
    </section>
  );
};
