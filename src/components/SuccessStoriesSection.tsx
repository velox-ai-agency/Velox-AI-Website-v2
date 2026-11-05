import React, { useState, useEffect, useRef } from 'react';
import { 
  ChevronRight, 
  ChevronLeft, 
  Quote, 
  TrendingUp, 
  Clock, 
  CheckCircle2, 
  ShieldCheck, 
  ArrowRight, 
  ArrowLeft,
  Building2,
  Sparkles,
  Zap,
  Play,
  Pause
} from 'lucide-react';
import { Language, translations } from '../data/translations';

export interface SuccessStoryItem {
  id: string;
  clientName: { ar: string; en: string };
  clientRole: { ar: string; en: string };
  company: { ar: string; en: string };
  industry: { ar: string; en: string };
  sectorCode: 'manufacturing' | 'ecommerce' | 'finance' | 'healthcare' | 'realestate';
  location: { ar: string; en: string };
  quote: { ar: string; en: string };
  architectureTitle: { ar: string; en: string };
  timeToValue: { ar: string; en: string };
  metrics: Array<{
    value: string | { ar: string; en: string };
    label: { ar: string; en: string };
    highlight?: boolean;
  }>;
  avatarBg: string;
  avatarInitials: string;
}

interface SuccessStoriesSectionProps {
  language: Language;
  onRequestAudit: (prefillData?: any) => void;
  onExploreUseCases?: () => void;
}

export const SuccessStoriesSection: React.FC<SuccessStoriesSectionProps> = ({
  language,
  onRequestAudit,
  onExploreUseCases,
}) => {
  const t = translations[language].successStories;
  const isAr = language === 'ar';

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const stories: SuccessStoryItem[] = [
    {
      id: 'atlas-manufacturing',
      clientName: { ar: 'م. طارق الشناوي', en: 'Eng. Tarek El-Shennawy' },
      clientRole: { ar: 'رئيس العمليات التنفيذية (COO)', en: 'Chief Operating Officer' },
      company: { ar: 'أطلس للصناعات الثقيلة والمسابك', en: 'Atlas Heavy Forge & Industries' },
      industry: { ar: 'التصنيع والإنتاج الثقيل', en: 'Manufacturing & Heavy Industry' },
      sectorCode: 'manufacturing',
      location: { ar: 'المنطقة الصناعية ومرافق التوزيع الكبرى', en: 'Primary Manufacturing & Distribution Hub' },
      architectureTitle: { 
        ar: 'منظومة مزامنة SCADA التنبؤية وجدولة ماكينات الـ ERP', 
        en: 'Predictive IoT SCADA Sync & Autonomous ERP Scheduling' 
      },
      timeToValue: { ar: '34 يوماً من البدء للتشغيل الحي', en: '34 Days to Production Go-Live' },
      quote: {
        ar: 'قبل التعاقد مع فيلوكس، كانت بيانات حساسات الماكينات وأوامر الصيانة الوقائية تُسجل يدوياً عبر ثلاثة أنظمة قديمة. خلال 34 يوماً فقط، أطلقت فيلوكس منظومة وكلاء ذاتية ربطت نظم SCADA مباشرة ببرنامج الـ ERP، مما قلص فترات توقف المصنع غير المخططة بنسبة 42% ووفر أكثر من 380,000 دولار في السنة الأولى.',
        en: 'Before Velox AI, machine telemetry and preventive maintenance workorders were updated by hand across 3 legacy systems. Velox deployed an autonomous agent pipeline in 34 days that synced SCADA sensors directly with our ERP. We eliminated 42% of unplanned downtime and recovered over $380,000 in raw material waste in year one.',
      },
      avatarBg: 'from-[#00d2ff]/20 to-[#0284c7]/30 border-cyan-400/40 text-[#00d2ff]',
      avatarInitials: 'TS',
      metrics: [
        { value: '+$380,000', label: { ar: 'وفر مالي سنوي في الهدر', en: 'Annual Waste Cost Saved' }, highlight: true },
        { value: '-42%', label: { ar: 'تقليص فترات التوقف غير المخطط', en: 'Unplanned Line Downtime' } },
        { value: { ar: '540 ساعة', en: '540 Hours' }, label: { ar: 'ساعات هندسية موفرة شهرياً', en: 'Engineering Hours/Mo Reclaimed' } },
        { value: { ar: '34 يوماً', en: '34 Days' }, label: { ar: 'زمن الإطلاق الكامل (TTV)', en: 'Time-to-Value Delivery' } },
      ],
    },
    {
      id: 'omnicart-ecommerce',
      clientName: { ar: 'أ. ياسمين منصور', en: 'Yasmine Mansoor' },
      clientRole: { ar: 'نائب الرئيس لسلاسل الإمداد وتجربة العملاء', en: 'VP of Supply Chain & CX' },
      company: { ar: 'أومني كارت للتجارة الرقمية', en: 'OmniCart Retail Cloud' },
      industry: { ar: 'التجارة الإلكترونية والتجزئة', en: 'E-commerce & Retail' },
      sectorCode: 'ecommerce',
      location: { ar: 'المستودعات المركزية ومراكز التوزيع', en: 'Fulfillment Centers & Omnichannel Hubs' },
      architectureTitle: { 
        ar: 'وكيل تأكيد طلبات الدفع عند الاستلام وفرز المرتجعات', 
        en: 'Autonomous WhatsApp COD Confirmation & Return Triage' 
      },
      timeToValue: { ar: '28 يوماً للتشغيل عبر 3 دول', en: '28 Days Multi-Country Deployment' },
      quote: {
        ar: 'كانت إدارة 25 ألف طلب يومياً مع متابعة تأكيدات الدفع عند الاستلام ترهق فريق خدمة العملاء لدينا. قامت فيلوكس بهندسة وكيل واتساب ذكي يتقن مختلف اللهجات العربية ولغة العملاء الحية ويفرز طلبات المرتجعات في أقل من 4 ثوانٍ. ارتفعت سرعة حل التذاكر بنسبة 88% مع توفير 620 ساعة عمل شهرياً لفريق العمليات.',
        en: 'Handling 25,000 daily orders with fluctuating cash-on-delivery confirmations was overwhelming our support agents. Velox engineered an autonomous WhatsApp agent with natural Arabic dialect comprehension that verifies deliveries and triages return tickets in under 4 seconds. Our customer resolution speed improved by 88% while saving 620 hours of manual dispatch every month.',
      },
      avatarBg: 'from-[#00d2ff]/20 to-[#1e3a8a]/40 border-cyan-400/40 text-cyan-200',
      avatarInitials: 'YM',
      metrics: [
        { value: { ar: '620 ساعة', en: '620 Hours' }, label: { ar: 'ساعات عمل موفرة شهرياً', en: 'Monthly Hours Reclaimed' }, highlight: true },
        { value: { ar: '< 4 ثوانٍ', en: '< 4 Secs' }, label: { ar: 'زمن استجابة وحل التذاكر', en: 'Instant Resolution Latency' } },
        { value: '+34%', label: { ar: 'ارتفاع معدل تكرار الشراء', en: 'Repeat Order Retention Lift' } },
        { value: '88%', label: { ar: 'تقليص احتكاك المرتجعات', en: 'Return Friction Reduction' } },
      ],
    },
    {
      id: 'apex-fintech',
      clientName: { ar: 'أ. كريم عبد اللطيف', en: 'Karim Abdel-Latif' },
      clientRole: { ar: 'المدير المالي التنفيذي (CFO)', en: 'Chief Financial Officer' },
      company: { ar: 'أبيكس للتقنية المالية والمدفوعات', en: 'Apex FinTech & Regional Billing' },
      industry: { ar: 'الخدمات المالية والمدفوعات', en: 'Finance & FinTech' },
      sectorCode: 'finance',
      location: { ar: 'القطاع المالي والمصرفي الإقليمي', en: 'Enterprise Financial Operations' },
      architectureTitle: { 
        ar: 'محرك الفوترة الإلكترونية والمطابقة البنكية الذاتية (ZATCA & ETA)', 
        en: 'Autonomous Fiscal Tax & Multi-Bank Reconciliation Engine' 
      },
      timeToValue: { ar: '30 يوماً للمطابقة التامة', en: '30 Days to Zero-Drift Auditing' },
      quote: {
        ar: 'كان إصدار وتدقيق آلاف الفواتير الإلكترونية المتوافقة مع الأطر الضريبية والتنظيمية كابوساً تشغيلياً مستمراً. نشرت فيلوكس وكيلاً محاسبياً ذكياً يطابق ويوثق آلاف الفواتير فورياً بصفر تدخل بشري، مما منحنا امتثالاً ضريبياً بنسبة 100% وعائداً تشغيلياً بلغ 4.6x في غضون 4 أشهر.',
        en: 'Generating and validating thousands of e-invoices across strict enterprise tax portals was a recurring compliance nightmare. Velox AI deployed an algorithmic reconciliation agent with zero human intervention. We attained 100% compliant e-invoicing with zero penalty risks and a 4.6x ROI on our automation investment within 4 months.',
      },
      avatarBg: 'from-[#10b981]/20 to-[#00d2ff]/20 border-emerald-400/40 text-[#10b981]',
      avatarInitials: 'KA',
      metrics: [
        { value: '4.6x ROI', label: { ar: 'عائد الاستثمار خلال 4 أشهر', en: 'Measured ROI in 4 Months' }, highlight: true },
        { value: '100%', label: { ar: 'مطابقة ضريبية ومعايير ZATCA', en: 'Tax & Fiscal Compliance' } },
        { value: { ar: '0.2 ثانية', en: '0.2 Secs' }, label: { ar: 'زمن تدقيق القيود المحاسبية', en: 'Audit Verification Latency' } },
        { value: '$210,000', label: { ar: 'وفر سنوي في تكاليف التدقيق', en: 'Annual Audit Expenses Saved' } },
      ],
    },
    {
      id: 'alamal-healthcare',
      clientName: { ar: 'د. حازم بدوي', en: 'Dr. Hazem Badawi' },
      clientRole: { ar: 'المدير الطبي التنفيذي ورئيس الجودة', en: 'Chief Medical Officer' },
      company: { ar: 'شبكة مستشفيات الأمل التخصصية', en: 'Al-Amal Specialized Healthcare' },
      industry: { ar: 'الرعاية الصحية والمستشفيات', en: 'Healthcare & Hospitals' },
      sectorCode: 'healthcare',
      location: { ar: 'المجمعات الطبية والمستشفيات التخصصية', en: 'Multi-Center Hospital Network' },
      architectureTitle: { 
        ar: 'وكيل فرز الموافقات الطبية وترميز ICD-10 الذاتي', 
        en: 'Autonomous ICD-10 Triage & Insurance Pre-Auth Engine' 
      },
      timeToValue: { ar: '32 يوماً للربط مع 7 شركات تأمين', en: '32 Days to 7 Insurer Integrations' },
      quote: {
        ar: 'كانت الموافقات المسبقة للتأمين الطبي تستغرق بين 24 إلى 48 ساعة من المكالمات والمعاملات الورقية. منظومة فيلوكس الذكية تفحص التقارير الطبية وتستخرج أكواد ICD-10 وترسل طلبات الموافقة لشركات التأمين في أقل من 3 دقائق بدقة بلغت 99.4%، مما وفر ساعات العمل الإدارية للأطباء.',
        en: 'Patient insurance pre-approvals used to take 24 to 48 hours of phone calls and faxed forms. The Velox AI triage agent parses clinical notes, maps ICD-10 diagnostic codes, and secures portal pre-authorizations in under 3 minutes with 99.4% approval accuracy, freeing our medical staff for actual care.',
      },
      avatarBg: 'from-[#0284c7]/20 to-[#00d2ff]/30 border-cyan-400/40 text-cyan-200',
      avatarInitials: 'HB',
      metrics: [
        { value: { ar: '< 3 دقائق', en: '< 3 Mins' }, label: { ar: 'وقت صدور موافقة التأمين الطبي', en: 'Insurance Pre-Auth Latency' }, highlight: true },
        { value: '99.4%', label: { ar: 'دقة المطابقة والترميز الطبي', en: 'First-Pass Approval Rate' } },
        { value: '-78%', label: { ar: 'تقليص زمن انتظار المرضى', en: 'Patient Wait-Time Drop' } },
        { value: { ar: '410 ساعة', en: '410 Hours' }, label: { ar: 'ساعات طاقم طبي موفرة شهرياً', en: 'Clinical Hours Saved/Mo' } },
      ],
    },
    {
      id: 'elysian-realestate',
      clientName: { ar: 'أ. سارة الكواري', en: 'Sarah Al-Kuwari' },
      clientRole: { ar: 'رئيسة قسم الوساطة الفاخرة والاستثمار', en: 'Head of Prime Brokerage' },
      company: { ar: 'إليسيان كابيتال للتطوير العقاري', en: 'Elysian Capital & Property Partners' },
      industry: { ar: 'العقارات الفاخرة والاستثمار', en: 'Luxury Real Estate & Investments' },
      sectorCode: 'realestate',
      location: { ar: 'المحفظة العقارية والمشاريع الاستثمارية الفاخرة', en: 'Prime Commercial & Luxury Residential Assets' },
      architectureTitle: { 
        ar: 'مستشار كبار العملاء لتأهيل المشترين وحجز الجولات 24/7', 
        en: 'Autonomous VIP WhatsApp Buyer Concierge & Tour Scheduler' 
      },
      timeToValue: { ar: '21 يوماً لإطلاق المنظومة بالكامل', en: '21 Days Rapid Go-Live' },
      quote: {
        ar: 'صممت فيلوكس مستشاراً ذكياً متعدد اللغات يتواصل مع كبار المستثمرين العقاريين عبر الواتساب على مدار الساعة، ويفرز الميزانيات ويحجز الجولات الخاصة فورياً. أسهمت المنظومة في إتمام 3 صفقات حصرية كبرى في الربع الأول بعائد استثماري غير مسبوق بلغ 7.2x.',
        en: 'Velox built an autonomous multilingual concierge that qualifies high-net-worth real estate buyers 24/7 over WhatsApp, verifying investment budgets and scheduling private walkthroughs. We closed 3 additional off-market transactions in Q1 alone, delivering an unprecedented 7.2x return on investment.',
      },
      avatarBg: 'from-[#00d2ff]/20 to-[#38bdf8]/30 border-cyan-400/40 text-[#00d2ff]',
      avatarInitials: 'SK',
      metrics: [
        { value: '7.2x ROI', label: { ar: 'عائد الاستثمار في الربع الأول', en: 'Attributed Q1 ROI' }, highlight: true },
        { value: '24/7', label: { ar: 'تأهيل فوري لكبار المستثمرين', en: 'HNW Instant Triage' } },
        { value: '+180%', label: { ar: 'زيادة في المعاينات المؤهلة', en: 'Qualified Private Tours' } },
        { value: '$1.4M', label: { ar: 'حجم صفقات مغلقة معززة بالذكاء', en: 'Direct Deal Volume Driven' } },
      ],
    },
  ];

  const currentStory = stories[currentIndex];

  // Auto carousel effect
  useEffect(() => {
    if (isPaused) return;

    timerRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % stories.length);
    }, 8000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, stories.length]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % stories.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + stories.length) % stories.length);
  };

  return (
    <section 
      id="success-stories"
      className="py-20 sm:py-28 bg-[var(--theme-bg-main)] border-t border-cyan-500/10 relative overflow-hidden transition-colors duration-300"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background ambient lighting with organic drift */}
      <div className="absolute top-1/3 -left-40 w-[600px] h-[350px] bg-cyan-500/8 rounded-full blur-[160px] pointer-events-none animate-ambient-drift"></div>
      <div className="absolute bottom-10 -right-40 w-[600px] h-[350px] bg-blue-600/8 rounded-full blur-[160px] pointer-events-none animate-ambient-drift" style={{ animationDelay: '4s' }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-3xl">
            {/* Clean unboxed text kicker without pill boxes */}
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#00d2ff] mb-2 font-bold">
              <Sparkles className="w-4 h-4 text-[#00d2ff]" />
              <span>{t.kicker}</span>
              <span className="opacity-40" aria-hidden="true">·</span>
              <span className="text-slate-400 font-normal">
                {isAr ? 'عائد استثماري مثبت' : 'Verifiable Client ROI'}
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
              {t.title}
            </h2>

            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              {t.subtitle}
            </p>
          </div>

          {/* Navigation Controls & Carousel Status */}
          <div className="flex items-center gap-3 self-start md:self-auto shrink-0">
            {/* Pause / Play Indicator */}
            <button
              onClick={() => setIsPaused(!isPaused)}
              className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-400 hover:text-white text-xs transition-colors cursor-pointer"
              title={isPaused ? 'Resume auto-play' : 'Pause auto-play'}
              aria-label={isPaused ? 'Resume auto-play' : 'Pause auto-play'}
            >
              {isPaused ? <Play className="w-4 h-4 text-cyan-300" /> : <Pause className="w-4 h-4" />}
            </button>

            {/* Slide Count */}
            <span className="text-xs font-mono text-slate-400 px-2">
              <span className="text-[#00d2ff] font-bold">0{currentIndex + 1}</span> / 0{stories.length}
            </span>

            {/* Previous Button */}
            <button
              onClick={handlePrev}
              className="p-3 rounded-xl bg-[#0a1424] hover:bg-[#0e1d35] border border-cyan-500/20 hover:border-cyan-400/60 text-white transition-all duration-200 cursor-pointer shadow-md hover:shadow-[0_0_15px_rgba(0,210,255,0.25)]"
              aria-label="Previous Success Story"
            >
              {isAr ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
            </button>

            {/* Next Button */}
            <button
              onClick={handleNext}
              className="p-3 rounded-xl bg-[#0a1424] hover:bg-[#0e1d35] border border-cyan-500/20 hover:border-cyan-400/60 text-white transition-all duration-200 cursor-pointer shadow-md hover:shadow-[0_0_15px_rgba(0,210,255,0.25)]"
              aria-label="Next Success Story"
            >
              {isAr ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Story Selector Tabs (Executive Segmented Bar) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 mb-8">
          {stories.map((item, idx) => {
            const isActive = idx === currentIndex;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentIndex(idx)}
                className={`text-left rtl:text-right p-3.5 rounded-xl border transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                  isActive
                    ? 'bg-[#0c182c] border-[#00d2ff] shadow-[0_0_20px_rgba(0,210,255,0.2)]'
                    : 'bg-[#08101c]/70 border-cyan-500/10 hover:border-cyan-500/30 text-slate-400 hover:text-white'
                }`}
              >
                <div className="flex items-center justify-between gap-1 mb-1">
                  <span className={`text-[10px] font-mono uppercase tracking-wider ${isActive ? 'text-[#00d2ff] font-bold' : 'text-slate-400'}`}>
                    {item.industry[language]}
                  </span>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#00d2ff] animate-ping shrink-0"></span>}
                </div>
                <div className={`text-xs font-bold truncate ${isActive ? 'text-white' : 'text-slate-300'}`}>
                  {item.company[language]}
                </div>
              </button>
            );
          })}
        </div>

        {/* Main Success Story Showcase Card */}
        <div className="relative rounded-3xl bg-gradient-to-br from-[#0c182c] via-[#091322] to-[#060a12] border border-cyan-500/30 shadow-[0_0_60px_rgba(0,210,255,0.15)] p-6 sm:p-10 lg:p-12 overflow-hidden transition-all duration-500">
          
          {/* Top auto-rotation slide progress bar */}
          <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-white/5 overflow-hidden">
            <div 
              key={`${currentIndex}-${isPaused}`}
              className={`h-full bg-gradient-to-r from-transparent via-[#00d2ff] to-[#38bdf8] shadow-[0_0_10px_#00d2ff] ${
                isPaused ? 'w-full opacity-30' : 'animate-carousel-timer'
              }`}
            />
          </div>

          {/* Subtle watermark quote icon in background */}
          <Quote className="absolute -top-4 -right-4 rtl:-left-4 rtl:right-auto w-36 h-36 text-cyan-400/[0.04] pointer-events-none" />

          <div 
            key={currentStory.id}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center animate-in fade-in slide-in-from-bottom-2 duration-500 ease-out"
          >
            
            {/* Left 7 Columns: Client Profile, Testimonial Quote, Deployed Architecture */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Architecture & Delivery Specs (Clean Unboxed) */}
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-cyan-300">
                <span className="font-bold text-[#00d2ff]">{currentStory.industry[language]}</span>
                <span className="opacity-40" aria-hidden="true">·</span>
                <span className="text-slate-300">{currentStory.location[language]}</span>
                <span className="opacity-40" aria-hidden="true">·</span>
                <span className="text-[#25D366]">{currentStory.timeToValue[language]}</span>
              </div>

              {/* The Testimonial Quote */}
              <blockquote className="text-lg sm:text-xl lg:text-2xl text-slate-100 font-medium leading-relaxed tracking-tight relative">
                <span className="text-[#00d2ff] font-serif text-3xl sm:text-4xl inline-block mr-1 rtl:ml-1 rtl:mr-0 leading-none">“</span>
                {currentStory.quote[language]}
                <span className="text-[#00d2ff] font-serif text-3xl sm:text-4xl inline-block ml-1 rtl:mr-1 rtl:ml-0 leading-none">”</span>
              </blockquote>

              {/* Deployed Architecture Kicker */}
              <div className="p-4 rounded-2xl bg-white/[0.02] border border-cyan-500/15 flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-[#00d2ff] shrink-0 mt-0.5">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300 block mb-0.5">
                    {isAr ? 'المنظومة المنفذة والمعتمدة:' : 'DEPLOYED & AUDITED ARCHITECTURE:'}
                  </span>
                  <div className="text-xs sm:text-sm font-semibold text-white">
                    {currentStory.architectureTitle[language]}
                  </div>
                </div>
              </div>

              {/* Executive Client Credential */}
              <div className="flex items-center gap-4 pt-2">
                {/* Monogram / Avatar badge */}
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br border flex items-center justify-center font-mono font-black text-lg shrink-0 shadow-lg ${currentStory.avatarBg}`}>
                  {currentStory.avatarInitials}
                </div>

                <div>
                  <h4 className="text-base sm:text-lg font-bold text-white leading-tight">
                    {currentStory.clientName[language]}
                  </h4>
                  <div className="text-xs text-cyan-300 font-medium">
                    {currentStory.clientRole[language]}
                  </div>
                  <div className="text-xs text-slate-400 font-mono mt-0.5">
                    {currentStory.company[language]}
                  </div>
                </div>
              </div>

            </div>

            {/* Right 5 Columns: Hard Business Metrics Grid & Immediate CTA */}
            <div className="lg:col-span-5 space-y-6">
              
              <div className="p-6 sm:p-7 rounded-2xl bg-[#070e1a]/90 border border-cyan-500/25 shadow-xl space-y-6">
                
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="text-xs font-mono uppercase tracking-wider text-slate-300 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-[#00d2ff]" />
                    <span>{t.verifiedResults}</span>
                  </span>
                  <span className="text-[10px] font-mono text-[#25D366] bg-[#25D366]/10 px-2 py-0.5 rounded border border-[#25D366]/20 font-semibold">
                    {isAr ? 'موثق 100%' : '100% Audited'}
                  </span>
                </div>

                {/* Specific 4-Metric Grid */}
                <div className="grid grid-cols-2 gap-4">
                  {currentStory.metrics.map((metric, mIdx) => (
                    <div 
                      key={mIdx}
                      className={`p-4 rounded-xl border transition-all ${
                        metric.highlight 
                          ? 'bg-cyan-500/10 border-cyan-400/40 shadow-[0_0_15px_rgba(0,210,255,0.15)]' 
                          : 'bg-white/[0.02] border-white/5'
                      }`}
                    >
                      <div className={`text-2xl sm:text-3xl font-black font-mono tracking-tight mb-1 ${
                        metric.highlight ? 'text-[#00d2ff]' : 'text-white'
                      }`}>
                        {typeof metric.value === 'string' ? metric.value : metric.value[language]}
                      </div>
                      <div className="text-xs text-slate-300 leading-snug">
                        {metric.label[language]}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Story Action CTAs */}
                <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                  <button
                    onClick={() => onRequestAudit({
                      companyName: currentStory.company[language],
                      industry: currentStory.industry[language],
                    })}
                    className="w-full sm:w-auto flex-1 px-6 py-3 rounded-xl font-bold text-xs sm:text-sm text-white bg-gradient-to-r from-[#00d2ff] via-[#0284c7] to-[#1e3a8a] shadow-[0_0_20px_rgba(0,210,255,0.35)] hover:shadow-[0_0_30px_rgba(0,210,255,0.55)] flex items-center justify-center gap-2 cursor-pointer transition-all transform hover:-translate-y-0.5"
                  >
                    <Zap className="w-4 h-4 text-white" />
                    <span>{t.requestSimilar}</span>
                    {isAr ? <ArrowLeft className="w-4 h-4 text-white" /> : <ArrowRight className="w-4 h-4 text-white" />}
                  </button>

                  {onExploreUseCases && (
                    <button
                      onClick={onExploreUseCases}
                      className="w-full sm:w-auto px-4 py-3 rounded-xl text-xs font-semibold text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-colors cursor-pointer text-center"
                    >
                      {t.viewCaseStudy}
                    </button>
                  )}
                </div>

              </div>

            </div>

          </div>

        </div>

        {/* Carousel Progress Dots & Auto-Timer Bar */}
        <div className="mt-8 flex items-center justify-center gap-2">
          {stories.map((_, dotIdx) => {
            const isCurrent = dotIdx === currentIndex;
            return (
              <button
                key={dotIdx}
                onClick={() => setCurrentIndex(dotIdx)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  isCurrent 
                    ? 'w-10 bg-[#00d2ff] shadow-[0_0_12px_rgba(0,210,255,0.6)]' 
                    : 'w-2 bg-white/20 hover:bg-white/40'
                }`}
                aria-label={`Show success story ${dotIdx + 1} of ${stories.length}`}
                aria-current={isCurrent ? 'true' : undefined}
              />
            );
          })}
        </div>

      </div>
    </section>
  );
};
