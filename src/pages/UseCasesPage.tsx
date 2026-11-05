import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Layers, 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  ExternalLink, 
  Gauge, 
  Clock, 
  Calculator, 
  Send, 
  Sparkles,
  ShieldCheck,
  X
} from 'lucide-react';
import { Language, translations } from '../data/translations';
import { useCasesData, UseCaseItem } from '../data/useCasesData';
import { updateMetaTags } from '../utils/seo';

interface UseCasesPageProps {
  language: Language;
  initialCaseId?: string;
  onRequestAudit: (prefillData?: any) => void;
}

const formatHours = (val: string, lang: 'ar' | 'en') => {
  if (lang === 'ar') return val;
  return val.replace('ساعة/شهرياً', 'Hrs/Mo').replace('ساعة', 'Hours');
};

const formatLatency = (val: string, lang: 'ar' | 'en') => {
  if (lang === 'ar') return val;
  return val
    .replace('ثانية لكل ملف كامل', 'sec / full file')
    .replace('ثانية لكل فاتورة', 'sec / invoice')
    .replace('ثانية لكل ملف شركة معمق', 'sec / dossier')
    .replace('ثانية', 'sec')
    .replace('ثوانٍ', 'sec');
};

const formatThroughput = (val: string, lang: 'ar' | 'en') => {
  if (lang === 'ar') return val;
  return val
    .replace('استفسار/يوم', 'queries/day')
    .replace('مطالبة/يوم', 'claims/day')
    .replace('إشعار ومسار/يوم', 'alerts/day')
    .replace('حركة صنف/يوم', 'movements/day')
    .replace('فحص/يوم', 'screenings/day')
    .replace('فاتورة/يوم', 'invoices/day')
    .replace('محادثة نادرة/يوم', 'dialogues/day')
    .replace('تحديث وحدة/يوم', 'unit updates/day')
    .replace('رسالة/يوم', 'messages/day')
    .replace('تقرير/يوم', 'reports/day');
};

const formatAutonomy = (val: string, lang: 'ar' | 'en') => {
  if (lang === 'ar') return val;
  return val
    .replace('مستوى 4 (تحويل تلقائي للطبيب عند الحالات الحرجة)', 'Level 4 (Auto-escalation for critical cases)')
    .replace('مستوى 4 (تحويل تلقائي لفريق الدعم عند الاعتراضات المعقدة)', 'Level 4 (Auto-escalation for complex objections)')
    .replace('مستوى 4 (تدخل محاسبي فقط في القيود الغامضة)', 'Level 4 (Human CPA review on ambiguous ledgers)')
    .replace('مستوى 4 (تحويل فوري لاستشاري المبيعات عند الجدية)', 'Level 4 (Direct handover to broker upon qualification)')
    .replace('مستوى 5 (ذاتي بالكامل مع مطابقة كود الطبيب والتشخيص)', 'Level 5 (Fully autonomous ICD-10 cross-check)')
    .replace('مستوى 5 (ذاتي بالكامل مع إصدار فوري لأوامر الاستلام والشحن)', 'Level 5 (Fully autonomous PO & ASN dispatch)')
    .replace('مستوى 5 (ذاتي بالكامل مع تدقيق آلي ضد بوابات الفحص)', 'Level 5 (Fully autonomous screening against official APIs)')
    .replace('مستوى 5 (ذاتي بالكامل مع إرسال ومطابقة لحظية للـ ERP)', 'Level 5 (Fully autonomous direct ERP sync)')
    .replace('مستوى 5 (ذاتي بالكامل مع تحديث أسعار الصرف والمؤشرات لحظياً)', 'Level 5 (Fully autonomous real-time valuation sync)')
    .replace('مستوى 5 (ذاتي بالكامل مع حجز مباشر على تقويم الفريق)', 'Level 5 (Fully autonomous calendar booking)');
};

const formatTTV = (val: string, lang: 'ar' | 'en') => {
  if (lang === 'ar') return val;
  return val.replace('يوماً', 'Days').replace('يوم', 'Days');
};

const formatCompliance = (val: string, lang: 'ar' | 'en') => {
  if (lang === 'ar') return val;
  return val
    .replace('معايير حماية البيانات الطبية والسرية', 'Medical Data Privacy & Confidentiality')
    .replace('معايير الرقابة الصحية المعتمدة', 'Certified Health Authority Standards')
    .replace('لوائح النقل البري الدولية وهيئات الموانئ والمنافذ الجمركية', 'International Transit, Customs & Port Authority Standards')
    .replace('معايير الهيئة العامة للمواصفات والجودة', 'Standardization & Quality Compliance')
    .replace('معايير البنوك المركزية المعتمدة', 'Central Bank & Financial Regulatory Standards')
    .replace('أنظمة الفاتورة الإلكترونية المعتمدة', 'Certified E-Invoicing Regimes')
    .replace('معايير XML/UBL المشفرة', 'Encrypted XML/UBL Schemas')
    .replace('لوائح التسويق والوساطة العقارية المعتمدة', 'Real Estate Regulatory Agency Guidelines')
    .replace('معايير الوسطاء المعتمدين والتراخيص العقارية', 'Certified Broker Protocols & Property Licensing')
    .replace('سياسات حماية سرية بيانات العميل', 'Client Data Privacy & Non-Disclosure Policies')
    .replace('معايير مكافحة الرسائل المزعجة وحماية البيانات', 'Anti-Spam & Consumer Data Privacy Directives');
};

export const UseCasesPage: React.FC<UseCasesPageProps> = ({
  language,
  initialCaseId,
  onRequestAudit,
}) => {
  const t = translations[language].useCases;
  const isAr = language === 'ar';

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState<string>('ALL');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [sortBy, setSortBy] = useState<'roi' | 'hours' | 'ttv'>('roi');
  const [activeModalCase, setActiveModalCase] = useState<UseCaseItem | null>(null);

  // Interactive Calculator State inside Modal
  const [calcStaff, setCalcStaff] = useState<number>(5);
  const [calcHours, setCalcHours] = useState<number>(3);
  const [calcWage, setCalcWage] = useState<number>(20);

  // Industries Filter List
  const industries = [
    { id: 'ALL', label: isAr ? 'كافة القطاعات (10)' : 'All Industries (10)' },
    { id: 'Healthcare', label: isAr ? 'الرعاية الصحية' : 'Healthcare' },
    { id: 'Logistics', label: isAr ? 'اللوجستيات' : 'Logistics' },
    { id: 'Financial Services', label: isAr ? 'الخدمات المالية' : 'Financial' },
    { id: 'Real Estate', label: isAr ? 'العقارات الفاخرة' : 'Real Estate' },
  ];

  // Update SEO Meta Tags
  useEffect(() => {
    updateMetaTags({
      title: isAr
        ? 'معرض حالات الاستخدام المنفذة | 10 منظومات ذكاء اصطناعي موثقة | فيلوكس'
        : 'Enterprise AI Use Cases | 10 Verified Autonomous Systems | Velox AI',
      description: 'Explore verified enterprise AI implementations across Healthcare, Logistics, Finance, and Real Estate.',
      keywords: 'enterprise AI use cases, Healthcare AI, automated e-invoicing, Real Estate WhatsApp AI agent, autonomous workflows',
    });
  }, [language, isAr]);

  // Deep link opening
  useEffect(() => {
    if (initialCaseId) {
      const found = useCasesData.find((c) => c.id === initialCaseId);
      if (found) {
        setActiveModalCase(found);
      }
    }
  }, [initialCaseId]);

  // Filter & Search Logic
  const filteredCases = useCasesData
    .filter((item) => {
      const matchIndustry = selectedIndustry === 'ALL' || item.industry === selectedIndustry;
      const matchCategory = selectedCategory === 'ALL' || item.category === selectedCategory;
      const matchSearch =
        searchQuery === '' ||
        item.title.ar.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.title.en.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.summary.ar.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.summary.en.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.industry.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.techStack.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchIndustry && matchCategory && matchSearch;
    })
    .sort((a, b) => {
      if (sortBy === 'roi') {
        const roiA = parseFloat(a.metrics.roiMultiple.replace('x', '')) || 0;
        const roiB = parseFloat(b.metrics.roiMultiple.replace('x', '')) || 0;
        return roiB - roiA;
      } else if (sortBy === 'hours') {
        const hA = parseInt(a.metrics.hoursSavedMonthly.replace(/[^0-9]/g, ''), 10) || 0;
        const hB = parseInt(b.metrics.hoursSavedMonthly.replace(/[^0-9]/g, ''), 10) || 0;
        return hB - hA;
      } else {
        const tA = parseInt(a.metrics.timeToValueDays.split('-')[0], 10) || 30;
        const tB = parseInt(b.metrics.timeToValueDays.split('-')[0], 10) || 30;
        return tA - tB;
      }
    });

  // Calculate dynamic ROI in modal
  const monthlyLaborHours = calcStaff * calcHours * 22;
  const automatedHours = Math.round(monthlyLaborHours * 0.85);
  const monthlySavingsUsd = automatedHours * calcWage;
  const annualSavingsUsd = monthlySavingsUsd * 12;

  const handleOpenCase = (c: UseCaseItem) => {
    setActiveModalCase(c);
    window.location.hash = `page=usecases&case=${c.id}`;
  };

  const handleCloseModal = () => {
    setActiveModalCase(null);
    window.location.hash = 'page=usecases';
  };

  return (
    <div className="py-16 sm:py-24 bg-[var(--theme-bg-main)] min-h-screen text-[var(--theme-text-body)] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-semibold text-cyan-300 mb-4 font-mono">
            <Layers className="w-4 h-4 text-[#00d2ff]" />
            <span>{t.badge}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-4">
            {t.title}
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Vehicle-Style Inventory Filter Bar */}
        <div className="luxury-card rounded-2xl p-6 border border-cyan-500/20 bg-[var(--theme-bg-elevated)] shadow-xl mb-12 space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            
            {/* Search Input */}
            <div className="md:col-span-5 relative">
              <Search className={`absolute top-3.5 ${isAr ? 'right-4' : 'left-4'} w-4 h-4 text-cyan-400/60`} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className={`w-full bg-[#0a1220] border border-cyan-500/20 focus:border-[#00d2ff] rounded-xl py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none transition-all ${
                  isAr ? 'pr-11 pl-4' : 'pl-11 pr-4'
                }`}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className={`absolute top-3 ${isAr ? 'left-3' : 'right-3'} text-white/40 hover:text-white cursor-pointer`}
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Sort Dropdown */}
            <div className="md:col-span-4 flex items-center gap-2">
              <span className="text-xs text-slate-400 shrink-0 font-medium">
                {isAr ? 'ترتيب حسب:' : 'Sort by:'}
              </span>
              <select
                aria-label={isAr ? 'ترتيب حالات الاستخدام' : 'Sort use cases'}
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full bg-[#0a1220] border border-cyan-500/20 focus:border-[#00d2ff] rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none cursor-pointer"
              >
                <option value="roi">{isAr ? 'العائد الاستثماري (الأعلى أولاً)' : 'Highest Projected ROI'}</option>
                <option value="hours">{isAr ? 'ساعات التوفير الشهرية' : 'Most Hours Saved'}</option>
                <option value="ttv">{isAr ? 'زمن النشر (الأسرع تنفيذاً)' : 'Fastest Time-to-Value'}</option>
              </select>
            </div>

            {/* Total Results Count */}
            <div className="md:col-span-3 text-left md:text-right rtl:text-right rtl:md:text-left text-xs font-mono text-[#00d2ff]">
              <span>{filteredCases.length}</span> {isAr ? 'منظومة جاهزة للتشغيل' : 'systems in inventory'}
            </div>

          </div>

          {/* Industry Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-cyan-500/15">
            <span className="text-xs text-slate-400 font-medium shrink-0">
              {isAr ? 'القطاع:' : 'Industry:'}
            </span>
            {industries.map((ind) => (
              <button
                key={ind.id}
                onClick={() => setSelectedIndustry(ind.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                  selectedIndustry === ind.id
                    ? 'bg-[#00d2ff] text-black font-bold shadow-[0_0_15px_rgba(0,210,255,0.4)]'
                    : 'bg-white/[0.04] text-slate-300 hover:text-white hover:bg-white/[0.08] border border-cyan-500/15'
                }`}
              >
                {ind.label}
              </button>
            ))}
          </div>

        </div>

        {/* Vehicle Inventory Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {filteredCases.map((item) => (
            <div
              key={item.id}
              className="group rounded-3xl bg-[var(--theme-bg-elevated)] border border-cyan-500/20 hover:border-cyan-400/60 p-6 sm:p-8 transition-all duration-300 hover:shadow-[0_0_35px_rgba(0,210,255,0.2)] flex flex-col justify-between relative overflow-hidden"
            >
              
              <div>
                {/* Vehicle Specs Header Badge */}
                <div className="flex items-center justify-between gap-2 mb-4 pb-4 border-b border-cyan-500/15">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-md bg-cyan-500/15 text-[#00d2ff] border border-cyan-500/30 text-[11px] font-mono font-semibold">
                      {item.vehicleSpecs.modelClass}
                    </span>
                    <span className="text-xs text-slate-400 font-medium">
                      {isAr ? item.industryAr : item.industry}
                    </span>
                  </div>

                  <span className="text-[11px] font-mono text-[#25D366] bg-[#25D366]/10 px-2 py-0.5 rounded-full border border-[#25D366]/20">
                    {item.metrics.accuracyRate}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-lg sm:text-xl font-bold text-white mb-2 group-hover:text-cyan-200 transition-colors leading-snug">
                  {item.title[language]}
                </h3>

                <p className="text-xs text-[#00d2ff] font-medium mb-3">
                  {item.tagline[language]}
                </p>

                <p className="text-xs text-slate-300 leading-relaxed mb-6 line-clamp-3">
                  {item.summary[language]}
                </p>

                {/* Vehicle Tech Specs Bar */}
                <div className="grid grid-cols-3 gap-2 p-3 rounded-xl bg-white/[0.02] border border-cyan-500/15 text-[11px] mb-6">
                  <div>
                    <span className="block text-slate-400">{isAr ? 'زمن الاستجابة' : 'Latency'}</span>
                    <span className="font-mono font-bold text-white">{formatLatency(item.vehicleSpecs.latency, language)}</span>
                  </div>
                  <div>
                    <span className="block text-slate-400">{isAr ? 'توفير شهري' : 'Reclaimed'}</span>
                    <span className="font-bold text-[#25D366]">{formatHours(item.metrics.hoursSavedMonthly, language)}</span>
                  </div>
                  <div>
                    <span className="block text-slate-400">{isAr ? 'العائد' : 'Est. ROI'}</span>
                    <span className="font-extrabold text-[#00d2ff]">{item.metrics.roiMultiple}</span>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {item.techStack.slice(0, 3).map((tech, i) => (
                    <span key={i} className="px-2 py-0.5 rounded bg-white/[0.03] text-slate-400 text-[10px] font-mono border border-cyan-500/10">
                      {tech}
                    </span>
                  ))}
                  {item.techStack.length > 3 && (
                    <span className="px-1.5 py-0.5 text-slate-500 text-[10px] font-mono">
                      +{item.techStack.length - 3}
                    </span>
                  )}
                </div>

              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-cyan-500/15 flex items-center justify-between gap-3">
                <button
                  onClick={() => handleOpenCase(item)}
                  className="flex-1 py-2.5 px-4 rounded-xl font-semibold text-xs text-white bg-white/5 hover:bg-cyan-500/20 hover:text-cyan-200 border border-cyan-500/20 hover:border-cyan-400/50 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Gauge className="w-3.5 h-3.5 text-[#00d2ff]" />
                  <span>{t.exploreSpecs}</span>
                </button>

                <button
                  onClick={() => handleOpenCase(item)}
                  className="py-2.5 px-4 rounded-xl font-bold text-xs text-white bg-gradient-to-r from-[#00d2ff] to-[#1e3a8a] shadow-md hover:shadow-[0_0_20px_rgba(0,210,255,0.5)] transition-all flex items-center gap-1 cursor-pointer shrink-0"
                >
                  <Calculator className="w-3.5 h-3.5 text-white" />
                  <span>{t.testDriveCta}</span>
                </button>
              </div>

            </div>
          ))}
        </div>

        {filteredCases.length === 0 && (
          <div className="text-center py-20 luxury-card rounded-3xl border border-cyan-500/20">
            <Layers className="w-12 h-12 text-white/20 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-white mb-2">
              {isAr ? 'لم يتم العثور على نتائج مطابقة' : 'No Matching Use Cases Found'}
            </h3>
            <p className="text-xs text-slate-400 mb-6">
              {isAr ? 'جرب البحث بكلمة مفتاحية أخرى أو تغيير خيارات التصفية' : 'Try adjusting your search terms or filter criteria'}
            </p>
            <button
              onClick={() => {
                setSelectedIndustry('ALL');
                setSelectedCategory('ALL');
                setSearchQuery('');
              }}
              className="px-5 py-2.5 rounded-xl bg-cyan-500/20 text-cyan-200 text-xs font-semibold hover:bg-cyan-500/30 border border-cyan-500/30 transition-colors cursor-pointer"
            >
              {isAr ? 'إعادة ضبط الفلاتر' : 'Reset All Filters'}
            </button>
          </div>
        )}

      </div>

      {/* Detailed Modal: Vehicle Specs & Interactive ROI Simulator */}
      {activeModalCase && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/85 backdrop-blur-xl animate-in fade-in duration-200">
          <div className="relative w-full max-w-4xl bg-[#070d18] border border-cyan-500/40 rounded-3xl shadow-[0_25px_80px_rgba(0,0,0,0.95)] overflow-hidden my-8">
            
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-[#0a182d] via-[#091527] to-[#070e1b] p-6 border-b border-cyan-500/20 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-lg bg-cyan-500/20 border border-cyan-500/40 text-xs font-mono font-bold text-cyan-200">
                  {activeModalCase.vehicleSpecs.modelClass}
                </span>
                <span className="text-xs text-slate-300">
                  {isAr ? activeModalCase.industryAr : activeModalCase.industry} • {activeModalCase.regionalFocus}
                </span>
              </div>

              <button
                onClick={handleCloseModal}
                className="p-1.5 rounded-xl text-white/60 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 space-y-8 max-h-[75vh] overflow-y-auto">
              
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-white mb-2">
                  {activeModalCase.title[language]}
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {activeModalCase.summary[language]}
                </p>
              </div>

              {/* Vehicle Technical Specifications Grid */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#00d2ff] mb-3 flex items-center gap-2">
                  <Gauge className="w-4 h-4" />
                  <span>{isAr ? 'المواصفات التقنية للمنظومة' : 'Engineering Specifications'}</span>
                </h4>
                
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="p-3.5 rounded-xl bg-white/[0.03] border border-cyan-500/15">
                    <span className="block text-[10px] uppercase text-slate-400">{isAr ? 'سرعة المعالجة' : 'Latency'}</span>
                    <span className="text-sm font-mono font-bold text-white">{formatLatency(activeModalCase.vehicleSpecs.latency, language)}</span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white/[0.03] border border-cyan-500/15">
                    <span className="block text-[10px] uppercase text-slate-400">{isAr ? 'الطاقة الاستيعابية' : 'Throughput'}</span>
                    <span className="text-sm font-mono font-bold text-white">{formatThroughput(activeModalCase.vehicleSpecs.throughput, language)}</span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white/[0.03] border border-cyan-500/15">
                    <span className="block text-[10px] uppercase text-slate-400">{isAr ? 'مستوى الاستقلالية' : 'Autonomy Level'}</span>
                    <span className="text-sm font-semibold text-cyan-200">{formatAutonomy(activeModalCase.vehicleSpecs.autonomyLevel, language)}</span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white/[0.03] border border-cyan-500/15">
                    <span className="block text-[10px] uppercase text-slate-400">{isAr ? 'زمن النشر' : 'TTV Delivery'}</span>
                    <span className="text-sm font-bold text-[#25D366]">{formatTTV(activeModalCase.metrics.timeToValueDays, language)}</span>
                  </div>
                </div>
              </div>

              {/* Problem vs Solution */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-red-950/20 border border-red-500/20">
                  <span className="block text-xs font-bold text-red-400 mb-1">
                    {isAr ? 'العائق التشغيلي السابق:' : 'The Operational Bottleneck:'}
                  </span>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {activeModalCase.problem[language]}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-green-950/20 border border-green-500/20">
                  <span className="block text-xs font-bold text-green-400 mb-1">
                    {isAr ? 'الحل الهندسي المنفذ:' : 'The Deployed AI Solution:'}
                  </span>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {activeModalCase.solution[language]}
                  </p>
                </div>
              </div>

              {/* Interactive ROI Calculator Simulator ("Test Drive") */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-[#0c182c] to-[#070e1b] border border-cyan-500/40 shadow-inner space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Calculator className="w-5 h-5 text-[#00d2ff]" />
                    <h4 className="text-sm font-bold text-white">
                      {isAr ? 'محاكاة العائد التشغيلي (Test Drive ROI Simulator)' : 'Interactive ROI Test Drive Simulator'}
                    </h4>
                  </div>
                  <span className="text-[11px] font-mono text-[#00d2ff] bg-cyan-500/15 border border-cyan-500/30 px-2.5 py-0.5 rounded-md">
                    {activeModalCase.metrics.roiMultiple} Benchmark
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[11px] text-slate-300 mb-1">
                      {isAr ? 'عدد موظفي القسم:' : 'Dedicated Staff Count:'} {calcStaff}
                    </label>
                    <input
                      type="range"
                      min={1}
                      max={40}
                      value={calcStaff}
                      onChange={(e) => setCalcStaff(parseInt(e.target.value, 10))}
                      className="w-full accent-[#00d2ff] cursor-pointer"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-300 mb-1">
                      {isAr ? 'ساعات العمل اليدوي يومياً:' : 'Manual Hours/Day/Staff:'} {calcHours}h
                    </label>
                    <input
                      type="range"
                      min={1}
                      max={8}
                      value={calcHours}
                      onChange={(e) => setCalcHours(parseInt(e.target.value, 10))}
                      className="w-full accent-[#00d2ff] cursor-pointer"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-300 mb-1">
                      {isAr ? 'متوسط أجر الساعة ($):' : 'Blended Hourly Cost ($):'} ${calcWage}
                    </label>
                    <input
                      type="range"
                      min={5}
                      max={80}
                      step={5}
                      value={calcWage}
                      onChange={(e) => setCalcWage(parseInt(e.target.value, 10))}
                      className="w-full accent-[#00d2ff] cursor-pointer"
                    />
                  </div>
                </div>

                {/* Calculation Outputs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-cyan-500/15">
                  <div className="p-3.5 rounded-xl bg-black/40 border border-white/5">
                    <span className="block text-[11px] text-slate-400">{isAr ? 'ساعات العمل المحررة شهرياً:' : 'Reclaimed Monthly Capacity:'}</span>
                    <span className="text-xl font-extrabold text-white">
                      {automatedHours.toLocaleString()} {isAr ? 'ساعة/شهرياً' : 'Hours/mo'}
                    </span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-black/40 border border-cyan-500/30">
                    <span className="block text-[11px] text-slate-400">{isAr ? 'التوفير المالي السنوي المقدر:' : 'Projected Annual Cost Reclaimed:'}</span>
                    <span className="text-xl font-extrabold text-[#00d2ff]">
                      ${annualSavingsUsd.toLocaleString()} USD
                    </span>
                  </div>
                </div>

              </div>

              {/* Sample 4-Step Workflow */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                  {isAr ? 'تسلسل المعالجة الذاتية للوكيل:' : 'Step-by-step Autonomous Workflow:'}
                </h4>
                <div className="space-y-2">
                  {activeModalCase.sampleWorkflow.map((step: { ar: string; en: string }, idx: number) => (
                    <div key={idx} className="p-3 rounded-xl bg-white/[0.02] border border-cyan-500/10 text-xs text-slate-200 flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#00d2ff] shrink-0 mt-0.5" />
                      <span>{step[language]}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Regional Compliance Seal */}
              <div className="p-3 rounded-xl bg-cyan-500/5 border border-cyan-500/20 flex items-center gap-3 text-xs text-slate-300">
                <ShieldCheck className="w-4 h-4 text-[#00d2ff] shrink-0" />
                <span>
                  {isAr 
                    ? `معايير الامتثال والربط: ${activeModalCase.vehicleSpecs.compliance}` 
                    : `Compliance Standards: ${formatCompliance(activeModalCase.vehicleSpecs.compliance, language)}`}
                </span>
              </div>

            </div>

            {/* Modal Footer CTAs */}
            <div className="bg-[#0a1220] p-6 border-t border-cyan-500/20 flex flex-col sm:flex-row items-center justify-between gap-4">
              <a
                href={`https://wa.me/201001668771?text=${encodeURIComponent(
                  isAr
                    ? `مرحباً فيلوكس، أود الاستفسار عن حالة استخدام: ${activeModalCase.title.ar}`
                    : `Hello Velox AI, I would like to inquire about: ${activeModalCase.title.en}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-5 py-3 rounded-xl font-semibold text-xs text-white bg-[#25D366]/20 hover:bg-[#25D366]/30 border border-[#25D366]/40 flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4 text-[#25D366]" />
                <span>{isAr ? 'محادثة واتساب عن هذه المنظومة (+201001668771)' : 'WhatsApp Inquiry (+201001668771)'}</span>
              </a>

              <button
                onClick={() => {
                  handleCloseModal();
                  onRequestAudit({
                    useCaseTitle: activeModalCase.title[language],
                    industry: activeModalCase.industry,
                  });
                }}
                className="w-full sm:w-auto px-7 py-3 rounded-xl font-bold text-xs sm:text-sm text-white bg-gradient-to-r from-[#00d2ff] to-[#1e3a8a] shadow-[0_0_20px_rgba(0,210,255,0.4)] hover:shadow-[0_0_30px_rgba(0,210,255,0.6)] flex items-center justify-center gap-2 cursor-pointer transition-all"
              >
                <span>{translations[language].auditTool.bookAuditSession}</span>
                {isAr ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
