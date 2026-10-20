import React, { useState, useEffect, useMemo } from 'react';
import { 
  Layers, 
  Search, 
  Filter, 
  Clock, 
  TrendingUp, 
  ShieldCheck, 
  ArrowRight, 
  ArrowLeft, 
  Sparkles, 
  CheckCircle2, 
  Gauge, 
  Cpu, 
  Calculator, 
  X, 
  Send,
  Building,
  Sliders,
  DollarSign
} from 'lucide-react';
import { Language, translations } from '../data/translations';
import { useCasesData, UseCaseItem, IndustryType, ServiceCategory } from '../data/useCasesData';
import { updateMetaTags } from '../utils/seo';

interface UseCasesPageProps {
  language: Language;
  initialCaseId?: string;
  onRequestAudit: (prefillData?: any) => void;
}

export const UseCasesPage: React.FC<UseCasesPageProps> = ({
  language,
  initialCaseId,
  onRequestAudit,
}) => {
  const t = translations[language].useCases;
  const isAr = language === 'ar';

  const [selectedIndustry, setSelectedIndustry] = useState<string>('ALL');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'roi' | 'hours' | 'ttv'>('roi');

  // Modal for Test Drive / ROI Simulator / Specs
  const [activeModalCase, setActiveModalCase] = useState<UseCaseItem | null>(null);

  // ROI Calculator Interactive State
  const [calcStaff, setCalcStaff] = useState<number>(8);
  const [calcHours, setCalcHours] = useState<number>(5);
  const [calcWage, setCalcWage] = useState<number>(20);

  useEffect(() => {
    if (initialCaseId) {
      const found = useCasesData.find((c) => c.slug === initialCaseId || c.id === initialCaseId);
      if (found) {
        setActiveModalCase(found);
      }
    }
  }, [initialCaseId]);

  useEffect(() => {
    if (activeModalCase) {
      setCalcStaff(activeModalCase.roiCalculatorDefaults.staffCount);
      setCalcHours(activeModalCase.roiCalculatorDefaults.hoursPerDaySpent);
      setCalcWage(activeModalCase.roiCalculatorDefaults.hourlyWageUsd);

      updateMetaTags({
        title: isAr
          ? `${activeModalCase.title.ar} | حالات الاستخدام فيلوكس`
          : `${activeModalCase.title.en} | Velox AI Use Cases`,
        description: activeModalCase.summary[language],
        keywords: `${activeModalCase.industry}, ${activeModalCase.category}, AI automation Egypt, AI chatbot GCC`,
      });
    } else {
      updateMetaTags({
        title: isAr
          ? 'معرض حالات الاستخدام الهندسية الـ 10 | فيلوكس للذكاء الاصطناعي'
          : '10 Enterprise AI Use Cases Inventory | Velox AI',
        description: 'Explore 10 verified autonomous AI systems across Healthcare, Logistics, Finance, and Real Estate in Egypt and the GCC.',
        keywords: 'AI automation Egypt, AI chatbot GCC, automation agency Middle East, healthcare AI, logistics automation, ZATCA e-invoicing',
      });
    }
  }, [activeModalCase, language, isAr]);

  const industries: Array<{ id: string; label: string }> = [
    { id: 'ALL', label: t.filterAll },
    { id: 'Healthcare', label: isAr ? 'الرعاية الصحية' : 'Healthcare' },
    { id: 'Logistics', label: isAr ? 'اللوجستيات والشحن' : 'Logistics' },
    { id: 'Financial Services', label: isAr ? 'الخدمات المالية' : 'Financial Services' },
    { id: 'Real Estate', label: isAr ? 'العقارات والتطوير' : 'Real Estate' },
  ];

  const categories: Array<{ id: string; label: string }> = [
    { id: 'ALL', label: t.filterAll },
    { id: 'Operations', label: isAr ? 'أتمتة العمليات' : 'Operations' },
    { id: 'Custom Systems', label: isAr ? 'أنظمة مخصصة' : 'Custom Systems' },
    { id: 'Growth', label: isAr ? 'محركات النمو' : 'Growth & Leads' },
  ];

  const filteredCases = useMemo(() => {
    return useCasesData.filter((item) => {
      // Industry filter
      if (selectedIndustry !== 'ALL' && item.industry !== selectedIndustry) {
        return false;
      }
      // Category filter
      if (selectedCategory !== 'ALL' && item.category !== selectedCategory) {
        return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const inTitle = item.title[language].toLowerCase().includes(q);
        const inSummary = item.summary[language].toLowerCase().includes(q);
        const inProblem = item.problem[language].toLowerCase().includes(q);
        const inTech = item.techStack.some((t) => t.toLowerCase().includes(q));
        if (!inTitle && !inSummary && !inProblem && !inTech) {
          return false;
        }
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'roi') {
        const roiA = parseFloat(a.metrics.roiMultiple.replace(/[^0-9.]/g, '')) || 0;
        const roiB = parseFloat(b.metrics.roiMultiple.replace(/[^0-9.]/g, '')) || 0;
        return roiB - roiA;
      } else if (sortBy === 'hours') {
        const hrsA = parseInt(a.metrics.hoursSavedMonthly.replace(/[^0-9]/g, ''), 10) || 0;
        const hrsB = parseInt(b.metrics.hoursSavedMonthly.replace(/[^0-9]/g, ''), 10) || 0;
        return hrsB - hrsA;
      } else {
        const ttvA = parseInt(a.metrics.timeToValueDays.replace(/[^0-9]/g, ''), 10) || 0;
        const ttvB = parseInt(b.metrics.timeToValueDays.replace(/[^0-9]/g, ''), 10) || 0;
        return ttvA - ttvB;
      }
    });
  }, [selectedIndustry, selectedCategory, searchQuery, sortBy, language]);

  // Real-time calculations for ROI simulator
  const monthlyHoursPerStaff = calcHours * 22; // 22 working days
  const totalMonthlyHours = monthlyHoursPerStaff * calcStaff;
  const automatedHours = Math.round(totalMonthlyHours * 0.75); // 75% automated
  const monthlySavingsUsd = Math.round(automatedHours * calcWage);
  const annualSavingsUsd = monthlySavingsUsd * 12;

  const handleOpenCase = (caseItem: UseCaseItem) => {
    setActiveModalCase(caseItem);
    window.location.hash = `page=usecases&case=${caseItem.slug}`;
  };

  const handleCloseModal = () => {
    setActiveModalCase(null);
    window.location.hash = 'page=usecases';
  };

  return (
    <div className="py-16 sm:py-24 bg-[#07070a] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/30 text-xs font-semibold text-[#f3e5ab] mb-4">
            <Layers className="w-4 h-4 text-[#d4af37]" />
            <span>{t.badge}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-4">
            {t.title}
          </h1>
          <p className="text-base sm:text-lg text-white/60 leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Vehicle-Style Inventory Filter Bar */}
        <div className="luxury-card rounded-2xl p-6 border border-white/10 shadow-xl mb-12 space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            
            {/* Search Input */}
            <div className="md:col-span-5 relative">
              <Search className={`absolute top-3.5 ${isAr ? 'right-4' : 'left-4'} w-4 h-4 text-white/40`} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className={`w-full bg-[#121217] border border-white/10 focus:border-[#d4af37] rounded-xl py-2.5 text-xs sm:text-sm text-white placeholder-white/40 focus:outline-none transition-all ${
                  isAr ? 'pr-11 pl-4' : 'pl-11 pr-4'
                }`}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className={`absolute top-3 ${isAr ? 'left-3' : 'right-3'} text-white/40 hover:text-white`}
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Sort Dropdown */}
            <div className="md:col-span-4 flex items-center gap-2">
              <span className="text-xs text-white/50 shrink-0 font-medium">
                {isAr ? 'ترتيب حسب:' : 'Sort by:'}
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full bg-[#121217] border border-white/10 focus:border-[#d4af37] rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none cursor-pointer"
              >
                <option value="roi">{isAr ? 'العائد الاستثماري (الأعلى أولاً)' : 'Highest Projected ROI'}</option>
                <option value="hours">{isAr ? 'ساعات التوفير الشهرية' : 'Most Hours Saved'}</option>
                <option value="ttv">{isAr ? 'زمن النشر (الأسرع تنفيذاً)' : 'Fastest Time-to-Value'}</option>
              </select>
            </div>

            {/* Total Results Count */}
            <div className="md:col-span-3 text-left md:text-right text-xs font-mono text-[#d4af37]">
              <span>{filteredCases.length}</span> {isAr ? 'منظومة جاهزة للتشغيل' : 'systems in inventory'}
            </div>

          </div>

          {/* Industry Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-white/5">
            <span className="text-xs text-white/40 font-medium shrink-0">
              {isAr ? 'القطاع:' : 'Industry:'}
            </span>
            {industries.map((ind) => (
              <button
                key={ind.id}
                onClick={() => setSelectedIndustry(ind.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  selectedIndustry === ind.id
                    ? 'bg-[#d4af37] text-black font-bold shadow-sm'
                    : 'bg-white/[0.04] text-white/70 hover:text-white hover:bg-white/[0.08] border border-white/5'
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
              className="group rounded-3xl bg-gradient-to-b from-[#131319] via-[#0d0d12] to-[#0a0a0e] border border-white/10 hover:border-[#d4af37]/60 p-6 sm:p-8 transition-all duration-300 hover:shadow-[0_0_35px_rgba(212,175,55,0.18)] flex flex-col justify-between relative overflow-hidden"
            >
              
              <div>
                {/* Vehicle Specs Header Badge */}
                <div className="flex items-center justify-between gap-2 mb-4 pb-4 border-b border-white/5">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-md bg-[#d4af37]/10 text-[#d4af37] border border-[#d4af37]/30 text-[11px] font-mono font-semibold">
                      {item.vehicleSpecs.modelClass}
                    </span>
                    <span className="text-xs text-white/40 font-medium">
                      {isAr ? item.industryAr : item.industry}
                    </span>
                  </div>

                  <span className="text-[11px] font-mono text-[#25D366] bg-[#25D366]/10 px-2 py-0.5 rounded-full border border-[#25D366]/20">
                    {item.metrics.accuracyRate}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-lg sm:text-xl font-bold text-white mb-2 group-hover:text-[#f3e5ab] transition-colors leading-snug">
                  {item.title[language]}
                </h3>

                <p className="text-xs text-[#d4af37]/80 font-medium mb-3">
                  {item.tagline[language]}
                </p>

                <p className="text-xs text-white/60 leading-relaxed mb-6 line-clamp-3">
                  {item.summary[language]}
                </p>

                {/* Vehicle Tech Specs Bar */}
                <div className="grid grid-cols-3 gap-2 p-3 rounded-xl bg-white/[0.02] border border-white/5 text-[11px] mb-6">
                  <div>
                    <span className="block text-white/40">{isAr ? 'زمن الاستجابة' : 'Latency'}</span>
                    <span className="font-mono font-bold text-white">{item.vehicleSpecs.latency}</span>
                  </div>
                  <div>
                    <span className="block text-white/40">{isAr ? 'توفير شهري' : 'Reclaimed'}</span>
                    <span className="font-bold text-[#25D366]">{item.metrics.hoursSavedMonthly}</span>
                  </div>
                  <div>
                    <span className="block text-white/40">{isAr ? 'العائد' : 'Est. ROI'}</span>
                    <span className="font-extrabold text-[#f3e5ab]">{item.metrics.roiMultiple}</span>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {item.techStack.slice(0, 3).map((tech, i) => (
                    <span key={i} className="px-2 py-0.5 rounded bg-white/[0.03] text-white/50 text-[10px] font-mono">
                      {tech}
                    </span>
                  ))}
                  {item.techStack.length > 3 && (
                    <span className="px-1.5 py-0.5 text-white/30 text-[10px] font-mono">
                      +{item.techStack.length - 3}
                    </span>
                  )}
                </div>

              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-white/5 flex items-center justify-between gap-3">
                <button
                  onClick={() => handleOpenCase(item)}
                  className="flex-1 py-2.5 px-4 rounded-xl font-semibold text-xs text-white bg-white/5 hover:bg-[#d4af37]/20 hover:text-[#f3e5ab] border border-white/10 hover:border-[#d4af37]/40 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Gauge className="w-3.5 h-3.5 text-[#d4af37]" />
                  <span>{t.exploreSpecs}</span>
                </button>

                <button
                  onClick={() => handleOpenCase(item)}
                  className="py-2.5 px-4 rounded-xl font-bold text-xs text-black bg-gradient-to-r from-[#FFF0CA] via-[#D4AF37] to-[#AA820A] shadow-md hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all flex items-center gap-1 cursor-pointer shrink-0"
                >
                  <Calculator className="w-3.5 h-3.5 text-black" />
                  <span>{t.testDriveCta}</span>
                </button>
              </div>

            </div>
          ))}
        </div>

        {filteredCases.length === 0 && (
          <div className="text-center py-20 luxury-card rounded-3xl border border-white/10">
            <Layers className="w-12 h-12 text-white/20 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-white mb-2">
              {isAr ? 'لم يتم العثور على نتائج مطابقة' : 'No Matching Use Cases Found'}
            </h3>
            <p className="text-xs text-white/50 mb-6">
              {isAr ? 'جرب البحث بكلمة مفتاحية أخرى أو تغيير خيارات التصفية' : 'Try adjusting your search terms or filter criteria'}
            </p>
            <button
              onClick={() => {
                setSelectedIndustry('ALL');
                setSelectedCategory('ALL');
                setSearchQuery('');
              }}
              className="px-5 py-2.5 rounded-xl bg-white/10 text-white text-xs font-semibold hover:bg-white/20 transition-colors"
            >
              {isAr ? 'إعادة ضبط الفلاتر' : 'Reset All Filters'}
            </button>
          </div>
        )}

      </div>

      {/* Detailed Modal: Vehicle Specs & Interactive ROI Simulator */}
      {activeModalCase && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/85 backdrop-blur-xl animate-in fade-in duration-200">
          <div className="relative w-full max-w-4xl bg-[#0f0f15] border border-[#d4af37]/40 rounded-3xl shadow-[0_25px_80px_rgba(0,0,0,0.9)] overflow-hidden my-8">
            
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-[#171720] via-[#1c1a14] to-[#171720] p-6 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-lg bg-[#d4af37]/20 border border-[#d4af37]/30 text-xs font-mono font-bold text-[#f3e5ab]">
                  {activeModalCase.vehicleSpecs.modelClass}
                </span>
                <span className="text-xs text-white/60">
                  {isAr ? activeModalCase.industryAr : activeModalCase.industry} • {activeModalCase.regionalFocus}
                </span>
              </div>

              <button
                onClick={handleCloseModal}
                className="p-1.5 rounded-xl text-white/60 hover:text-white hover:bg-white/10 transition-colors"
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
                <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                  {activeModalCase.summary[language]}
                </p>
              </div>

              {/* Vehicle Technical Specifications Grid */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#d4af37] mb-3 flex items-center gap-2">
                  <Gauge className="w-4 h-4" />
                  <span>{isAr ? 'المواصفات التقنية للمنظومة' : 'Engineering Specifications'}</span>
                </h4>
                
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5">
                    <span className="block text-[10px] uppercase text-white/40">{isAr ? 'سرعة المعالجة' : 'Latency'}</span>
                    <span className="text-sm font-mono font-bold text-white">{activeModalCase.vehicleSpecs.latency}</span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5">
                    <span className="block text-[10px] uppercase text-white/40">{isAr ? 'الطاقة الاستيعابية' : 'Throughput'}</span>
                    <span className="text-sm font-mono font-bold text-white">{activeModalCase.vehicleSpecs.throughput}</span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5">
                    <span className="block text-[10px] uppercase text-white/40">{isAr ? 'مستوى الاستقلالية' : 'Autonomy Level'}</span>
                    <span className="text-sm font-semibold text-[#f3e5ab]">{activeModalCase.vehicleSpecs.autonomyLevel}</span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5">
                    <span className="block text-[10px] uppercase text-white/40">{isAr ? 'زمن النشر' : 'TTV Delivery'}</span>
                    <span className="text-sm font-bold text-[#25D366]">{activeModalCase.metrics.timeToValueDays}</span>
                  </div>
                </div>
              </div>

              {/* Problem vs Solution */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-red-950/20 border border-red-500/20">
                  <span className="block text-xs font-bold text-red-400 mb-1">
                    {isAr ? 'العائق التشغيلي السابق:' : 'The Operational Bottleneck:'}
                  </span>
                  <p className="text-xs text-white/70 leading-relaxed">
                    {activeModalCase.problem[language]}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-green-950/20 border border-green-500/20">
                  <span className="block text-xs font-bold text-green-400 mb-1">
                    {isAr ? 'الحل الهندسي المنفذ:' : 'The Deployed AI Solution:'}
                  </span>
                  <p className="text-xs text-white/70 leading-relaxed">
                    {activeModalCase.solution[language]}
                  </p>
                </div>
              </div>

              {/* Interactive ROI Calculator Simulator ("Test Drive") */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-[#181822] to-[#121218] border border-[#d4af37]/40 shadow-inner space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Calculator className="w-5 h-5 text-[#d4af37]" />
                    <h4 className="text-sm font-bold text-white">
                      {isAr ? 'محاكاة العائد التشغيلي (Test Drive ROI Simulator)' : 'Interactive ROI Test Drive Simulator'}
                    </h4>
                  </div>
                  <span className="text-[11px] font-mono text-[#d4af37] bg-[#d4af37]/10 px-2.5 py-0.5 rounded-md">
                    {activeModalCase.metrics.roiMultiple} Benchmark
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[11px] text-white/60 mb-1">
                      {isAr ? 'عدد موظفي القسم:' : 'Dedicated Staff Count:'} {calcStaff}
                    </label>
                    <input
                      type="range"
                      min={1}
                      max={40}
                      value={calcStaff}
                      onChange={(e) => setCalcStaff(parseInt(e.target.value, 10))}
                      className="w-full accent-[#d4af37] cursor-pointer"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-white/60 mb-1">
                      {isAr ? 'ساعات العمل اليدوي يومياً:' : 'Manual Hours/Day/Staff:'} {calcHours}h
                    </label>
                    <input
                      type="range"
                      min={1}
                      max={8}
                      value={calcHours}
                      onChange={(e) => setCalcHours(parseInt(e.target.value, 10))}
                      className="w-full accent-[#d4af37] cursor-pointer"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-white/60 mb-1">
                      {isAr ? 'متوسط أجر الساعة ($):' : 'Blended Hourly Cost ($):'} ${calcWage}
                    </label>
                    <input
                      type="range"
                      min={5}
                      max={80}
                      step={5}
                      value={calcWage}
                      onChange={(e) => setCalcWage(parseInt(e.target.value, 10))}
                      className="w-full accent-[#d4af37] cursor-pointer"
                    />
                  </div>
                </div>

                {/* Calculation Outputs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/10">
                  <div className="p-3.5 rounded-xl bg-black/40 border border-white/5">
                    <span className="block text-[11px] text-white/50">{isAr ? 'ساعات العمل المحررة شهرياً:' : 'Reclaimed Monthly Capacity:'}</span>
                    <span className="text-xl font-extrabold text-white">
                      {automatedHours.toLocaleString()} {isAr ? 'ساعة/شهرياً' : 'Hours/mo'}
                    </span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-black/40 border border-[#d4af37]/30">
                    <span className="block text-[11px] text-white/50">{isAr ? 'التوفير المالي السنوي المقدر:' : 'Projected Annual Cost Reclaimed:'}</span>
                    <span className="text-xl font-extrabold text-[#f3e5ab]">
                      ${annualSavingsUsd.toLocaleString()} USD
                    </span>
                  </div>
                </div>

              </div>

              {/* Sample 4-Step Workflow */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-white/60 mb-3">
                  {isAr ? 'تسلسل المعالجة الذاتية للوكيل:' : 'Step-by-step Autonomous Workflow:'}
                </h4>
                <div className="space-y-2">
                  {activeModalCase.sampleWorkflow.map((step, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-white/[0.02] border border-white/5 text-xs text-white/80 flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                      <span>{step[language]}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Regional Compliance Seal */}
              <div className="p-3 rounded-xl bg-[#d4af37]/5 border border-[#d4af37]/20 flex items-center gap-3 text-xs text-white/80">
                <ShieldCheck className="w-4 h-4 text-[#d4af37] shrink-0" />
                <span>
                  {isAr ? `معايير الامتثال والربط: ${activeModalCase.vehicleSpecs.compliance}` : `Compliance Standards: ${activeModalCase.vehicleSpecs.compliance}`}
                </span>
              </div>

            </div>

            {/* Modal Footer CTAs */}
            <div className="bg-[#121218] p-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <a
                href={`https://wa.me/201000000000?text=${encodeURIComponent(
                  isAr
                    ? `مرحباً فيلوكس، أود الاستفسار عن حالة استخدام: ${activeModalCase.title.ar}`
                    : `Hello Velox AI, I would like to inquire about: ${activeModalCase.title.en}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-5 py-3 rounded-xl font-semibold text-xs text-white bg-[#25D366]/20 hover:bg-[#25D366]/30 border border-[#25D366]/40 flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4 text-[#25D366]" />
                <span>{isAr ? 'محادثة واتساب عن هذه المنظومة' : 'WhatsApp Inquiry for this Case'}</span>
              </a>

              <button
                onClick={() => {
                  handleCloseModal();
                  onRequestAudit({
                    useCaseTitle: activeModalCase.title[language],
                    industry: activeModalCase.industry,
                  });
                }}
                className="w-full sm:w-auto px-7 py-3 rounded-xl font-bold text-xs sm:text-sm text-black bg-gradient-to-r from-[#FFF0CA] via-[#D4AF37] to-[#AA820A] shadow-lg flex items-center justify-center gap-2 cursor-pointer"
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
