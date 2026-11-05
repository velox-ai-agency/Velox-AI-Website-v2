import React, { useEffect, useState } from 'react';
import { 
  ShieldCheck, 
  Lock, 
  Database, 
  FileText, 
  CheckCircle2, 
  AlertCircle, 
  Printer, 
  ArrowRight, 
  ArrowLeft,
  Mail,
  MessageCircle,
  EyeOff,
  Server,
  Layers,
  Sparkles,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';
import { Language, translations } from '../data/translations';
import { companyData } from '../data/companyData';
import { updateMetaTags } from '../utils/seo';

interface PrivacyPolicyPageProps {
  language: Language;
  onNavigate: (page: string) => void;
  onRequestAudit: () => void;
}

export const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({
  language,
  onNavigate,
  onRequestAudit,
}) => {
  const isAr = language === 'ar';
  const [activeSection, setActiveSection] = useState<string>('scope');

  useEffect(() => {
    updateMetaTags({
      title: isAr
        ? 'سياسة الخصوصية وسيادة البيانات العامة | فيلوكس للذكاء الاصطناعي'
        : 'Public Privacy Policy & Data Sovereignty Charter | Velox AI',
      description: isAr
        ? 'تعرف على التزام فيلوكس الصارم بسيادة البيانات، وعزل بيئات تشغيل الوكلاء، وحماية سرية المعلومات والأنظمة المؤسسية.'
        : 'Review Velox AI’s public enterprise privacy charter: strict zero-training on client data, isolated VPC execution, PII anonymization, and regulatory compliance.',
      keywords: 'Velox AI privacy policy, enterprise data sovereignty, AI data protection, GDPR compliance, HIPAA compliance, zero-training AI policy',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [language, isAr]);

  const sections = [
    { id: 'scope', title: { ar: '1. النطاق والالتزام العام', en: '1. Scope & Sovereign Commitment' } },
    { id: 'collection', title: { ar: '2. البيانات التي نجمعها', en: '2. Information We Collect' } },
    { id: 'zero-training', title: { ar: '3. ميثاق عدم تدريب النماذج العامة', en: '3. Zero-AI Training Guarantee' } },
    { id: 'sandboxing', title: { ar: '4. العزل السحابي وتشفير البيانات', en: '4. Isolated VPCs & Encryption' } },
    { id: 'integrations', title: { ar: '5. واجهات الربط والتكامل (API)', en: '5. Third-Party API Connectors' } },
    { id: 'retention', title: { ar: '6. الاحتفاظ بالبيانات وحق الحذف', en: '6. Data Retention & Deletion' } },
    { id: 'cookies', title: { ar: '7. ملفات الارتباط والتتبع', en: '7. Cookies & Local Storage' } },
    { id: 'rights', title: { ar: '8. حقوق المؤسسات والعملاء', en: '8. Enterprise Data Rights' } },
    { id: 'contact', title: { ar: '9. التواصل ومسؤول الامتثال', en: '9. DPO & Legal Contact' } },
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
              {isAr ? 'سياسة الخصوصية' : 'Privacy Policy'}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onNavigate('terms')}
              className="px-3.5 py-1.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <FileText className="w-3.5 h-3.5 text-cyan-300" />
              <span>{isAr ? 'شروط الخدمة' : 'Terms of Service'}</span>
              {isAr ? <ChevronLeft className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
            </button>

            <button
              onClick={handlePrint}
              className="px-3.5 py-1.5 rounded-xl text-xs font-semibold text-[#00d2ff] bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 transition-colors cursor-pointer flex items-center gap-1.5"
              title={isAr ? 'طباعة السياسة أو حفظها كملف PDF' : 'Print or Save as PDF'}
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{isAr ? 'طباعة / PDF' : 'Print / PDF'}</span>
            </button>
          </div>
        </div>

        {/* Hero Header */}
        <div className="max-w-4xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-mono font-bold text-cyan-300">
            <ShieldCheck className="w-4 h-4 text-[#00d2ff]" />
            <span>{isAr ? 'الميثاق العام لسيادة وخصوصية البيانات' : 'PUBLIC ENTERPRISE PRIVACY & DATA CHARTER'}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            {isAr ? 'سياسة الخصوصية وسيادة البيانات المؤسسية' : 'Data Sovereignty & Enterprise Privacy Policy'}
          </h1>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
            {isAr
              ? 'تلتزم فيلوكس للذكاء الاصطناعي (Velox AI) بأعلى معايير حماية البيانات وسرية العمليات التشغيلية للمؤسسات والشركات. نوضح في هذا الميثاق الرسمي والمتاح للعامة كيفية التعامل مع البيانات، مع ضمانة حاسمة بعدم تدريب أي نماذج عامة على سجلاتكم الخاصة.'
              : 'Velox AI enforces military-grade data protection, strict tenant sandboxing, and verifiable confidentiality across all enterprise automation pipelines. This public charter outlines our data collection boundaries, cryptographic isolation, and an ironclad zero-model-training commitment.'}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-mono text-slate-400">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse"></span>
              <span>{isAr ? 'تاريخ التحديث: نوفمبر 2026 (الإصدار 3.4)' : 'Effective: November 2026 (v3.4 Production)'}</span>
            </span>
            <span className="opacity-40">•</span>
            <span>{isAr ? 'تطبيق شامل لكافة المنتجات والوكلاء' : 'Applies to all Velox AI Agentic Services'}</span>
          </div>
        </div>

        {/* Executive Guarantee Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-gradient-to-br from-[#0c182c] to-[#070e1b] border border-cyan-500/30 shadow-lg space-y-2">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-[#00d2ff]">
              <EyeOff className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-white">
              {isAr ? 'صفر تدريب على بيانات العملاء' : 'Strict Zero-Training Pledge'}
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              {isAr 
                ? 'لا يتم إطلاقاً استخدام نصوص محادثاتكم أو سجلات الـ ERP أو الوثائق المحاسبية والطبية لتدريب أي نماذج لغة عامة.' 
                : 'Customer telemetry, ERP records, clinical notes, and private databases are never used to train or fine-tune public LLMs.'}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-gradient-to-br from-[#0c182c] to-[#070e1b] border border-cyan-500/30 shadow-lg space-y-2">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-[#00d2ff]">
              <Server className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-white">
              {isAr ? 'بيئات سحابية معزولة (VPC)' : 'Isolated Enterprise Sandboxes'}
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              {isAr 
                ? 'تُعزل كل منظومة وكلاء داخل حاويات مشفرة وخوادم خاصة بكل عميل، مع عزل كامل للذاكرة وقنوات الـ API.' 
                : 'Every automated agent pipeline runs in dedicated, tenant-isolated containers with strict memory isolation and private VPC bridging.'}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-gradient-to-br from-[#0c182c] to-[#070e1b] border border-cyan-500/30 shadow-lg space-y-2">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-[#00d2ff]">
              <Lock className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-white">
              {isAr ? 'تشفير AES-256 و TLS 1.3' : 'End-to-End Cryptography'}
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              {isAr 
                ? 'تشفير شامل للبيانات في حالة السكون وأثناء النقل، مع تفعيل آليات حجب البيانات التعريفية (PII Masking) لحظياً.' 
                : 'Military-grade encryption in transit (TLS 1.3) and at rest (AES-256), accompanied by real-time PII anonymization filters.'}
            </p>
          </div>
        </div>

        {/* Main Content Layout with Sidebar Navigation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Quick Section Navigator Sidebar */}
          <div className="lg:col-span-4 sticky top-28 space-y-4">
            <div className="p-5 rounded-2xl bg-[#08101d] border border-cyan-500/20 shadow-xl space-y-3">
              <span className="text-xs font-mono uppercase tracking-wider text-cyan-300 font-bold block pb-2 border-b border-white/10">
                {isAr ? 'فهرس مواد السياسة' : 'Charter Table of Contents'}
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
                  {isAr ? 'هل تحتاج إلى اتفاقية معالجة بيانات خاصة (DPA) لمؤسستك؟' : 'Need a formal custom Data Processing Agreement (DPA)?'}
                </div>
                <button
                  onClick={onRequestAudit}
                  className="w-full py-2.5 px-3 rounded-xl font-bold text-xs text-white bg-gradient-to-r from-[#00d2ff] to-[#0284c7] hover:shadow-[0_0_20px_rgba(0,210,255,0.4)] transition-all cursor-pointer text-center"
                >
                  {isAr ? 'طلب تدقيق أمني مخصص' : 'Request Enterprise Security Audit'}
                </button>
              </div>
            </div>

            {/* Quick Contact Badge */}
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 text-xs text-slate-300 space-y-2">
              <span className="font-bold text-white block">
                {isAr ? 'مكتب أمن المعلومات والامتثال' : 'Information Security Office'}
              </span>
              <div className="flex items-center gap-2 font-mono text-cyan-300">
                <Mail className="w-3.5 h-3.5" />
                <a href="mailto:veloxai.work@gmail.com" className="hover:underline">
                  veloxai.work@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* Policy Articles Body */}
          <div className="lg:col-span-8 space-y-10 leading-relaxed text-sm text-slate-200">
            
            {/* Section 1: Scope */}
            <section id="scope" className="p-6 sm:p-8 rounded-3xl bg-[#08101d]/80 border border-cyan-500/15 shadow-xl space-y-4">
              <div className="flex items-center gap-2 text-[#00d2ff] font-mono text-xs font-bold uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" />
                <span>{isAr ? 'المادة الأولى' : 'Section 1'}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white">
                {isAr ? '1. النطاق والالتزام العام بسيادة البيانات' : '1. Scope & Sovereign Commitment'}
              </h2>
              <div className="space-y-3 text-slate-300 text-xs sm:text-sm">
                <p>
                  {isAr
                    ? 'تنطبق هذه السياسة العامة على جميع الخدمات، والأنظمة البرمجية، ووكلاء الذكاء الاصطناعي المستقلين، وأدوات التدقيق التشخيصي المقدمة من شركة فيلوكس للذكاء الاصطناعي (المشار إليها بـ "فيلوكس" أو "Velox AI" أو "نحن").'
                    : 'This Public Privacy Policy governs all automation systems, autonomous AI agents, multi-system integration pipelines, and diagnostic audit tools delivered by Velox AI ("Velox", "we", "us", or "our") through our website (veloxai.work) and enterprise client engagements.'}
                </p>
                <p>
                  {isAr
                    ? 'نحن ندرك أن عملاءنا من المؤسسات والشركات الكبرى يعتمدون علينا في معالجة عمليات تشغيلية ومالية ولوجستية وطبية حساسة. ولذلك، صممنا بنيتنا التحتية وفق مبدأ "الخصوصية عبر التصميم" (Privacy by Design)، بحيث تظل ملكية وسيطرة البيانات في أيدي المؤسسة المالكة دون أدنى تنازل.'
                    : 'We recognize that enterprise clients trust us with mission-critical operational, fiscal, supply-chain, and clinical workflows. Our entire agentic runtime architecture is built upon the foundational doctrine of "Privacy by Design", ensuring data ownership and operational governance remain strictly with the client.'}
                </p>
              </div>
            </section>

            {/* Section 2: Collection */}
            <section id="collection" className="p-6 sm:p-8 rounded-3xl bg-[#08101d]/80 border border-cyan-500/15 shadow-xl space-y-4">
              <div className="flex items-center gap-2 text-[#00d2ff] font-mono text-xs font-bold uppercase tracking-wider">
                <Database className="w-4 h-4" />
                <span>{isAr ? 'المادة الثانية' : 'Section 2'}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white">
                {isAr ? '2. فئات البيانات التي نقوم بمعالجتها' : '2. Categories of Information Processed'}
              </h2>
              <div className="space-y-4 text-slate-300 text-xs sm:text-sm">
                <p>
                  {isAr
                    ? 'نحصر جمع البيانات والمعالجة في الحد الأدنى اللازم هندسياً لتشغيل الوكلاء الذكيين وتنفيذ أهداف الأتمتة المعتمدة:'
                    : 'We strictly limit data collection and inference processing to the technical minimum required to achieve client-approved automation outcomes:'}
                </p>

                <div className="space-y-3">
                  <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                    <span className="font-bold text-white block">
                      {isAr ? 'أ. بيانات الاتصال المؤسسي والتشخيص الأولي:' : 'A. Corporate Contact & Audit Diagnostic Inputs:'}
                    </span>
                    <p className="text-slate-400 text-xs leading-relaxed">
                      {isAr
                        ? 'الاسم، المسمى الوظيفي، البريد الإلكتروني الرسمي، رقم الهاتف/الواتساب، اسم الشركة، حجم العمليات، ووصف الاختناقات اليدوية المقدم عبر أداة تدقيق الجدوى (AI Feasibility Audit).'
                        : 'Executive name, corporate email address, telephone/WhatsApp contact, entity name, estimated manual workflow hours, and operational friction descriptions submitted via our AI Feasibility Diagnostic Tool.'}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                    <span className="font-bold text-white block">
                      {isAr ? 'ب. سجلات المعالجة التشغيلية للوكلاء (Agent Execution Telemetry):' : 'B. Autonomous Agent Runtime Telemetry:'}
                    </span>
                    <p className="text-slate-400 text-xs leading-relaxed">
                      {isAr
                        ? 'الطوابع الزمنية لتنفيذ الأوامر، زمن الاستجابة (Latency)، رموز الاستجابة لـ API، ومعدلات النجاح أو الفشل لمعايرة أداء النظام وتدقيق التوافق.'
                        : 'Execution timestamps, request latency metrics, API response status codes, and error telemetry used exclusively for system health observability and SLA verification.'}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                    <span className="font-bold text-white block">
                      {isAr ? 'ج. بيانات الأعمال الخاضعة للأتمتة (Business Payloads):' : 'C. Client Enterprise Data Payloads:'}
                    </span>
                    <p className="text-slate-400 text-xs leading-relaxed">
                      {isAr
                        ? 'الفواتير الإلكترونية، بوالص الشحن، طلبات الموافقة الطبية، أو نصوص محادثات تأهيل العملاء. تمر هذه البيانات فقط كتيارات معالجة مؤقتة (In-Memory Streaming) ولا يتم تخزينها في مستودعات عامة.'
                        : 'Invoices, bills of lading, medical pre-auth inquiries, or customer WhatsApp qualification dialogues. These payloads pass through temporary in-memory streams and are never persisted in public data lakes.'}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 3: Zero-AI Training Commitment */}
            <section id="zero-training" className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#0c1a2e] to-[#070e1b] border-2 border-[#00d2ff]/40 shadow-[0_0_30px_rgba(0,210,255,0.15)] space-y-4">
              <div className="flex items-center gap-2 text-[#00d2ff] font-mono text-xs font-bold uppercase tracking-wider">
                <EyeOff className="w-4 h-4 text-[#00d2ff]" />
                <span>{isAr ? 'المادة الثالثة (ضمانة جوهرية)' : 'Section 3 (Core Guarantee)'}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white">
                {isAr ? '3. ميثاق عدم تدريب نماذج الذكاء الاصطناعي العامة' : '3. Strict Zero-AI Training Guarantee'}
              </h2>
              <div className="space-y-3 text-slate-200 text-xs sm:text-sm">
                <div className="p-4 rounded-2xl bg-cyan-500/10 border border-cyan-400/30 text-cyan-200 text-xs font-semibold leading-relaxed">
                  {isAr
                    ? 'تتعهد فيلوكس للذكاء الاصطناعي تعهداً قانونياً قاطعاً: لا يتم استخدام أي بيانات عملاء، أو سجلات مالية، أو وثائق داخلية، أو مدخلات واجهات الوكلاء لتدريب أو إعادة تحسين أي نماذج ذكاء اصطناعي عامة (Public LLMs) أو تجارية تابعة لجهات خارجية.'
                    : 'Velox AI provides an absolute contractual guarantee: Zero customer data, financial records, proprietary documents, or customer conversational inputs are EVER used to train, retrain, or improve public foundational AI models or third-party commercial LLMs.'}
                </div>
                <p>
                  {isAr
                    ? 'نعتمد حصرياً على بيئات استدلال مغلقة ومعتمدة (Enterprise Inference Endpoints with Zero-Data-Retention Agreements) من مزودي الحوسبة السحابية العالميين (مثل Google Cloud Enterprise Vertex AI)، حيث تُحذف المدخلات والمخرجات فور اكتمال الاستدعاء ولا تدخل في أي حلقة تدريب.'
                    : 'We rely solely on enterprise-tier inference endpoints governed by signed Zero Data Retention (ZDR) agreements. In-flight prompts and completions are discarded immediately after token generation and are cryptographically isolated from model training pipelines.'}
                </p>
              </div>
            </section>

            {/* Section 4: Sandboxing & Encryption */}
            <section id="sandboxing" className="p-6 sm:p-8 rounded-3xl bg-[#08101d]/80 border border-cyan-500/15 shadow-xl space-y-4">
              <div className="flex items-center gap-2 text-[#00d2ff] font-mono text-xs font-bold uppercase tracking-wider">
                <Server className="w-4 h-4" />
                <span>{isAr ? 'المادة الرابعة' : 'Section 4'}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white">
                {isAr ? '4. العزل السحابي (VPCs) والتشفير السيادي' : '4. Isolated Tenant Sandboxes & Cryptographic Standards'}
              </h2>
              <div className="space-y-3 text-slate-300 text-xs sm:text-sm">
                <p>
                  {isAr
                    ? 'نطبق معايير أمان سيبراني متوافقة مع الأطر الدولية للأمن المؤسسي:'
                    : 'All production deployments operate within rigorous architectural boundaries:'}
                </p>
                <ul className="space-y-2 list-disc list-inside text-slate-300 text-xs">
                  <li>
                    <strong className="text-white">{isAr ? 'تشفير شامل:' : 'End-to-End Cryptography:'}</strong>{' '}
                    {isAr ? 'تشفير كافة القنوات أثناء النقل باستخدام بروتوكول TLS 1.3 وتشفير البيانات الساكنة بخوارزمية AES-256 مع مفاتيح مدارة مخصصة.' : 'Enforced TLS 1.3 encryption in transit and AES-256 at rest with customer-controlled key rotations where applicable.'}
                  </li>
                  <li>
                    <strong className="text-white">{isAr ? 'العزل التام للحاويات (Multi-Tenant Isolation):' : 'Tenant Isolation:'}</strong>{' '}
                    {isAr ? 'تضمين كل وكيل في حاوية برمجية معزولة تماماً تمنع أي تداخل بين بيانات العملاء أو تسرب للمعلومات عبر الذاكرة المشتركة.' : 'Dedicated containerized microservices preventing cross-tenant memory leakage or execution interference.'}
                  </li>
                  <li>
                    <strong className="text-white">{isAr ? 'فلترة البيانات الحساسة لحظياً (PII Anonymization):' : 'Automated PII Masking:'}</strong>{' '}
                    {isAr ? 'محرك ذكي يفحص النصوص ويحجب أرقام بطاقات الهوية، الأرقام البنكية، والبيانات الشخصية الحساسة قبل إرسالها لطبقات الاستدلال.' : 'Real-time sanitization layer masking national IDs, credit card numbers, and patient names prior to inference parsing.'}
                  </li>
                </ul>
              </div>
            </section>

            {/* Section 5: Third-Party Integrations */}
            <section id="integrations" className="p-6 sm:p-8 rounded-3xl bg-[#08101d]/80 border border-cyan-500/15 shadow-xl space-y-4">
              <div className="flex items-center gap-2 text-[#00d2ff] font-mono text-xs font-bold uppercase tracking-wider">
                <Layers className="w-4 h-4" />
                <span>{isAr ? 'المادة الخامسة' : 'Section 5'}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white">
                {isAr ? '5. واجهات الربط والتكامل مع الأنظمة الخارجية (APIs)' : '5. Third-Party Integrations & Connectors'}
              </h2>
              <div className="space-y-3 text-slate-300 text-xs sm:text-sm">
                <p>
                  {isAr
                    ? 'تتكامل منظومات فيلوكس مع قنوات خارجية لتنفيذ مهام الأتمتة المعتمدة بناءً على تفويض مباشر من العميل:'
                    : 'Velox AI agents connect to enterprise communication and ERP endpoints under explicit client authorization:'}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                    <span className="font-bold text-white block">WhatsApp Cloud API (Meta)</span>
                    <p className="text-slate-400">
                      {isAr ? 'تأهيل المشترين وخدمة العملاء عبر حساب WhatsApp Business الرسمي الموثق الخاص بالمؤسسة مع تشفير المحادثات.' : 'Customer triage and engagement conducted through verified Meta Business accounts with official encryption.'}
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                    <span className="font-bold text-white block">ERP & Core Databases</span>
                    <p className="text-slate-400">
                      {isAr ? 'الربط مع أنظمة SAP, Odoo, Oracle عبر مفاتيح API مقيدة الصلاحيات ومسارات شبكية خاصة خالية من التعرض العام.' : 'Connectors to SAP, Odoo, Oracle, and Postgres via scoped OAuth tokens and private subnets.'}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 6: Retention & Deletion */}
            <section id="retention" className="p-6 sm:p-8 rounded-3xl bg-[#08101d]/80 border border-cyan-500/15 shadow-xl space-y-4">
              <div className="flex items-center gap-2 text-[#00d2ff] font-mono text-xs font-bold uppercase tracking-wider">
                <Lock className="w-4 h-4" />
                <span>{isAr ? 'المادة السادسة' : 'Section 6'}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white">
                {isAr ? '6. الاحتفاظ بالبيانات وحق الحذف الفوري' : '6. Data Retention Policies & Deletion Rights'}
              </h2>
              <div className="space-y-3 text-slate-300 text-xs sm:text-sm">
                <p>
                  {isAr
                    ? 'نحتفظ ببيانات التشخيص وسجلات الاتصال فقط طوال فترة دراسة المشروع أو سريان عقد الخدمة التنفيذي. يحق للعميل في أي وقت طلب:'
                    : 'We retain diagnostic inputs and contract records only for the active lifecycle of the enterprise relationship. Clients retain the unassailable right to:'}
                </p>
                <ul className="space-y-2 list-disc list-inside text-slate-300 text-xs">
                  <li>{isAr ? 'استخراج وتصدير نسخة كاملة من سجلات التدقيق بصيغة مهيكلة (JSON/CSV).' : 'Export complete copies of diagnostic telemetry in standard structured formats.'}</li>
                  <li>{isAr ? 'الحذف النهائي والمطهر (Cryptographic Erasure) لكافة سجلات البيئة التجريبية خلال 7 أيام عمل.' : 'Request complete cryptographic deletion of sandbox environments within 7 business days.'}</li>
                  <li>{isAr ? 'إلغاء تنشيط وحذف مفاتيح الربط فور انتهاء فترة التعاقد.' : 'Instant revocation and purge of connector tokens upon project handover.'}</li>
                </ul>
              </div>
            </section>

            {/* Section 7: Cookies */}
            <section id="cookies" className="p-6 sm:p-8 rounded-3xl bg-[#08101d]/80 border border-cyan-500/15 shadow-xl space-y-4">
              <div className="flex items-center gap-2 text-[#00d2ff] font-mono text-xs font-bold uppercase tracking-wider">
                <FileText className="w-4 h-4" />
                <span>{isAr ? 'المادة السابعة' : 'Section 7'}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white">
                {isAr ? '7. ملفات تعريف الارتباط والتخزين المحلي' : '7. Cookies & Local Browser Storage'}
              </h2>
              <div className="space-y-3 text-slate-300 text-xs sm:text-sm">
                <p>
                  {isAr
                    ? 'موقعنا الإلكتروني لا يستخدم ملفات تعريف ارتباط دعائية أو أدوات تتبع تسويقية عابرة للمواقع (Zero Advertising Cookies). نستخدم فقط التخزين المحلي الضروري تقنياً:'
                    : 'Velox AI enforces a strict zero-ad-tracker policy. We do not use third-party behavioral advertising cookies. We only utilize essential first-party local storage keys:'}
                </p>
                <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 font-mono text-xs text-cyan-200 space-y-1">
                  <div>• <span className="text-white font-bold">velox_lang:</span> {isAr ? 'لحفظ تفضيل اللغة (العربية أو الإنجليزية).' : 'Stores preferred UI language (ar / en).'}</div>
                  <div>• <span className="text-white font-bold">velox_theme:</span> {isAr ? 'لحفظ تفضيلات السمة البصرية للأمان السيبراني.' : 'Stores visual theme preferences.'}</div>
                  <div>• <span className="text-white font-bold">velox_newsletter_sub:</span> {isAr ? 'لحفظ حالة الاشتراك في النشرة الفنية لمنع التكرار.' : 'Remembers newsletter subscription status to prevent repeated modals.'}</div>
                </div>
              </div>
            </section>

            {/* Section 8: Enterprise Rights */}
            <section id="rights" className="p-6 sm:p-8 rounded-3xl bg-[#08101d]/80 border border-cyan-500/15 shadow-xl space-y-4">
              <div className="flex items-center gap-2 text-[#00d2ff] font-mono text-xs font-bold uppercase tracking-wider">
                <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                <span>{isAr ? 'المادة الثامنة' : 'Section 8'}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white">
                {isAr ? '8. حقوق المؤسسات والمستفيدين' : '8. Enterprise & User Data Rights'}
              </h2>
              <div className="space-y-3 text-slate-300 text-xs sm:text-sm">
                <p>
                  {isAr
                    ? 'تضمن فيلوكس التوافق مع حقوق الخصوصية المؤسسية المنصوص عليها في الأطر التنظيمية الدولية (مثل مبادئ GDPR وسياسات أمن المعلومات):'
                    : 'Our data practices align with premier global privacy standards (including GDPR data protection principles):'}
                </p>
                <ul className="space-y-2 list-disc list-inside text-slate-300 text-xs">
                  <li><strong className="text-white">{isAr ? 'حق الاطلاع والوصول:' : 'Right to Access:'}</strong> {isAr ? 'معرفة المسارات الدقيقة التي تسلكها بياناتك أثناء عمل الوكلاء.' : 'Audit transparent data pipelines and inspect active agent execution routing.'}</li>
                  <li><strong className="text-white">{isAr ? 'حق التصحيح والتقييد:' : 'Right to Rectification:'}</strong> {isAr ? 'تعديل أو تقييد أذونات الوكيل في أي لحظة عبر لوحة التحكم.' : 'Modify integration scopes and restrict model access instantaneously.'}</li>
                  <li><strong className="text-white">{isAr ? 'حق الاعتراض على القرارات الذاتية:' : 'Right to Human Oversight:'}</strong> {isAr ? 'حق طلب تحويل أي إجراء معقد أو استثناء حرج إلى موظف بشري فوراً (Human-in-the-Loop).' : 'Request mandatory human escalation for complex transactions or sensitive exceptions.'}</li>
                </ul>
              </div>
            </section>

            {/* Section 9: DPO Contact */}
            <section id="contact" className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#0a1526] via-[#070e1b] to-[#040810] border border-cyan-500/30 shadow-xl space-y-4">
              <div className="flex items-center gap-2 text-[#00d2ff] font-mono text-xs font-bold uppercase tracking-wider">
                <Mail className="w-4 h-4" />
                <span>{isAr ? 'المادة التاسعة' : 'Section 9'}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white">
                {isAr ? '9. مسؤول حماية البيانات والتواصل القانوني' : '9. Data Protection Officer & Formal Notices'}
              </h2>
              <div className="space-y-3 text-slate-300 text-xs sm:text-sm">
                <p>
                  {isAr
                    ? 'لأي استفسارات قانونية، أو طلبات توقيع اتفاقيات سرية (NDA)، أو مراجعة معايير الامتثال، يرجى مراسلة مكتب أمن المعلومات مباشرة عبر القنوات المعتمدة التالية:'
                    : 'For legal inquiries, DPA requests, formal audit certifications, or NDA execution, contact our Data Protection and Compliance Office directly:'}
                </p>

                <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2 text-xs">
                  <div className="flex items-center gap-2 text-slate-200">
                    <span className="font-bold text-white">{isAr ? 'الجهة الرسمية:' : 'Official Entity:'}</span>
                    <span>Velox AI (veloxai.work)</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-200">
                    <span className="font-bold text-white">{isAr ? 'البريد الإلكتروني للخصوصية:' : 'Compliance Email:'}</span>
                    <a href="mailto:veloxai.work@gmail.com" className="text-[#00d2ff] hover:underline font-mono">
                      veloxai.work@gmail.com
                    </a>
                  </div>
                  <div className="flex items-center gap-2 text-slate-200">
                    <span className="font-bold text-white">{isAr ? 'قناة الدعم السريع (WhatsApp):' : 'Executive Support (WhatsApp):'}</span>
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
                  {isAr ? 'هل أنت مستعد لنشر وكلاء ذكاء اصطناعي آمنين في شركتك؟' : 'Ready to deploy secure, sovereign AI agents?'}
                </h4>
                <p className="text-xs text-slate-300">
                  {isAr ? 'احصل على تدقيق مجاني لمسارات الأتمتة وجدول تسليم خلال 30 إلى 45 يوماً.' : 'Get a complimentary operational audit with our 30-45 day time-to-value roadmap.'}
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
