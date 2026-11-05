import React, { useEffect, useState } from 'react';
import { 
  FileText, 
  CheckCircle2, 
  ShieldCheck, 
  Scale, 
  Printer, 
  ArrowRight, 
  ArrowLeft,
  Mail,
  AlertTriangle,
  Clock,
  Layers,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  HelpCircle
} from 'lucide-react';
import { Language, translations } from '../data/translations';
import { updateMetaTags } from '../utils/seo';

interface TermsOfServicePageProps {
  language: Language;
  onNavigate: (page: string) => void;
  onRequestAudit: () => void;
}

export const TermsOfServicePage: React.FC<TermsOfServicePageProps> = ({
  language,
  onNavigate,
  onRequestAudit,
}) => {
  const isAr = language === 'ar';
  const [activeSection, setActiveSection] = useState<string>('agreement');

  useEffect(() => {
    updateMetaTags({
      title: isAr
        ? 'شروط وأحكام الخدمة العامة | فيلوكس للذكاء الاصطناعي'
        : 'Public Enterprise Terms of Service | Velox AI',
      description: isAr
        ? 'اطلع على الشروط العامة للتعاقد، ونطاق خدمات الأتمتة، وحقوق الملكية الفكرية، ومنهجية التسليم في 30-45 يوماً مع فيلوكس.'
        : 'Review Velox AI’s public enterprise terms of service: 100% client data ownership, 30-45 day delivery milestones, service levels, and enterprise IP boundaries.',
      keywords: 'Velox AI terms of service, enterprise AI agreement, SLA, time to value, AI automation contract, client IP ownership',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [language, isAr]);

  const sections = [
    { id: 'agreement', title: { ar: '1. الموافقة والصفة القانونية', en: '1. Agreement & Legal Capacity' } },
    { id: 'services', title: { ar: '2. نطاق الخدمات ومنهجية الـ 30-45 يوماً', en: '2. Services & 30-45 Day Delivery' } },
    { id: 'ip-ownership', title: { ar: '3. الملكية الفكرية وملكية البيانات', en: '3. IP & 100% Client Data Ownership' } },
    { id: 'client-responsibilities', title: { ar: '4. مسؤوليات العميل والربط التقني', en: '4. Client Access & Credentials' } },
    { id: 'acceptable-use', title: { ar: '5. سياسة الاستخدام المقبول والضوابط', en: '5. Acceptable Use & AI Guardrails' } },
    { id: 'sla', title: { ar: '6. مستويات الخدمة والدعم (SLA)', en: '6. Service Levels & Support' } },
    { id: 'confidentiality', title: { ar: '7. السرية وحماية الأسرار التجارية', en: '7. Mutual Confidentiality (NDA)' } },
    { id: 'fees', title: { ar: '8. الرسوم والمراحل والتدقيق المجاني', en: '8. Fees, Audits & Milestone Terms' } },
    { id: 'liability', title: { ar: '9. حدود المسؤولية والضمانات', en: '9. Limitation of Liability' } },
    { id: 'termination', title: { ar: '10. الإنهاء ونقل المنظومات المستقلة', en: '10. Termination & System Handover' } },
    { id: 'governing-law', title: { ar: '11. القانون الحاكم وفض النزاعات', en: '11. Governing Law & Dispute Resolution' } },
    { id: 'legal-contact', title: { ar: '12. التواصل والإخطارات الرسمية', en: '12. Legal Inquiries & Formal Notices' } },
  ];

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="py-12 sm:py-20 bg-[var(--theme-bg-main)] min-h-screen text-[var(--theme-text-body)] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Breadcrumb & Navigation Actions */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-b border-cyan-500/15 pb-6">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
            <button 
              onClick={() => onNavigate('home')} 
              className="hover:text-[#00d2ff] transition-colors cursor-pointer"
            >
              {translations[language].nav.home}
            </button>
            <span>/</span>
            <span className="text-[#00d2ff] font-bold">
              {isAr ? 'شروط الخدمة' : 'Terms of Service'}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onNavigate('privacy')}
              className="px-3.5 py-1.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-300" />
              <span>{isAr ? 'سياسة الخصوصية' : 'Privacy Policy'}</span>
              {isAr ? <ChevronLeft className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
            </button>

            <button
              onClick={handlePrint}
              className="px-3.5 py-1.5 rounded-xl text-xs font-semibold text-[#00d2ff] bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 transition-colors cursor-pointer flex items-center gap-1.5"
              title={isAr ? 'طباعة الشروط أو حفظها كملف PDF' : 'Print or Save as PDF'}
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{isAr ? 'طباعة / PDF' : 'Print / PDF'}</span>
            </button>
          </div>
        </div>

        {/* Hero Header */}
        <div className="max-w-4xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-mono font-bold text-cyan-300">
            <Scale className="w-4 h-4 text-[#00d2ff]" />
            <span>{isAr ? 'الشروط والأحكام العامة للمؤسسات والشركات' : 'PUBLIC ENTERPRISE TERMS OF SERVICE'}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            {isAr ? 'شروط وأحكام الخدمة والتعاقد المؤسسي' : 'Enterprise Terms of Service & Master Framework'}
          </h1>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
            {isAr
              ? 'تحدد هذه الشروط العامة الإطار القانوني والتشغيلي لخدمات الأتمتة والذكاء الاصطناعي التي تقدمها فيلوكس للشركات والمؤسسات، بما يشمل استشارات التدقيق التشخيصي، وهندسة الوكلاء الذكيين، والربط بالأنظمة المؤسسية، وضمانات الملكية الفكرية وسرية البيانات.'
              : 'These standard Enterprise Terms of Service govern all automation architectures, agentic deployments, API bridging, and diagnostic feasibility audits provided by Velox AI. By engaging with our systems, submitting an audit, or executing a statement of work, your entity agrees to these transparent terms.'}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-mono text-slate-400">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#00d2ff] animate-pulse"></span>
              <span>{isAr ? 'تاريخ السريان: نوفمبر 2026 (الإصدار 3.4)' : 'Effective: November 2026 (v3.4 Production)'}</span>
            </span>
            <span className="opacity-40">•</span>
            <span>{isAr ? 'ساري على كافة عقود ومشاريع فيلوكس' : 'Applies to all Velox AI Deliverables'}</span>
          </div>
        </div>

        {/* Core Principles Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-gradient-to-br from-[#0c182c] to-[#070e1b] border border-cyan-500/30 shadow-lg space-y-2">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-[#00d2ff]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-white">
              {isAr ? 'ملكية 100% لبيانات العميل' : '100% Client Data Ownership'}
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              {isAr 
                ? 'يحتفظ العميل بالملكية الحصرية والتامة لكافة بياناته وسجلات أعماله وقواعده التشغيلية ووثائقه السرية.' 
                : 'Clients retain 100% exclusive intellectual property and proprietary ownership of all their operational data and business rules.'}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-gradient-to-br from-[#0c182c] to-[#070e1b] border border-cyan-500/30 shadow-lg space-y-2">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-[#00d2ff]">
              <Clock className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-white">
              {isAr ? 'منهجية الـ 30-45 يوماً للتسليم' : '30-45 Day Delivery Framework'}
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              {isAr 
                ? 'انتقال رفيق ومرحلي من التدقيق إلى التشغيل الإنتاجي خلال 6 أسابيع كحد أقصى وبصفر تعطيل لسير العمل.' 
                : 'Agile 4-phase rollout transitioning your team from initial audit to production go-live in under six weeks with zero downtime.'}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-gradient-to-br from-[#0c182c] to-[#070e1b] border border-cyan-500/30 shadow-lg space-y-2">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-[#00d2ff]">
              <Scale className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-white">
              {isAr ? 'سرية متبادلة صارمة (NDA)' : 'Mutual Non-Disclosure'}
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              {isAr 
                ? 'حماية كاملة لأسرار الأعمال، وهوامش الربح، والتكاملات البرمجية، وفق بنود سرية قانونية ملزمة للطرفين.' 
                : 'Ironclad mutual confidentiality protecting enterprise trade secrets, API telemetry, financial margins, and software blueprints.'}
            </p>
          </div>
        </div>

        {/* Main Content Layout with Sidebar Navigation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Quick Section Navigator Sidebar */}
          <div className="lg:col-span-4 sticky top-28 space-y-4">
            <div className="p-5 rounded-2xl bg-[#08101d] border border-cyan-500/20 shadow-xl space-y-3">
              <span className="text-xs font-mono uppercase tracking-wider text-cyan-300 font-bold block pb-2 border-b border-white/10">
                {isAr ? 'بنود وثيقة الشروط' : 'Terms Table of Contents'}
              </span>

              <nav className="space-y-1">
                {sections.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    onClick={() => setActiveSection(sec.id)}
                    className={`block px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                      activeSection === sec.id
                        ? 'bg-cyan-500/15 text-[#00d2ff] border border-cyan-500/30 font-bold'
                        : 'text-slate-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {sec.title[language]}
                  </a>
                ))}
              </nav>

              <div className="pt-4 border-t border-white/10 space-y-3">
                <div className="text-[11px] text-slate-400">
                  {isAr ? 'هل تريد بدء دراسة جدوى أتمتة مجانية لمؤسستك؟' : 'Ready to begin your complimentary AI Feasibility Audit?'}
                </div>
                <button
                  onClick={onRequestAudit}
                  className="w-full py-2.5 px-3 rounded-xl font-bold text-xs text-white bg-gradient-to-r from-[#00d2ff] to-[#0284c7] hover:shadow-[0_0_20px_rgba(0,210,255,0.4)] transition-all cursor-pointer text-center"
                >
                  {isAr ? 'طلب تدقيق أتمتة مجاني' : 'Request Free Automation Audit'}
                </button>
              </div>
            </div>

            {/* Inquiries Contact Card */}
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 text-xs text-slate-300 space-y-2">
              <span className="font-bold text-white block">
                {isAr ? 'الشؤون القانونية والعقود' : 'Legal & Enterprise Contracting'}
              </span>
              <div className="flex items-center gap-2 font-mono text-cyan-300">
                <Mail className="w-3.5 h-3.5" />
                <a href="mailto:veloxai.work@gmail.com" className="hover:underline">
                  veloxai.work@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* Terms Articles Body */}
          <div className="lg:col-span-8 space-y-10 leading-relaxed text-sm text-slate-200">
            
            {/* Section 1: Agreement */}
            <section id="agreement" className="p-6 sm:p-8 rounded-3xl bg-[#08101d]/80 border border-cyan-500/15 shadow-xl space-y-4">
              <div className="flex items-center gap-2 text-[#00d2ff] font-mono text-xs font-bold uppercase tracking-wider">
                <Scale className="w-4 h-4" />
                <span>{isAr ? 'المادة الأولى' : 'Section 1'}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white">
                {isAr ? '1. الموافقة على الشروط والصفة التعاقدية' : '1. Agreement to Terms & Contractual Capacity'}
              </h2>
              <div className="space-y-3 text-slate-300 text-xs sm:text-sm">
                <p>
                  {isAr
                    ? 'يشكل استخدامك لموقع (veloxai.work)، أو طلبك لخدمات تدقيق الأتمتة، أو تعاقد مؤسستك مع شركة فيلوكس للذكاء الاصطناعي (Velox AI)، اتفاقية تعاقدية قانونية ملزمة تخضع لهذه الشروط والأحكام العامة وأي ملحق عمل تنفيذي (Statement of Work - SOW) موقع بين الطرفين.'
                    : 'By accessing veloxai.work, utilizing our AI Diagnostic Tools, or entering into a formal engagement with Velox AI ("Velox", "we", "us"), the client entity ("Client", "you") agrees to be bound by these Master Terms of Service, along with any project-specific Statement of Work (SOW) executed between the parties.'}
                </p>
                <p>
                  {isAr
                    ? 'يقر الشخص أو الممثل الذي يطلب الخدمة بأن لديه كامل الصلاحية والصفة القانونية لإلزام الشركة أو الكيان التجاري الذي يمثله بهذه الشروط.'
                    : 'The individual accepting these terms represents that they possess full legal authority to bind their commercial entity or organization to these covenants.'}
                </p>
              </div>
            </section>

            {/* Section 2: Services & Delivery */}
            <section id="services" className="p-6 sm:p-8 rounded-3xl bg-[#08101d]/80 border border-cyan-500/15 shadow-xl space-y-4">
              <div className="flex items-center gap-2 text-[#00d2ff] font-mono text-xs font-bold uppercase tracking-wider">
                <Clock className="w-4 h-4" />
                <span>{isAr ? 'المادة الثانية' : 'Section 2'}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white">
                {isAr ? '2. نطاق الخدمات ومنهجية التسليم في 30 إلى 45 يوماً' : '2. Description of Services & 30-45 Day Delivery'}
              </h2>
              <div className="space-y-3 text-slate-300 text-xs sm:text-sm">
                <p>
                  {isAr
                    ? 'تقدم فيلوكس خدمات متخصصة في هندسة ونشر وكلاء الذكاء الاصطناعي المؤسسي، وأتمتة العمليات التشغيلية، وربط أنظمة الـ ERP وقنوات المحادثات الفورية. تلتزم فيلوكس بمنهجية إنجاز واضحة:'
                    : 'Velox AI engineers, configures, and deploys production-grade autonomous agent pipelines, ERP/CRM bridges, and operational automation workflows. Engagements adhere to our staged 4-phase agile methodology:'}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
                  <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                    <span className="font-bold text-white block">{isAr ? 'الأسبوع 1: التدقيق والمعمارية' : 'Week 1: Scoping & Architecture'}</span>
                    <p className="text-slate-400">
                      {isAr ? 'رسم خرائط تدفق البيانات، وتحديد الاختناقات، وتحديد مؤشرات الأداء المستهدفة (KPIs).' : 'Data flow mapping, latency audit, exception pathways, and KPI baseline validation.'}
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                    <span className="font-bold text-white block">{isAr ? 'الأسابيع 2-3: بناء الـ Sandbox والربط' : 'Weeks 2-3: Sandbox & API Connectors'}</span>
                    <p className="text-slate-400">
                      {isAr ? 'هندسة الوكيل الذكي في بيئة معزولة وربطه بواجهات الـ API وقواعد البيانات المعتمدة.' : 'Building autonomous logic within isolated sandboxes, configuring OAuth/API bridges and security guardrails.'}
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                    <span className="font-bold text-white block">{isAr ? 'الأسبوع 4: التشغيل الموازي (Shadow Mode)' : 'Week 4: Shadow Mode Calibration'}</span>
                    <p className="text-slate-400">
                      {isAr ? 'اختبار موازٍ لأداء الوكيل جنباً إلى جنب مع الفريق البشري لضبط دقة الإجابات بنسبة 99%+.' : 'Parallel execution alongside human staff to benchmark precision, fine-tune edge cases, and eliminate friction.'}
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                    <span className="font-bold text-white block">{isAr ? 'الأسبوع 5: الإطلاق والتمكين' : 'Week 5: Production Go-Live'}</span>
                    <p className="text-slate-400">
                      {isAr ? 'التشغيل الإنتاجي الكامل، وتدريب فريق العمل، وربط لوحات القيادة الحية للنتائج.' : 'Live enterprise cutover, staff enablement, executive telemetry dashboard activation, and operational handover.'}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 3: IP & Data Ownership */}
            <section id="ip-ownership" className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#0c1a2e] to-[#070e1b] border-2 border-[#00d2ff]/40 shadow-[0_0_30px_rgba(0,210,255,0.15)] space-y-4">
              <div className="flex items-center gap-2 text-[#00d2ff] font-mono text-xs font-bold uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4 text-[#00d2ff]" />
                <span>{isAr ? 'المادة الثالثة (ضمانة الملكية)' : 'Section 3 (Ownership Guarantee)'}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white">
                {isAr ? '3. حقوق الملكية الفكرية وملكية البيانات' : '3. Intellectual Property & Client Data Ownership'}
              </h2>
              <div className="space-y-3 text-slate-200 text-xs sm:text-sm">
                <div className="p-4 rounded-2xl bg-cyan-500/10 border border-cyan-400/30 text-cyan-200 text-xs font-semibold leading-relaxed">
                  {isAr
                    ? 'ملكية بيانات العميل 100%: يمتلك العميل حصرياً ودون أي منازع كافة البيانات والملفات والوثائق وسجلات الأعمال وقواعد اتخاذ القرار المخصصة المدخلة أو الناتجة عن منظومة الأتمتة. لا تدعي فيلوكس أي حقوق ملكية على بيانات العميل.'
                    : '100% Client Data Ownership: The Client exclusively owns all right, title, and interest in and to all Client Data, business telemetry, ERP records, customer documents, and proprietary workflow logic. Velox AI asserts zero claim of ownership over Client assets.'}
                </div>
                <p>
                  {isAr
                    ? 'في المقابل، تحتفظ فيلوكس بحقوق الملكية الفكرية الخاصة بمحرك الأتمتة الأساسي (Velox Agentic Engine)، ومكتبات الربط القابلة لإعادة الاستخدام، والخوارزميات الهندسية المعيارية المكتوبة بصورة عامة وغير المرتبطة بسرية بيانات العميل.'
                    : 'Velox AI retains all rights, title, and interest in and to its underlying core software engines, reusable integration libraries, prompt orchestrators, and algorithmic methodologies developed independently of Client-specific data.'}
                </p>
              </div>
            </section>

            {/* Section 4: Client Responsibilities */}
            <section id="client-responsibilities" className="p-6 sm:p-8 rounded-3xl bg-[#08101d]/80 border border-cyan-500/15 shadow-xl space-y-4">
              <div className="flex items-center gap-2 text-[#00d2ff] font-mono text-xs font-bold uppercase tracking-wider">
                <CheckCircle2 className="w-4 h-4" />
                <span>{isAr ? 'المادة الرابعة' : 'Section 4'}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white">
                {isAr ? '4. مسؤوليات العميل والربط التقني' : '4. Client Responsibilities & Access Governance'}
              </h2>
              <div className="space-y-3 text-slate-300 text-xs sm:text-sm">
                <p>
                  {isAr
                    ? 'لضمان نجاح المشروع والالتزام بالجدول الزمني (30-45 يوماً)، يلتزم العميل بما يلي:'
                    : 'To ensure milestone velocity and production integrity, the Client agrees to:'}
                </p>
                <ul className="space-y-2 list-disc list-inside text-slate-300 text-xs">
                  <li>{isAr ? 'توفير مفاتيح الربط البرمجية (API Keys) ذات الصلاحيات المحددة، وبيئات الاختبار (Staging) في الوقت المناسب.' : 'Provide timely, authorized API credentials and sandbox access necessary for connector calibration.'}</li>
                  <li>{isAr ? 'تعيين مسؤول اتصال تقني أو إداري للتنسيق والموافقة على مراحل الاختبار الموازي (Shadow Mode).' : 'Designate a project lead to review test outputs, approve exception thresholds, and facilitate cutover.'}</li>
                  <li>{isAr ? 'الحفاظ على سرية بيانات تسجيل الدخول ومفاتيح الوصول الخاصة بلوحة تحكم المؤسسة.' : 'Safeguard administrative credentials and maintain strict internal access controls.'}</li>
                </ul>
              </div>
            </section>

            {/* Section 5: Acceptable Use */}
            <section id="acceptable-use" className="p-6 sm:p-8 rounded-3xl bg-[#08101d]/80 border border-cyan-500/15 shadow-xl space-y-4">
              <div className="flex items-center gap-2 text-[#00d2ff] font-mono text-xs font-bold uppercase tracking-wider">
                <AlertTriangle className="w-4 h-4 text-amber-400" />
                <span>{isAr ? 'المادة الخامسة' : 'Section 5'}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white">
                {isAr ? '5. سياسة الاستخدام المقبول والضوابط الصارمة' : '5. Acceptable Use & Ethical AI Guardrails'}
              </h2>
              <div className="space-y-3 text-slate-300 text-xs sm:text-sm">
                <p>
                  {isAr
                    ? 'يحظر استخدام منظومات ووكلاء فيلوكس لأي من الأغراض التالية:'
                    : 'Client may not utilize Velox AI agent infrastructure for any prohibited activities, including:'}
                </p>
                <ul className="space-y-2 list-disc list-inside text-slate-300 text-xs">
                  <li>{isAr ? 'إرسال رسائل غير مرغوب فيها (Spam) أو حملات احتيالية مضللة عبر الواتساب أو البريد.' : 'Transmitting unauthorized commercial spam or deceptive communications in violation of telecommunication rules.'}</li>
                  <li>{isAr ? 'محاولة تجاوز معايير الأمان (Jailbreaking) أو تعطيل طبقات الحماية والرقابة الأخلاقية للنماذج.' : 'Attempting to reverse-engineer, exploit, or bypass safety guardrails and PII masking filters.'}</li>
                  <li>{isAr ? 'معالجة أنشطة غير قانونية أو انتهاك حقوق الملكية الفكرية لأي طرف ثالث.' : 'Processing illicit transactions or infringing upon third-party intellectual property rights.'}</li>
                </ul>
              </div>
            </section>

            {/* Section 6: SLA & Support */}
            <section id="sla" className="p-6 sm:p-8 rounded-3xl bg-[#08101d]/80 border border-cyan-500/15 shadow-xl space-y-4">
              <div className="flex items-center gap-2 text-[#00d2ff] font-mono text-xs font-bold uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" />
                <span>{isAr ? 'المادة السادسة' : 'Section 6'}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white">
                {isAr ? '6. مستويات الخدمة والدعم التشغيلي (SLA)' : '6. Service Levels, Uptime & Operational Support'}
              </h2>
              <div className="space-y-3 text-slate-300 text-xs sm:text-sm">
                <p>
                  {isAr
                    ? 'تضمن فيلوكس للأنظمة الإنتاجية المدارة جاهزية تشغيلية بنسبة 99.9% للبنية التحتية الأساسية، مع دعم فني مستمر وإشراف هندسي على استقرار الوكلاء ومعدلات الخطأ، وفق المستويات المحددة في ملحق الصيانة الخاص بكل عقد.'
                    : 'Managed enterprise production systems are supported by a 99.9% cloud infrastructure availability commitment, continuous health monitoring, automated fallback routing, and priority incident response under individual enterprise SLA agreements.'}
                </p>
              </div>
            </section>

            {/* Section 7: Confidentiality */}
            <section id="confidentiality" className="p-6 sm:p-8 rounded-3xl bg-[#08101d]/80 border border-cyan-500/15 shadow-xl space-y-4">
              <div className="flex items-center gap-2 text-[#00d2ff] font-mono text-xs font-bold uppercase tracking-wider">
                <Scale className="w-4 h-4" />
                <span>{isAr ? 'المادة السابعة' : 'Section 7'}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white">
                {isAr ? '7. السرية التامة وحماية الأسرار التجارية (NDA)' : '7. Mutual Confidentiality & Trade Secrets'}
              </h2>
              <div className="space-y-3 text-slate-300 text-xs sm:text-sm">
                <p>
                  {isAr
                    ? 'يلتزم الطرفان التزاماً أبدياً بالحفاظ على سرية كافة المعلومات التجارية والفنية والمالية والتشغيلية المتبادلة خلال فترات الاستكشاف والتشخيص والتنفيذ. لا يجوز الإفصاح عن أي معلومات سرية لأي طرف ثالث دون موافقة كتابية صريحة مسبقة.'
                    : 'Both parties agree to treat all exchanged technical, financial, and operational disclosures as strictly confidential under perpetual non-disclosure obligations. Neither party will disclose proprietary trade secrets without prior written consent.'}
                </p>
              </div>
            </section>

            {/* Section 8: Fees & Audits */}
            <section id="fees" className="p-6 sm:p-8 rounded-3xl bg-[#08101d]/80 border border-cyan-500/15 shadow-xl space-y-4">
              <div className="flex items-center gap-2 text-[#00d2ff] font-mono text-xs font-bold uppercase tracking-wider">
                <FileText className="w-4 h-4" />
                <span>{isAr ? 'المادة الثامنة' : 'Section 8'}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white">
                {isAr ? '8. الرسوم وشروط الدفع والتدقيق المجاني' : '8. Fees, Milestone Billing & Feasibility Audits'}
              </h2>
              <div className="space-y-3 text-slate-300 text-xs sm:text-sm">
                <p>
                  {isAr
                    ? 'تقارير دراسة الجدوى وتدقيق الأتمتة المبدئية (AI Feasibility Audit) مجانية تماماً وغير ملزمة للمؤسسة. ترتبط تكاليف التنفيذ بمخرجات مرحلية معتمدة (Milestone-Based Billing) متفق عليها بوضوح في ملحق العقد.'
                    : 'Initial AI Feasibility Audits and diagnostic assessments are provided free of charge and carry zero purchase obligation. Production engineering and custom deployment contracts are billed on milestone deliverables defined within each formal SOW.'}
                </p>
              </div>
            </section>

            {/* Section 9: Liability */}
            <section id="liability" className="p-6 sm:p-8 rounded-3xl bg-[#08101d]/80 border border-cyan-500/15 shadow-xl space-y-4">
              <div className="flex items-center gap-2 text-[#00d2ff] font-mono text-xs font-bold uppercase tracking-wider">
                <AlertTriangle className="w-4 h-4 text-cyan-300" />
                <span>{isAr ? 'المادة التاسعة' : 'Section 9'}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white">
                {isAr ? '9. حدود المسؤولية وإخلاء الضمانات' : '9. Limitation of Liability & Disclaimers'}
              </h2>
              <div className="space-y-3 text-slate-300 text-xs sm:text-sm">
                <p>
                  {isAr
                    ? 'إلى الحد الأقصى الذي يسمح به القانون المعمول به، لا تتحمل فيلوكس أي مسؤولية عن أي أضرار غير مباشرة أو تبعية أو خسارة أرباح ناجمة عن انقطاع منصات خارجية (مثل بوابات Meta أو تعطل خوادم طرف ثالث غير خاضعة لسيطرتنا المباشرة). تنحصر مسؤوليتنا الإجمالية في حدود المبالغ المدفوعة فعلياً عن الخدمة محل النزاع خلال الأشهر الستة السابقة للواقعة.'
                    : 'To the maximum extent permitted by applicable law, neither party shall be liable for indirect, incidental, or consequential damages arising from external third-party outages (such as Meta API disruptions or external cloud network interruptions). Velox AI’s total liability shall not exceed the aggregate fees paid by Client in the six (6) months preceding the incident.'}
                </p>
              </div>
            </section>

            {/* Section 10: Termination & Handover */}
            <section id="termination" className="p-6 sm:p-8 rounded-3xl bg-[#08101d]/80 border border-cyan-500/15 shadow-xl space-y-4">
              <div className="flex items-center gap-2 text-[#00d2ff] font-mono text-xs font-bold uppercase tracking-wider">
                <Layers className="w-4 h-4" />
                <span>{isAr ? 'المادة العاشرة' : 'Section 10'}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white">
                {isAr ? '10. إنهاء الخدمة وتسليم المنظومات (Handover)' : '10. Termination & System Handover'}
              </h2>
              <div className="space-y-3 text-slate-300 text-xs sm:text-sm">
                <p>
                  {isAr
                    ? 'يحق للعميل إنهاء التعاقد وفق الإشعار الخطي المنصوص عليه في ملحق العمل. عند انتهاء الخدمة، تلتزم فيلوكس بتسليم كافة التوثيقات المعمارية، وحذف مفاتيح الربط، وتطهير البيانات السحابية المؤقتة وإعادة كافة السجلات للمؤسسة.'
                    : 'Either party may terminate an active statement of work in accordance with contractual notice provisions. Upon termination, Velox AI executes a seamless handover: delivering architectural documentation, revoking API tokens, returning client assets, and purging staging sandboxes.'}
                </p>
              </div>
            </section>

            {/* Section 11: Governing Law */}
            <section id="governing-law" className="p-6 sm:p-8 rounded-3xl bg-[#08101d]/80 border border-cyan-500/15 shadow-xl space-y-4">
              <div className="flex items-center gap-2 text-[#00d2ff] font-mono text-xs font-bold uppercase tracking-wider">
                <Scale className="w-4 h-4" />
                <span>{isAr ? 'المادة الحادية عشرة' : 'Section 11'}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white">
                {isAr ? '11. القانون الحاكم وحل النزاعات' : '11. Governing Law & Dispute Resolution'}
              </h2>
              <div className="space-y-3 text-slate-300 text-xs sm:text-sm">
                <p>
                  {isAr
                    ? 'تخضع هذه الشروط ويتم تفسيرها وفقاً للقوانين التجارية والمبادئ المعمول بها في العقود التجارية الدولية. في حال نشوء أي نزاع، يتفق الطرفان على بذل المساعي الودية والتفاوض بحسن نية بين الإدارات التنفيذية لمدة 30 يوماً قبل اللجوء إلى التحكيم التجاري المعتمد.'
                    : 'These Terms of Service are construed in accordance with established international commercial contract principles. In the event of a dispute, executive leadership from both entities shall engage in good-faith mediation for thirty (30) days prior to initiating binding commercial arbitration.'}
                </p>
              </div>
            </section>

            {/* Section 12: Legal Contact */}
            <section id="legal-contact" className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#0a1526] via-[#070e1b] to-[#040810] border border-cyan-500/30 shadow-xl space-y-4">
              <div className="flex items-center gap-2 text-[#00d2ff] font-mono text-xs font-bold uppercase tracking-wider">
                <Mail className="w-4 h-4" />
                <span>{isAr ? 'المادة الثانية عشرة' : 'Section 12'}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white">
                {isAr ? '12. التواصل والإخطارات الرسمية' : '12. Legal Inquiries & Formal Notices'}
              </h2>
              <div className="space-y-3 text-slate-300 text-xs sm:text-sm">
                <p>
                  {isAr
                    ? 'لأي استفسارات قانونية بخصوص هذه الشروط، أو مراجعة ملحقات العقود (SOWs) والاتفاقيات الخاصة بالمؤسسات، يرجى التواصل مع المستشار القانوني لفيلوكس عبر القنوات الرسمية التالية:'
                    : 'For legal notices, contract addenda, enterprise master agreements, or compliance inquiries, contact our Legal Affairs Office:'}
                </p>

                <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2 text-xs">
                  <div className="flex items-center gap-2 text-slate-200">
                    <span className="font-bold text-white">{isAr ? 'الكيان القانوني:' : 'Legal Entity:'}</span>
                    <span>Velox AI (veloxai.work)</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-200">
                    <span className="font-bold text-white">{isAr ? 'البريد الإلكتروني للعقود:' : 'Legal Inquiries Email:'}</span>
                    <a href="mailto:veloxai.work@gmail.com" className="text-[#00d2ff] hover:underline font-mono">
                      veloxai.work@gmail.com
                    </a>
                  </div>
                  <div className="flex items-center gap-2 text-slate-200">
                    <span className="font-bold text-white">{isAr ? 'التواصل المباشر (WhatsApp):' : 'Executive Support (WhatsApp):'}</span>
                    <a href="https://wa.me/201001668771" target="_blank" rel="noopener noreferrer" className="text-[#25D366] hover:underline font-mono">
                      +20 100 166 8771
                    </a>
                  </div>
                </div>
              </div>
            </section>

            {/* Bottom Actions Card */}
            <div className="p-6 rounded-2xl bg-gradient-to-r from-cyan-500/10 via-blue-600/10 to-transparent border border-cyan-500/25 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="space-y-1 text-center sm:text-left rtl:sm:text-right">
                <h4 className="text-sm font-bold text-white">
                  {isAr ? 'هل لديك استفسار محدد حول متطلبات مؤسستك؟' : 'Have specific enterprise compliance requirements?'}
                </h4>
                <p className="text-xs text-slate-300">
                  {isAr ? 'تواصل معنا مباشرة أو اطلب تدقيقاً أولياً مجانياً لتحديد البنية الأنسب.' : 'Consult directly with our engineering team or request a customized feasibility audit.'}
                </p>
              </div>

              <button
                onClick={onRequestAudit}
                className="px-6 py-3 rounded-xl font-bold text-xs sm:text-sm text-white bg-gradient-to-r from-[#00d2ff] to-[#0284c7] hover:shadow-[0_0_25px_rgba(0,210,255,0.45)] transition-all cursor-pointer flex items-center gap-2 shrink-0"
              >
                <Sparkles className="w-4 h-4 text-white" />
                <span>{translations[language].nav.requestAudit}</span>
                {isAr ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
