import React, { useState, useMemo } from 'react';
import { 
  ChevronDown, 
  HelpCircle, 
  Search, 
  Clock, 
  Database, 
  ShieldCheck, 
  TrendingUp, 
  CheckCircle2, 
  MessageSquare, 
  FileSearch, 
  ArrowRight, 
  ArrowLeft,
  X,
  Layers,
  Sparkles
} from 'lucide-react';
import { Language, translations } from '../data/translations';

export type FaqCategory = 'all' | 'timelines' | 'integrations' | 'security' | 'roi' | 'support';

export interface FaqItem {
  id: string;
  category: 'timelines' | 'integrations' | 'security' | 'roi' | 'support';
  question: { ar: string; en: string };
  answer: { ar: string; en: string };
  highlights?: Array<{ ar: string; en: string }>;
}

interface FaqSectionProps {
  language: Language;
  onRequestAudit: () => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ language, onRequestAudit }) => {
  const t = translations[language].faq;
  const isAr = language === 'ar';

  const [activeCategory, setActiveCategory] = useState<FaqCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({
    'timeline-guarantee': true, // Open first question by default
  });

  const faqs: FaqItem[] = [
    {
      id: 'timeline-guarantee',
      category: 'timelines',
      question: {
        ar: 'كيف تضمن فيلوكس إطلاق أنظمة الأتمتة خلال 30 إلى 45 يوماً دون تعطيل سير العمل الحالي؟',
        en: 'How does Velox AI guarantee production deployment in 30 to 45 days without disrupting operations?',
      },
      answer: {
        ar: 'نعتمد منهجية هندسية رشيقة ومرحلية مقسمة بدقة: الأسبوع الأول مخصص للتدقيق التشخيصي ورسم معمارية الوكلاء؛ الأسبوعان الثاني والثالث لبناء واجهات الربط (API) والبيئة التجريبية المعزولة (Sandbox)؛ الأسبوع الرابع للتشغيل الموازي واختبارات الجودة وضبط تدخل العنصر البشري؛ والأسبوع الخامس للإطلاق الإنتاجي وتدريب الفريق. هذه المنهجية تضمن استمرار أعمالك الحالية بنسبة 100% دون أي توقف أو مخاطر.',
        en: 'We execute a staged 4-phase agile delivery framework: Week 1 is technical scoping and architecture mapping; Weeks 2-3 are dedicated to sandbox development and secure API connectors; Week 4 runs in parallel shadow mode for edge-case calibration; and Week 5 delivers live production go-live and team enablement. Because we deploy parallel agent pipelines, your core operations experience zero downtime and zero business disruption.',
      },
      highlights: [
        { ar: 'الأسبوع 1: تدقيق فني ومعمارية', en: 'Week 1: Scoping & Architecture' },
        { ar: 'الأسابيع 2-3: بناء وتكامل Sandbox', en: 'Weeks 2-3: Sandbox & API Connectors' },
        { ar: 'الأسبوع 4: تشغيل موازي واختبارات دقة', en: 'Week 4: Shadow Mode Calibration' },
        { ar: 'الأسبوع 5: إطلاق إنتاجي فوري', en: 'Week 5: Production Go-Live' },
      ],
    },
    {
      id: 'legacy-integrations',
      category: 'integrations',
      question: {
        ar: 'ما هي الأنظمة وقواعد البيانات والـ ERP التي يمكن لمنظومات فيلوكس الربط معها؟',
        en: 'What ERPs, databases, and enterprise systems can Velox AI connect with?',
      },
      answer: {
        ar: 'تتكامل منظوماتنا مباشرة مع أنظمة تخطيط الموارد الكبرى مثل Odoo وSAP وOracle وMicrosoft Dynamics وSalesforce وZoho، بالإضافة إلى قواعد البيانات العلائقية (PostgreSQL, SQL Server, Oracle) وأنظمة المحاسبة والمخازن المخصصة. كما نمتلك ربطاً معتمداً مع WhatsApp Business Cloud API والبريد الإلكتروني المؤسسي ومنظومات الفاتورة الإلكترونية عبر APIs آمنة وWebhooks لحظية.',
        en: 'Our autonomous agents integrate directly into major enterprise ERPs including Odoo, SAP, Oracle, Microsoft Dynamics, Salesforce, and Zoho, as well as relational database clusters (PostgreSQL, MS SQL, Oracle) and custom in-house software. Furthermore, we maintain direct enterprise connectors for Meta WhatsApp Business Cloud API, corporate email servers, and fiscal tax gateways via hardened REST/GraphQL endpoints and real-time webhooks.',
      },
      highlights: [
        { ar: 'دعم كامل لـ Odoo, SAP, Oracle', en: 'Certified Odoo, SAP, Oracle Integrations' },
        { ar: 'بوابات WhatsApp Cloud API المعتمدة', en: 'Official WhatsApp Business Cloud API' },
        { ar: 'تكامل مباشر مع قواعد البيانات الداخلية', en: 'Direct Internal DB Connectors & SQL' },
      ],
    },
    {
      id: 'data-security-sovereignty',
      category: 'security',
      question: {
        ar: 'أين تُعالج بيانات الشركة وكيف يتم ضمان الامتثال لقوانين حماية البيانات في مصر والخليج؟',
        en: 'Where is enterprise data processed and how do you ensure regional data sovereignty compliance?',
      },
      answer: {
        ar: 'نلتزم بأعلى معايير سيادة البيانات وحمايتها. نوفر خيارات استضافة سحابية معزولة داخل نطاقك الجغرافي (مثل مراكز بيانات Google Cloud بالشرق الأوسط أو الخوادم المحلية للشركة On-Premise). بيانات شركتك وسجلات عملائك مشفرة بتشفير AES-256 أثناء النقل والتخزين، ولا تُستخدم إطلاقاً لتدريب أي نماذج عامة، بما يضمن الامتثال التام لقانون حماية البيانات الشخصية المصري (رقم 151 لسنة 2020) ولوائح الهيئة الوطنية للأمن السيبراني بالسعودية (NCA) وقوانين الإمارات.',
        en: 'Data security and regional sovereignty are central to every Velox architecture. We deploy isolated, client-dedicated Virtual Private Clouds (VPCs) hosted in regional Middle East data centers or directly on your on-premise infrastructure. All proprietary data is encrypted at rest (AES-256) and in transit (TLS 1.3), and customer data is strictly segregated and never used to train external public foundation models. We are fully aligned with Egypt PDPL (Law 151/2020), Saudi NCA guidelines, and UAE data protection laws.',
      },
      highlights: [
        { ar: 'تشفير شامل AES-256 وTLS 1.3', en: 'AES-256 & TLS 1.3 Enterprise Encryption' },
        { ar: 'امتثال لقوانين حماية البيانات بمصر والخليج', en: 'Aligned with Egypt PDPL & Saudi NCA' },
        { ar: 'عدم استخدام البيانات لتدريب نماذج عامة', en: 'Zero Training on Proprietary Data' },
      ],
    },
    {
      id: 'pricing-and-audit',
      category: 'roi',
      question: {
        ar: 'كيف يُحسب تسعير خدمات الأتمتة وما الذي يتضمنه التدقيق الهندسي المجاني؟',
        en: 'How does pricing work, and what is included in the Free Automation Feasibility Audit?',
      },
      answer: {
        ar: 'نعتمد نموذج تسعير هندسي واضح ومبني على نطاق المشروع: رسوم تنفيذ محددة للمرحلة الأولى (30 إلى 45 يوماً) تغطي التصميم والربط والتشغيل، مع خيار اتفاقية صيانة وتشغيل شهرية (SLA). تدقيق الأتمتة المجاني يتضمن جلسة دراسة تشخيصية مع مهندس حلول، وتحليل الساعات المهدورة شهرياً، وخارطة طريق للبنية المقترحة مع حساب دقيق للعائد على الاستثمار المتوقع. تسترد معظم الشركات استثمارها كاملاً خلال 60 إلى 90 يوماً من الإطلاق.',
        en: 'We price projects transparently based on architectural complexity and scope: a fixed-fee milestone deployment sprint (30 to 45 days) covering architecture, integration, and go-live, followed by an optional monthly SLA management tier. The Free Feasibility Audit provides a diagnostic review with a solutions architect, an audit of monthly hours recoverable, a tailored system blueprint, and realistic ROI metrics. Most enterprise clients break even on their investment within 60 to 90 days.',
      },
      highlights: [
        { ar: 'تسعير ثابت ومحدد للمشروع', en: 'Transparent Fixed-Fee Milestone Sprints' },
        { ar: 'تدقيق هندسي مجاني دون التزام', en: '100% Free Technical Feasibility Audit' },
        { ar: 'استرداد الاستثمار خلال 60-90 يوماً', en: 'Typical Payback Window: 60-90 Days' },
      ],
    },
    {
      id: 'human-in-the-loop',
      category: 'support',
      question: {
        ar: 'ماذا يحدث إذا واجه الوكيل الذكي حالة غير واضحة؟ وكيف تضمنون دقة تفوق 99%؟',
        en: 'How do autonomous agents handle edge cases, and how is 99%+ operational accuracy guaranteed?',
      },
      answer: {
        ar: 'تعمل منظوماتنا بنظام الاستقلالية المنضبطة (Deterministic Autonomy) المزود بآلية التحويل التلقائي للعنصر البشري (Human-in-the-Loop). عند انخفاض نسبة ثقة النموذج عن الحد المعياري المحدد مسبقاً (مثلاً 98.5%)، يُحوّل الوكيل المعاملة فوراً إلى الموظف المختص مع ملخص ذكي وخيارات معالجة مقترحة، مع تسجيل الحالة لإعادة معايرة النموذج دورياً.',
        en: 'Our agents operate under deterministic autonomy with a fail-safe Human-in-the-Loop (HITL) protocol. Whenever model inference confidence falls below your designated threshold (e.g. 98.5%), the transaction or conversation is instantly escalated to your team with an executive summary and suggested resolution actions. This prevents hallucinations and guarantees strict operational precision.',
      },
      highlights: [
        { ar: 'تحويل آلي ذكي عند انخفاض الثقة', en: 'Deterministic Confidence Thresholds' },
        { ar: 'إشراف بشري فوري مع ملخص مسار', en: 'Instant Escalation with Pre-Drafted Actions' },
        { ar: 'منع تام للهلاوس في القرارات الحساسة', en: 'Zero Hallucinations in Critical Workflows' },
      ],
    },
    {
      id: 'tax-zatca-compliance',
      category: 'integrations',
      question: {
        ar: 'هل تدعم المنظومات الربط مع الفاتورة الإلكترونية المصرية وهيئة الزكاة السعودية (ZATCA)؟',
        en: 'Do your pipelines integrate with Egyptian ETA and Saudi ZATCA Phase 2 e-invoicing portals?',
      },
      answer: {
        ar: 'نعم، نمتلك معمارية متخصصة ومجربة للتكامل الفوري مع متطلبات منظومة الفاتورة الإلكترونية بمصلحة الضرائب المصرية (ETA API) والمرحلة الثانية (مرحلة الربط والتكامل) لهيئة الزكاة والضريبة والجمارك السعودية (ZATCA Phase 2)، بما يشمل توليد وتوقيع ملفات XML/UBL وتشفير الأختام الرقمية (CSID) وإلغاء أخطاء المطابقة المحاسبية كلياً.',
        en: 'Yes. We have certified, battle-tested integration connectors for both the Egyptian Tax Authority (ETA) e-invoicing portal and Saudi ZATCA Phase 2 compliance. Our systems handle automated XML/UBL schema transformation, Cryptographic Stamp Identifier (CSID) validation, QR code encoding, and real-time ledger error auditing, eliminating reconciliation drift and tax audit penalties.',
      },
      highlights: [
        { ar: 'مطابقة تامة لمتطلبات ZATCA Phase 2', en: 'Certified ZATCA Phase 2 XML/UBL' },
        { ar: 'ربط مباشر مع مصلحة الضرائب المصرية (ETA)', en: 'Direct Egyptian Tax Authority API Sync' },
        { ar: 'صفر أخطاء مطابقة أو غرامات تأخير', en: 'Zero Ledger Drift & Penalty Avoidance' },
      ],
    },
    {
      id: 'ongoing-sla-support',
      category: 'support',
      question: {
        ar: 'ما نوع الدعم الفني وتحديثات النماذج المقدمة بعد انتهاء مرحلة التسليم؟',
        en: 'What ongoing support, model retraining, and SLAs are provided after initial go-live?',
      },
      answer: {
        ar: 'يحصل كل مشروع على فترة ضمان وتشغيل فائق العناية (Hypercare) لمدة 30 يوماً بعد الإطلاق. بعدها، نوفر اتفاقيات مستوى خدمة (SLA) مؤسسية تتضمن ضمان جاهزية النظام بنسبة 99.9%، واستجابة للطوارئ خلال 15 دقيقة، ومراقبة مستمرة للتكاملات السحابية عند تحديث البرمجيات، بالإضافة إلى إعادة تدريب وضبط دوري للوكلاء مع كل تحديث في سياسات الشركة.',
        en: 'Every deployment is backed by 30 days of comprehensive hypercare warranty. Clients then have access to our Enterprise SLA tiers featuring a 99.9% system availability guarantee, sub-15-minute response times for critical anomalies, automated webhook maintenance during third-party software updates, and quarterly model fine-tuning on new corporate knowledge bases.',
      },
      highlights: [
        { ar: 'ضمان تشغيلي شامل لمدة 30 يوماً', en: '30-Day Post-Launch Hypercare Warranty' },
        { ar: 'اتفاقية مستوى خدمة 99.9% SLA', en: '99.9% Production Uptime SLA' },
        { ar: 'إعادة ضبط دوري للنماذج والبيانات', en: 'Quarterly Knowledge Base Re-Alignment' },
      ],
    },
    {
      id: 'team-preparation',
      category: 'timelines',
      question: {
        ar: 'ما هي المتطلبات والمعلومات التي يحتاجها مهندسو فيلوكس من فريقنا للبدء؟',
        en: 'What preparation and technical resources are required from our team to begin?',
      },
      answer: {
        ar: 'لا نثقل كاهل فريقك التقني بأي أعباء. كل ما نحتاجه في البداية هو جلسة استكشافية مدتها 45 دقيقة مع مدير العمليات أو رئيس القسم المختص، لتحديد المدخلات والمخرجات ونقاط الاختناق الحالية وصلاحيات الربط التجريبي (Sandbox Credentials). يتولى فريق مهندسي فيلوكس كامل مهام البرمجة والربط والأمن والاختبار والتوثيق.',
        en: 'We impose virtually zero technical burden on your existing engineering team. To kick off, we only require a 45-minute discovery session with your department or operations lead to understand current manual touchpoints, data sources, and sandbox access credentials. Velox engineers handle 100% of the architectural design, integration coding, security auditing, and staff documentation.',
      },
      highlights: [
        { ar: 'جلسة استكشافية واحدة لمدة 45 دقيقة', en: 'Single 45-Minute Discovery Session' },
        { ar: 'صفر عبء برمجي على فريقك الداخلي', en: 'Zero Technical Overhead for Internal IT' },
        { ar: 'توثيق شامل وتدريب كامل للفرق', en: 'Complete Documentation & Team Enablement' },
      ],
    },
  ];

  // Filter FAQs by Category and Search Query
  const filteredFaqs = useMemo(() => {
    return faqs.filter((item) => {
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
      if (!matchesCategory) return false;

      if (!searchQuery.trim()) return true;

      const q = searchQuery.toLowerCase();
      const questionText = (item.question[language] || '').toLowerCase();
      const answerText = (item.answer[language] || '').toLowerCase();

      return questionText.includes(q) || answerText.includes(q);
    });
  }, [faqs, activeCategory, searchQuery, language]);

  const toggleFaq = (id: string) => {
    setOpenIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleExpandAll = () => {
    const allOpen: Record<string, boolean> = {};
    filteredFaqs.forEach((item) => {
      allOpen[item.id] = true;
    });
    setOpenIds(allOpen);
  };

  const handleCollapseAll = () => {
    setOpenIds({});
  };

  return (
    <section 
      id="faq-section"
      className="py-20 sm:py-28 bg-[var(--theme-bg-main)] border-t border-cyan-500/10 relative overflow-hidden transition-colors duration-300"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[350px] bg-cyan-500/5 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-10 left-0 w-[500px] h-[350px] bg-blue-600/5 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          {/* Clean unboxed text kicker */}
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#00d2ff] mb-3 font-bold">
            <HelpCircle className="w-4 h-4 text-[#00d2ff]" />
            <span>{t.kicker}</span>
            <span className="opacity-40" aria-hidden="true">·</span>
            <span className="text-slate-400 font-normal">
              {isAr ? 'شفافية هندسية كاملة' : 'Transparent Engineering Answers'}
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-4">
            {t.title}
          </h2>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Search Bar & Category Controls */}
        <div className="space-y-4 mb-10">
          
          {/* Interactive Search Input */}
          <div className="relative max-w-2xl mx-auto">
            <Search className={`absolute top-3.5 ${isAr ? 'right-4' : 'left-4'} w-4 h-4 text-cyan-400/70`} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className={`w-full bg-[#0a1220] border border-cyan-500/20 focus:border-[#00d2ff] rounded-2xl py-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-[#00d2ff] transition-all shadow-lg ${
                isAr ? 'pr-11 pl-10' : 'pl-11 pr-10'
              }`}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className={`absolute top-3.5 ${isAr ? 'left-4' : 'right-4'} text-slate-400 hover:text-white text-xs`}
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Segmented Category Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer ${
                activeCategory === 'all'
                  ? 'bg-gradient-to-r from-[#00d2ff] to-[#0284c7] text-white shadow-[0_0_15px_rgba(0,210,255,0.35)]'
                  : 'bg-white/[0.03] text-slate-300 hover:text-white hover:bg-white/10 border border-white/5'
              }`}
            >
              {t.allCategories}
            </button>

            <button
              onClick={() => setActiveCategory('timelines')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer ${
                activeCategory === 'timelines'
                  ? 'bg-gradient-to-r from-[#00d2ff] to-[#0284c7] text-white shadow-[0_0_15px_rgba(0,210,255,0.35)]'
                  : 'bg-white/[0.03] text-slate-300 hover:text-white hover:bg-white/10 border border-white/5'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              <span>{t.categories.timelines}</span>
            </button>

            <button
              onClick={() => setActiveCategory('integrations')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer ${
                activeCategory === 'integrations'
                  ? 'bg-gradient-to-r from-[#00d2ff] to-[#0284c7] text-white shadow-[0_0_15px_rgba(0,210,255,0.35)]'
                  : 'bg-white/[0.03] text-slate-300 hover:text-white hover:bg-white/10 border border-white/5'
              }`}
            >
              <Database className="w-3.5 h-3.5" />
              <span>{t.categories.integrations}</span>
            </button>

            <button
              onClick={() => setActiveCategory('security')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer ${
                activeCategory === 'security'
                  ? 'bg-gradient-to-r from-[#00d2ff] to-[#0284c7] text-white shadow-[0_0_15px_rgba(0,210,255,0.35)]'
                  : 'bg-white/[0.03] text-slate-300 hover:text-white hover:bg-white/10 border border-white/5'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{t.categories.security}</span>
            </button>

            <button
              onClick={() => setActiveCategory('roi')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer ${
                activeCategory === 'roi'
                  ? 'bg-gradient-to-r from-[#00d2ff] to-[#0284c7] text-white shadow-[0_0_15px_rgba(0,210,255,0.35)]'
                  : 'bg-white/[0.03] text-slate-300 hover:text-white hover:bg-white/10 border border-white/5'
              }`}
            >
              <TrendingUp className="w-3.5 h-3.5" />
              <span>{t.categories.roi}</span>
            </button>

            <button
              onClick={() => setActiveCategory('support')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer ${
                activeCategory === 'support'
                  ? 'bg-gradient-to-r from-[#00d2ff] to-[#0284c7] text-white shadow-[0_0_15px_rgba(0,210,255,0.35)]'
                  : 'bg-white/[0.03] text-slate-300 hover:text-white hover:bg-white/10 border border-white/5'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{t.categories.support}</span>
            </button>
          </div>

          {/* Quick Expand / Collapse All Controls */}
          <div className="flex items-center justify-between text-xs text-slate-400 px-2 pt-2">
            <span>
              {isAr 
                ? `عرض ${filteredFaqs.length} من أصل ${faqs.length} سؤال` 
                : `Showing ${filteredFaqs.length} of ${faqs.length} questions`}
            </span>

            <div className="flex items-center gap-3 font-mono text-[11px]">
              <button 
                onClick={handleExpandAll}
                className="hover:text-cyan-300 transition-colors cursor-pointer"
              >
                {isAr ? 'توسيع الكل' : 'Expand All'}
              </button>
              <span>·</span>
              <button 
                onClick={handleCollapseAll}
                className="hover:text-cyan-300 transition-colors cursor-pointer"
              >
                {isAr ? 'طي الكل' : 'Collapse All'}
              </button>
            </div>
          </div>

        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-3.5">
          {filteredFaqs.length === 0 ? (
            <div className="text-center py-12 rounded-2xl bg-[#091220] border border-cyan-500/15 text-slate-400 text-xs">
              <p>{isAr ? 'لم يتم العثور على أسئلة مطابقة للبحث.' : 'No questions matched your search criteria.'}</p>
              <button
                onClick={() => { setSearchQuery(''); setActiveCategory('all'); }}
                className="mt-3 text-cyan-300 hover:underline font-mono"
              >
                {isAr ? 'إعادة ضبط الفلاتر' : 'Reset Filters'}
              </button>
            </div>
          ) : (
            filteredFaqs.map((faq) => {
              const isOpen = !!openIds[faq.id];

              return (
                <div
                  key={faq.id}
                  className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                    isOpen
                      ? 'bg-[#091322] border-cyan-500/40 shadow-[0_0_25px_rgba(0,210,255,0.12)]'
                      : 'bg-[#08101c]/80 border-cyan-500/15 hover:border-cyan-500/30'
                  }`}
                >
                  {/* Accordion Question Header */}
                  <button
                    type="button"
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full text-left rtl:text-right p-5 sm:p-6 flex items-center justify-between gap-4 cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-center gap-3.5">
                      <div className={`w-2 h-2 rounded-full shrink-0 transition-all ${
                        isOpen ? 'bg-[#00d2ff] shadow-[0_0_8px_#00d2ff]' : 'bg-slate-500'
                      }`} />
                      <h3 className="text-sm sm:text-base font-bold text-white leading-snug">
                        {faq.question[language]}
                      </h3>
                    </div>

                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen ? 'bg-cyan-500/20 text-[#00d2ff] rotate-180' : 'bg-white/5 text-slate-400'
                    }`}>
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {/* Accordion Answer Content */}
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-6 pt-1 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-white/5 space-y-4 animate-in fade-in duration-200">
                      <p>{faq.answer[language]}</p>

                      {/* Bullet Highlights if available */}
                      {faq.highlights && faq.highlights.length > 0 && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                          {faq.highlights.map((hl, hIdx) => (
                            <div 
                              key={hIdx}
                              className="p-2.5 rounded-xl bg-white/[0.02] border border-cyan-500/10 flex items-center gap-2 text-xs text-slate-200"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#00d2ff] shrink-0" />
                              <span className="font-mono text-[11px] sm:text-xs">{hl[language]}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Bottom Direct Assistance Banner */}
        <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#091526] via-[#0b1b33] to-[#071120] border border-cyan-500/30 shadow-[0_0_35px_rgba(0,210,255,0.15)] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left rtl:md:text-right">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#00d2ff] font-bold block">
              {isAr ? 'فريق الحلول الهندسية جاهز للمساعدة' : 'SOLUTIONS ARCHITECT TEAM AVAILABLE'}
            </span>
            <h4 className="text-base sm:text-lg font-bold text-white">
              {t.stillHaveQuestions}
            </h4>
            <p className="text-xs text-slate-400">
              {isAr 
                ? 'تحدث مباشرة مع مهندسينا لمناقشة التوافق التقني أو جدول التسليم لمنظومتك.' 
                : 'Connect with our systems architects to evaluate technical feasibility and go-live specs.'}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto shrink-0">
            <a
              href="https://wa.me/201001668771?text=Hello%20Velox%20AI,%20I%20have%20an%20enterprise%20inquiry%20regarding%20automation%20services%20and%20timelines."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-5 py-3 rounded-xl font-semibold text-xs text-white bg-[#25D366]/20 hover:bg-[#25D366]/30 border border-[#25D366]/40 flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 text-[#25D366]" />
              <span>{isAr ? 'محادثة واتساب (+201001668771)' : 'WhatsApp Desk (+201001668771)'}</span>
            </a>

            <button
              onClick={onRequestAudit}
              className="w-full sm:w-auto px-6 py-3 rounded-xl font-bold text-xs text-white bg-gradient-to-r from-[#00d2ff] via-[#0284c7] to-[#1e3a8a] shadow-[0_0_20px_rgba(0,210,255,0.35)] hover:shadow-[0_0_25px_rgba(0,210,255,0.55)] flex items-center justify-center gap-2 cursor-pointer transition-all transform hover:-translate-y-0.5"
            >
              <FileSearch className="w-4 h-4 text-white" />
              <span>{t.requestAuditCta}</span>
              {isAr ? <ArrowLeft className="w-4 h-4 text-white" /> : <ArrowRight className="w-4 h-4 text-white" />}
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
