export type IndustryType = 'Healthcare' | 'Logistics' | 'Financial Services' | 'Real Estate';
export type ServiceCategory = 'Operations' | 'Custom Systems' | 'Growth';

export interface UseCaseItem {
  id: string;
  slug: string;
  industry: IndustryType;
  industryAr: string;
  category: ServiceCategory;
  categoryAr: string;
  title: { ar: string; en: string };
  tagline: { ar: string; en: string };
  summary: { ar: string; en: string };
  clientProfile: { ar: string; en: string };
  regionalFocus: string; // e.g. "Egypt & Saudi Arabia", "UAE & Qatar"
  problem: { ar: string; en: string };
  solution: { ar: string; en: string };
  metrics: {
    hoursSavedMonthly: string;
    costReductionPercent: string;
    accuracyRate: string;
    timeToValueDays: string;
    roiMultiple: string;
  };
  vehicleSpecs: {
    modelClass: string; // e.g. "Enterprise Grade V4", "Ultra-Scale Agentic"
    latency: string; // e.g. "0.3s"
    throughput: string; // e.g. "25,000 tx/day"
    compliance: string; // e.g. "HIPAA + Egypt PDPL + ZATCA"
    autonomyLevel: string; // e.g. "Level 4 (Human-in-the-loop fallback)"
  };
  techStack: string[];
  sampleWorkflow: Array<{ ar: string; en: string }>;
  roiCalculatorDefaults: {
    staffCount: number;
    hoursPerDaySpent: number;
    hourlyWageUsd: number;
  };
}

export const useCasesData: UseCaseItem[] = [
  {
    id: 'healthcare-triage',
    slug: 'healthcare-triage',
    industry: 'Healthcare',
    industryAr: 'الرعاية الصحية',
    category: 'Operations',
    categoryAr: 'أتمتة العمليات',
    title: {
      ar: 'أتمتة الفرز الطبي وجدولة المواعيد الذكية عبر الواتساب للمستشفيات',
      en: 'Automated Patient Triaging & WhatsApp Appointment Scheduling for Hospital Networks',
    },
    tagline: {
      ar: 'تقليص أوقات الانتظار بنسبة 85% مع تأكيد فوري للمواعيد وتكامل مع سجلات المرضى (EHR)',
      en: '85% cut in patient queue latency with instant WhatsApp booking and EHR integration',
    },
    summary: {
      ar: 'منظومة وكلاء ذكاء اصطناعي تفاعلية تتيح لمرضى المستشفيات والعيادات الكبرى في مصر والخليج حجز المواعيد، وإعادة جدولتها، والإجابة عن التعليمات التحضيرية للفحوصات الطبية باللهجة المحلية دون إرهاق موظفي الاستقبال.',
      en: 'An agentic WhatsApp patient coordination layer deployed across premier hospital groups in Cairo and Riyadh, triaging patient symptom severity, booking clinics, and answering prep-instructions 24/7.',
    },
    clientProfile: {
      ar: 'شبكة مستشفيات خاصة تضم 6 فروع في القاهرة والجيزة تستقبل أكثر من 1,500 مريض يومياً.',
      en: 'Multi-branch private healthcare group in Cairo & Giza serving 1,500+ daily outpatients.',
    },
    regionalFocus: 'مصر والإمارات والسعودية',
    problem: {
      ar: 'خطوط هاتف الاستقبال مشغولة باستمرار بنسبة تزيد عن 60%، وفقدان ما يقارب 300 مريض أسبوعياً بسبب بطء الرد وتداخل مواعيد الأطباء.',
      en: 'Overwhelmed call centers dropping 60% of incoming peak-hour booking calls, resulting in lost appointments and high staff burnout.',
    },
    solution: {
      ar: 'نشر مساعد واتساب معتمد يفهم اللهجات المصرية والخليجية، مربوط مباشرة بنظام المستشفى الطبي (HIS/EHR) يرسل تذكيرات استباقية ويقلل نسبة التخلف عن الحضور.',
      en: 'Deployed an accredited dialect-aware WhatsApp triage agent integrated with the hospital HIS, sending automated fasting reminders and real-time slot sync.',
    },
    metrics: {
      hoursSavedMonthly: '480 ساعة/شهرياً',
      costReductionPercent: '42%',
      accuracyRate: '99.2%',
      timeToValueDays: '35 يوماً',
      roiMultiple: '5.4x',
    },
    vehicleSpecs: {
      modelClass: 'Medical Agentic v4.2',
      latency: '0.4 ثانية',
      throughput: '18,000 استفسار/يوم',
      compliance: 'HIPAA + قانون حماية البيانات المصري PDPL',
      autonomyLevel: 'مستوى 4 (تحويل تلقائي للطبيب عند الحالات الحرجة)',
    },
    techStack: ['WhatsApp Cloud API', 'Gemini 3.8 Flash', 'FastAPI', 'PostgreSQL', 'Epic/Cerner EHR Connector'],
    sampleWorkflow: [
      { ar: '1. يرسل المريض رسالة واتساب (صوتية أو نصية) يصف فيها حالته', en: '1. Patient sends text or voice note describing symptoms on WhatsApp' },
      { ar: '2. يصنف الوكيل التخصص المناسب ويفحص جدول الأطباء المتاح فورياً', en: '2. Agent classifies clinic specialty and checks real-time doctor availability' },
      { ar: '3. يؤكد الحجز ويرسل تعليمات التحضير مع خريطة الفرع عبر خرائط جوجل', en: '3. Confirms booking and sends pre-visit fasting instructions with Google Maps link' },
      { ar: '4. تذكير آلي قبل الموعد بـ 24 ساعة يتيح التأكيد أو الإلغاء بضغطة زر', en: '4. Automated 24h reminder allowing one-tap reschedule or cancellation' },
    ],
    roiCalculatorDefaults: {
      staffCount: 8,
      hoursPerDaySpent: 5,
      hourlyWageUsd: 15,
    },
  },
  {
    id: 'medical-preauth',
    slug: 'medical-preauth',
    industry: 'Healthcare',
    industryAr: 'الرعاية الصحية',
    category: 'Custom Systems',
    categoryAr: 'أنظمة مخصصة',
    title: {
      ar: 'التحقق الآلي من الموافقات التأمينية الطبية (مجلس الضمان الصحي CCHI والتأمين الصحي الشامل)',
      en: 'Medical Insurance Pre-Authorization OCR & AI Validator (CCHI & Egypt UHI)',
    },
    tagline: {
      ar: 'تحويل دورة الموافقة الطبية من 72 ساعة إلى 3 دقائق بنسبة مطابقة 99.8%',
      en: 'Compressing medical approval cycles from 72 hours to 3 minutes with 99.8% policy matching',
    },
    summary: {
      ar: 'محرك استخراج ومعالجة ذكي يقرأ الوصفات الطبية والتقارير المخبرية، ويطابقها تلقائياً مع جداول تغطية بوالص التأمين ولوائح مجلس الضمان الصحي في السعودية وهيئة الرعاية بمصر.',
      en: 'An intelligent document processing engine extracting diagnostic data from lab reports and prescriptions, validating against medical insurance policy limits and CCHI/UHI regulatory tables in real time.',
    },
    clientProfile: {
      ar: 'مجمع مراكز أشعة وتحاليل بارز في الرياض وجدة يتعامل مع 14 شركة تأمين صحي كبرى.',
      en: 'Tier-1 diagnostic & imaging center network in Riyadh & Jeddah dealing with 14 national insurers.',
    },
    regionalFocus: 'السعودية ومصر',
    problem: {
      ar: 'رفض 22% من مطالبات التأمين بسبب أخطاء الترميز الطبي (ICD-10) أو نقص المرفقات، مما يسبب تأخير الإجراءات للمرضى وتجميد السيولة المالية للمستشفى.',
      en: '22% claim rejection rate due to manual ICD-10 coding discrepancies and missing attachments, freezing hospital cash flow and frustrating patients.',
    },
    solution: {
      ar: 'نظام ذكاء اصطناعي يقوم بالفحص المسبق للمستندات والترميز السليم وتوليد حزم المطالبات الكاملة المطابقة لشروط شركة التأمين قبل الإرسال الرسمي.',
      en: 'AI pre-submission validation system auditing medical justification codes, auto-attaching required diagnostics, and generating compliant submission dossiers.',
    },
    metrics: {
      hoursSavedMonthly: '620 ساعة/شهرياً',
      costReductionPercent: '58%',
      accuracyRate: '99.8%',
      timeToValueDays: '40 يوماً',
      roiMultiple: '6.2x',
    },
    vehicleSpecs: {
      modelClass: 'Clinical Document OCR Engine',
      latency: '1.2 ثانية لكل ملف كامل',
      throughput: '8,500 مطالبة/يوم',
      compliance: 'CCHI Saudi Standards + Waseel + Nphies API',
      autonomyLevel: 'مستوى 4 (موافقة آلية للحدود القياسية)',
    },
    techStack: ['Gemini Vision API', 'Python', 'Nphies/Waseel Gateway', 'Docker', 'Redis'],
    sampleWorkflow: [
      { ar: '1. رفع تقرير الأشعة والتشخيص بصيغة PDF أو صورة فوتوغرافية', en: '1. Diagnostic lab report or prescription uploaded via hospital portal' },
      { ar: '2. استخراج البيانات والتشخيص الطبي ومطابقته مع رموز ICD-10-AM', en: '2. High-precision OCR extracts medical codes and verifies ICD-10 eligibility' },
      { ar: '3. تدقيق سقف التغطية والنسب التحملية المحددة في وثيقة المريض', en: '3. Cross-checks deductible limits and policy co-pays instantly' },
      { ar: '4. توليد حزمة الموافقة المسبقة وإرسالها لبوابة التأمين إلكترونياً', en: '4. Generates compliant dossier and submits to insurer API endpoint' },
    ],
    roiCalculatorDefaults: {
      staffCount: 12,
      hoursPerDaySpent: 6,
      hourlyWageUsd: 22,
    },
  },
  {
    id: 'logistics-crossborder',
    slug: 'logistics-crossborder',
    industry: 'Logistics',
    industryAr: 'اللوجستيات',
    category: 'Operations',
    categoryAr: 'أتمتة العمليات',
    title: {
      ar: 'نظام إدارة وتوجيه أسطول الشحن الإقليمي وتتبع التخليص الجمركي',
      en: 'GCC Cross-Border Fleet Dispatch & Customs Clearance Tracker',
    },
    tagline: {
      ar: 'أتمتة التنسيق بين السائقين، الموانئ، والمنافذ البرية بين مصر والسعودية والإمارات',
      en: 'Autonomous logistics coordination bridging drivers, land borders, and regional sea ports',
    },
    summary: {
      ar: 'وكيل لوجستي مستقل يربط نظام الـ ERP وبيانات الـ GPS مع السائقين والمخلصين الجمركيين عبر الواتساب، ليقوم بتحديث العملاء لحظياً والتنبؤ باختناقات المنافذ الحدودية.',
      en: 'An autonomous logistics coordinator bridging GPS telematics and ERP data with drivers and customs clearing agents via WhatsApp, predicting border wait times and updating consignees.',
    },
    clientProfile: {
      ar: 'شركة نقل بري دولي تدير أسطولاً من 240 شاحنة تعمل بين مصر والأردن والسعودية والإمارات.',
      en: 'Cross-border freight company operating 240 heavy trucks across Egypt, Jordan, KSA, and UAE.',
    },
    regionalFocus: 'مصر، السعودية، الإمارات',
    problem: {
      ar: 'اتصالات هاتفية لا تنتهي مع السائقين للتأكد من موقع الشحنة وحالة أوراق الفسوحات الجمركية، مما يتسبب في غرامات أرضيات تأخيرية تفوق 80 ألف دولار سنوياً.',
      en: 'Manual WhatsApp check-ins and phone calls tracking consignments, causing demurrage fines exceeding $80k annually at border checkpoints.',
    },
    solution: {
      ar: 'روبوت واتساب تفاعلي يرسل تحديثات الموقع، ويجمع صور أختام الدخول وبوالص الشحن (CMR)، ويحدث نظام الشحن المركزي تلقائياً.',
      en: 'Bilingual automated WhatsApp driver bot collecting bill-of-lading stamps, monitoring checkpoint queuing, and updating the central dispatch dashboard.',
    },
    metrics: {
      hoursSavedMonthly: '540 ساعة/شهرياً',
      costReductionPercent: '46%',
      accuracyRate: '98.9%',
      timeToValueDays: '30 يوماً',
      roiMultiple: '4.9x',
    },
    vehicleSpecs: {
      modelClass: 'Fleet Telematics Agent v3',
      latency: '0.6 ثانية',
      throughput: '12,000 إشعار ومسار/يوم',
      compliance: 'لوائح هيئة النقل العامة السعودية + هيئة الموانئ البرية بمصر',
      autonomyLevel: 'مستوى 4',
    },
    techStack: ['Telematics GPS APIs', 'WhatsApp Cloud API', 'PostgreSQL', 'Express', 'Gemini 3.8 Flash'],
    sampleWorkflow: [
      { ar: '1. استلام طلب الشحن وتعيين الشاحنة تلقائياً حسب المسار والوزن', en: '1. Auto-assignment of truck based on payload and border transit velocity' },
      { ar: '2. إرسال خط سير الرحلة وتعليمات الأوراق الثبوتية للسائق عبر الواتساب', en: '2. Driver receives route waypoint instructions and required customs paperwork via WhatsApp' },
      { ar: '3. التقاط السائق لصورة بيان الإفراج الجمركي وفحص صحتها بالذكاء الاصطناعي', en: '3. Driver uploads photo of customs release stamp; AI confirms barcode validity' },
      { ar: '4. إشعار العميل النهائي وتوليد الفاتورة والتقارير تلقائياً', en: '4. Consignee notified with verified ETA and digital proof of delivery' },
    ],
    roiCalculatorDefaults: {
      staffCount: 10,
      hoursPerDaySpent: 5,
      hourlyWageUsd: 18,
    },
  },
  {
    id: 'logistics-warehouse',
    slug: 'logistics-warehouse',
    industry: 'Logistics',
    industryAr: 'اللوجستيات',
    category: 'Custom Systems',
    categoryAr: 'أنظمة مخصصة',
    title: {
      ar: 'المطابقة الذكية لأرصدة المستودعات وأتمتة أوامر الشراء التوريدية',
      en: 'Autonomous Warehouse Inventory Reconciliation & Stock Reorder Agent',
    },
    tagline: {
      ar: 'القضاء على فروقات الجرد اليدوي وتنبؤ ذكي بنقص الأصناف قبل حدوثه بـ 14 يوماً',
      en: 'Eliminating manual audit discrepancies and predicting inventory stockouts 14 days in advance',
    },
    summary: {
      ar: 'نظام يربط ماسحات الباركود وكاميرات المستودعات بنظام تخطيط الموارد (Odoo/SAP)، للكشف الفوري عن فروقات الجرد وإنشاء أوامر الشراء للموردين تلقائياً عند وصول نقطة إعادة الطلب.',
      en: 'Connects barcode scanners, warehouse manifests, and ERP systems to automatically flag discrepancies, balance stock levels, and issue purchase orders to pre-vetted vendors.',
    },
    clientProfile: {
      ar: 'سلسلة مراكز توزيع تجارة إلكترونية ومواد غذائية تغطي 12 مستودعاً في القاهرة الكبرى والمنطقة الشرقية.',
      en: 'E-commerce FMCG fulfillment network operating 12 distribution hubs in Cairo & Eastern Province.',
    },
    regionalFocus: 'مصر والسعودية',
    problem: {
      ar: 'فقدان مالي نتيجة خطأ الإدخال اليدوي للأرصدة بنسبة 4.5%، ونفاد بضائع سريعة الدوران دون علم إدارة المشتريات بالوقت المناسب.',
      en: '4.5% inventory shrinkage due to manual count errors, leading to frequent out-of-stock events on high-velocity SKUs.',
    },
    solution: {
      ar: 'منظومة مراقبة ذكية تدقق أذون الاستلام والصرف تلقائياً، وتطبق خوارزميات التنبؤ بالطلب الموسمي لجدولة التوريد دون تدخل بشري.',
      en: 'Autonomous ledger auditor verifying inbound/outbound delivery slips with predictive demand forecasting to trigger proactive supplier POs.',
    },
    metrics: {
      hoursSavedMonthly: '390 ساعة/شهرياً',
      costReductionPercent: '38%',
      accuracyRate: '99.6%',
      timeToValueDays: '35 يوماً',
      roiMultiple: '4.5x',
    },
    vehicleSpecs: {
      modelClass: 'Supply Chain Auditor v2.8',
      latency: '0.8 ثانية',
      throughput: '40,000 حركة صنف/يوم',
      compliance: 'ISO 9001 + معايير الهيئة العامة للمواصفات والجودة',
      autonomyLevel: 'مستوى 3 (مراجعة بشرية لأوامر الشراء فوق 50 ألف دولار)',
    },
    techStack: ['Odoo ERP API', 'SAP B1 Connector', 'Python', 'PostgreSQL', 'Tailwind'],
    sampleWorkflow: [
      { ar: '1. مسح باركود الشحنة ومطابقته فورياً مع أمر الشراء المعتمد', en: '1. Scanner data ingested and matched against purchase order ledger' },
      { ar: '2. كشف أي عجز أو تالف وتوليد محضر الاستلام مع تصعيد للمورد', en: '2. Discrepancy spotted; automated vendor claim ticket generated immediately' },
      { ar: '3. تحديث أرصدة الفروع والموقع الإلكتروني خلال ثانية واحدة', en: '3. Multi-branch available inventory synced across all sales channels' },
      { ar: '4. إصدار أمر شراء آلي للمورد عندما ينخفض المخزون عن الحد الأماني', en: '4. Predictive reorder issued to approved supplier upon threshold trigger' },
    ],
    roiCalculatorDefaults: {
      staffCount: 6,
      hoursPerDaySpent: 6,
      hourlyWageUsd: 16,
    },
  },
  {
    id: 'finance-aml-kyc',
    slug: 'finance-aml-kyc',
    industry: 'Financial Services',
    industryAr: 'الخدمات المالية',
    category: 'Custom Systems',
    categoryAr: 'أنظمة مخصصة',
    title: {
      ar: 'مساعد الامتثال المصرفي الذكي: فحص مكافحة غسل الأموال (AML) واعرف عميلك (KYC)',
      en: 'Islamic Banking KYC & AML Compliance Screening Co-Pilot',
    },
    tagline: {
      ar: 'فحص فوري للعملاء والوثائق مع لوائح البنك المركزي المصري ومؤسسة النقد العربي السعودي (ساما)',
      en: 'Instant customer screening compliant with Central Bank of Egypt & SAMA/CBO regulations',
    },
    summary: {
      ar: 'نظام فحص ذكي للمؤسسات المالية وشركات التكنولوجيا المالية (FinTech)، يتحقق من بطاقات الهوية، السجلات التجارية، والقوائم الدولية للعقوبات والمحظورين في ثوانٍ معدودة.',
      en: 'A high-security screening assistant for FinTechs and regional banks, verifying government IDs, corporate registries, and international sanctions/PEP lists in sub-second latency.',
    },
    clientProfile: {
      ar: 'شركة تمويل استهلاكي وتمويل شركات صغيرة في القاهرة والرياض تفتح أكثر من 5,000 حساب شهرياً.',
      en: 'Leading SME and consumer micro-finance firm in Cairo & Riyadh processing 5,000+ monthly applications.',
    },
    regionalFocus: 'مصر، السعودية، الإمارات',
    problem: {
      ar: 'استغراق عملية التحقق من الهوية والأهلية الائتمانية 3 إلى 5 أيام عمل، مما يؤدي لانسحاب 35% من العملاء قبل إتمام المعاملة.',
      en: 'Manual KYC verification taking 3 to 5 business days, triggering a 35% application drop-off rate among high-intent borrowers.',
    },
    solution: {
      ar: 'محرك ذكاء اصطناعي سيادي يحلل صور الهويات وكشوفات الحساب البنكية، ويجري فحصاً حياً على قواعد بيانات مكافحة غسل الأموال ويرفع تقريراً متكاملاً بضغطة زر.',
      en: 'Sovereign AI co-pilot performing OCR verification on national IDs and bank statements, cross-referencing sanctions databases, and generating auditable compliance dossiers.',
    },
    metrics: {
      hoursSavedMonthly: '710 ساعة/شهرياً',
      costReductionPercent: '64%',
      accuracyRate: '99.9%',
      timeToValueDays: '40 يوماً',
      roiMultiple: '6.8x',
    },
    vehicleSpecs: {
      modelClass: 'Bank-Grade Security Agent',
      latency: '0.9 ثانية',
      throughput: '15,000 فحص/يوم',
      compliance: 'SAMA Compliance + CBE Regulations + AML-CFT',
      autonomyLevel: 'مستوى 4 (إحالة الحالات عالية المخاطر فقط للضابط المسؤول)',
    },
    techStack: ['Gemini 3.8 Flash', 'Sanctions API', 'Document OCR', 'Docker Secure Sandbox', 'Vault Encryption'],
    sampleWorkflow: [
      { ar: '1. رفع هوية العميل أو السجل التجاري عبر التطبيق أو الواتساب الموثق', en: '1. User uploads National ID or Commercial Registration' },
      { ar: '2. فحص صلاحية المستند ومطابقة الصورة الحية والتحقق من عدم التزييف', en: '2. Liveness detection and OCR fraud analysis executed locally' },
      { ar: '3. استعلام آلي على قوائم العقوبات العالمية والمحلية والشخصيات السياسية', en: '3. Sanctions, PEP, and negative media watchlist cross-referenced in real-time' },
      { ar: '4. توليد درجة المخاطر الائتمانية وتوثيق الملف في أرشيف الامتثال', en: '4. Risk score calculated with complete timestamped audit trail created' },
    ],
    roiCalculatorDefaults: {
      staffCount: 14,
      hoursPerDaySpent: 5,
      hourlyWageUsd: 28,
    },
  },
  {
    id: 'finance-einvoice',
    slug: 'finance-einvoice',
    industry: 'Financial Services',
    industryAr: 'الخدمات المالية',
    category: 'Operations',
    categoryAr: 'أتمتة العمليات',
    title: {
      ar: 'محرك الفوترة الإلكترونية والمطابقة الضريبية التلقائية (منظومة الفاتورة بمصر وهيئة زكاة السعودية ZATCA)',
      en: 'Automated Invoice Matching & E-Invoicing Engine (ZATCA & ETA Compliant)',
    },
    tagline: {
      ar: 'ربط مباشر وسلس مع مصلحة الضرائب المصرية ومنصة فاتورة بالمملكة بدون أخطاء ترحيل',
      en: 'Seamless integration with Egyptian Tax Authority (ETA) and Saudi ZATCA Phase 2 clearance',
    },
    summary: {
      ar: 'أتمتة شاملة لعمليات إصدار وتوقيع وتدقيق الفواتير الإلكترونية (B2B & B2C) ومطابقتها مع أوامر الشراء ومستندات الإدخال الجمركي والخصومات قبل الترحيل الرسمي.',
      en: 'End-to-end autonomous pipeline for generating, cryptographic signing, and auditing tax invoices against internal purchase orders before official portal submission.',
    },
    clientProfile: {
      ar: 'مجموعة تجارية وصناعية كبرى في مدينة العاشر من رمضان وجدة تصدر أكثر من 40,000 فاتورة شهرياً.',
      en: 'Industrial manufacturing conglomerate in 10th of Ramadan & Jeddah generating 40,000+ monthly invoices.',
    },
    regionalFocus: 'مصر والسعودية',
    problem: {
      ar: 'فريق الحسابات يقضي أكثر من 20 ساعة أسبوعياً في تصحيح أخطاء الأكواد الضريبية، مما يعرض الشركة لغرامات التأخير ومخاطر الفحص الضريبي.',
      en: 'Finance teams spending 20+ hours weekly troubleshooting tax code mismatches, facing hefty non-compliance penalties.',
    },
    solution: {
      ar: 'محرك ذكي يقرأ الفواتير الصادرة والواردة، ويتحقق من مطابقة الأكواد (GS1 / EGS) ويقوم بالتوقيع الإلكتروني وتصدير التقارير الضريبية دورياً.',
      en: 'Autonomous engine matching tax item codes (GS1/EGS), running cryptographic signatures, and logging reconciliation reports with zero human intervention.',
    },
    metrics: {
      hoursSavedMonthly: '580 ساعة/شهرياً',
      costReductionPercent: '52%',
      accuracyRate: '99.9%',
      timeToValueDays: '30 يوماً',
      roiMultiple: '5.1x',
    },
    vehicleSpecs: {
      modelClass: 'Fiscal Automation Engine v3.1',
      latency: '0.3 ثانية لكل فاتورة',
      throughput: '60,000 فاتورة/يوم',
      compliance: 'منظومة ETA المصرية + مرحلة الربط والتكامل ZATCA Phase 2',
      autonomyLevel: 'مستوى 5 (ذاتي التشغيل بالكامل مع تنبيهات الاستثناء فقط)',
    },
    techStack: ['ZATCA Cryptographic API', 'ETA Gateway', 'XML/UBL 2.1', 'Express', 'PostgreSQL'],
    sampleWorkflow: [
      { ar: '1. استخراج بيانات الفاتورة من برنامج الحسابات فور إصدارها', en: '1. Invoice data ingested immediately upon generation in accounting software' },
      { ar: '2. فحص صحة الأكواد والضريبة وقيمة الخصم تلقائياً', en: '2. Automated validation of tax percentages, customer tax ID, and item codes' },
      { ar: '3. إنشاء ملف XML المشفر والتوقيع الرقمي واستلام رمز QR المعتمد', en: '3. UBL 2.1 XML generated, digitally signed, and stamped with official QR' },
      { ar: '4. إرسال الفاتورة للعميل عبر البريد والواتساب فور اعتمادها من الهيئة', en: '4. Immediate delivery of approved invoice to client via WhatsApp and email' },
    ],
    roiCalculatorDefaults: {
      staffCount: 8,
      hoursPerDaySpent: 5,
      hourlyWageUsd: 20,
    },
  },
  {
    id: 'realestate-hnw-concierge',
    slug: 'realestate-hnw-concierge',
    industry: 'Real Estate',
    industryAr: 'العقارات',
    category: 'Growth',
    categoryAr: 'محركات النمو',
    title: {
      ar: 'مساعد المبيعات العقارية الفورية لكبار العملاء وحجز الجولات الافتراضية 3D',
      en: 'High-Net-Worth Real Estate Lead Qualification & 3D Virtual Tour Concierge',
    },
    tagline: {
      ar: 'تأهيل المشترين وفحص ميزانياتهم عبر الواتساب في دبي والقاهرة الجديدة والرياض 24/7',
      en: '24/7 autonomous buyer qualification, budget vetting, and 3D tour bookings across Dubai & New Cairo',
    },
    summary: {
      ar: 'وكيل مبيعات عقاري نخبوي يتواصل بلباقة وذكاء فائق مع عملاء العقارات الفاخرة، يقدم كتالوج الوحدات المتوفرة، ويجيب عن خطط السداد وتواريخ التسليم، ويحجز المعاينات.',
      en: 'A premier luxury property concierge engaging high-net-worth real estate buyers on WhatsApp, presenting relevant floor plans and payment milestones, and scheduling private viewing sessions.',
    },
    clientProfile: {
      ar: 'شركة تطوير عقاري راقية في العاصمة الإدارية ودبي تدير محافظ مشاريع تتجاوز 400 مليون دولار.',
      en: 'Luxury real estate developer in New Administrative Capital & Dubai handling $400M+ portfolio.',
    },
    regionalFocus: 'الإمارات، مصر، السعودية',
    problem: {
      ar: 'ضياع 70% من العملاء المحتملين الذين يبدون اهتمامهم بالإعلانات في المساء أو عطلات نهاية الأسبوع، بسبب تأخر الوسطاء في الاتصال بهم.',
      en: '70% of premium ad leads going cold when inquiries arrive after business hours or weekends without immediate response.',
    },
    solution: {
      ar: 'مساعد ذكاء اصطناعي يستجيب خلال 10 ثوانٍ، يحلل رغبة العميل (سكن أم استثمار)، ويعرض الوحدات المناسبة لميزانيته مع حجز موعد مباشر مع استشاري المبيعات.',
      en: 'AI concierge engaging within 10 seconds, identifying buying motivation (end-user vs. investor), presenting curated layouts, and booking Zoom or on-site tours.',
    },
    metrics: {
      hoursSavedMonthly: '420 ساعة/شهرياً',
      costReductionPercent: '48%',
      accuracyRate: '98.7%',
      timeToValueDays: '25 يوماً',
      roiMultiple: '7.5x',
    },
    vehicleSpecs: {
      modelClass: 'Luxury Sales Concierge Agent',
      latency: '0.4 ثانية',
      throughput: '10,000 محادثة نادرة/يوم',
      compliance: 'RERA Dubai + لوائح التسويق العقاري بمصر والسعودية',
      autonomyLevel: 'مستوى 4',
    },
    techStack: ['WhatsApp Cloud API', 'Gemini 3.8 Flash', 'Matterport 3D API', 'HubSpot CRM', 'Calendly API'],
    sampleWorkflow: [
      { ar: '1. يبدي العميل اهتمامه بإعلان الفيلا أو البنتهاوس على إنستغرام أو الموقع', en: '1. Buyer clicks ad or submits inquiry for luxury villa/penthouse' },
      { ar: '2. يبدأ المساعد محادثة واتساب راقية للتعرف على المساحة والميزانية المستهدفة', en: '2. Concierge initiates curated WhatsApp dialogue confirming budget range' },
      { ar: '3. مشاركة مخطط الوحدة والفيديو التفاعلي 3D وروابط الموقع على الخريطة', en: '3. Interactive 3D Matterport walkthrough and payment schedules delivered' },
      { ar: '4. حجز موعد مقابلة في صالة المبيعات أو عبر مكالمة فيديو مع المستشار العقاري', en: '4. Automatic calendar invite sent with sales director phone notification' },
    ],
    roiCalculatorDefaults: {
      staffCount: 10,
      hoursPerDaySpent: 4,
      hourlyWageUsd: 25,
    },
  },
  {
    id: 'realestate-broker-sync',
    slug: 'realestate-broker-sync',
    industry: 'Real Estate',
    industryAr: 'العقارات',
    category: 'Operations',
    categoryAr: 'أتمتة العمليات',
    title: {
      ar: 'مزامنة الوحدات العقارية على البوابات المتعددة وأتمتة عمولات الوسطاء',
      en: 'Multi-Portal Listing Sync & Broker Commission Automated Payouts',
    },
    tagline: {
      ar: 'تحديث الأسعار وتوفر الوحدات لحظياً على Property Finder وBayut وAqarmap وDubizzle',
      en: 'Instant synchronization of inventory, pricing, and broker commission ledger across major portals',
    },
    summary: {
      ar: 'نظام أتمتة يربط مخزون الشركة العقارية مع جميع المنصات الإعلانية الإقليمية، ويقوم بحساب وتدقيق نسب عمولات الوسطاء والوكالات فور إتمام التعاقد دون أي أخطاء.',
      en: 'Automated listing pipeline synchronizing active listings, reserved units, and pricing changes across Property Finder, Bayut, and local portals while calculating broker commissions.',
    },
    clientProfile: {
      ar: 'وكالة وساطة عقارية كبرى تضم 180 مستشاراً وتسوق لأكثر من 50 مطوراً رئيسياً.',
      en: 'Premier real estate brokerage with 180 consultants representing 50+ regional developers.',
    },
    regionalFocus: 'الإمارات ومصر والسعودية',
    problem: {
      ar: 'إعلانات وحدات تم بيعها تظل منشورة لأيام، ونزاعات متكررة مع الوسطاء حول توقيت وصحة حساب نسب العمولات والحوافز.',
      en: 'Stale sold listings lingering on portals harming reputation, coupled with monthly commission calculation disputes with external brokers.',
    },
    solution: {
      ar: 'محرك مزامنة مركزي يغلق الإعلان فور توقيع العقد، ويولد إشعار دفع العمولة المعتمد وفق اتفاقية الوساطة المسجلة.',
      en: 'Central syndication agent updating unit status across all portals in under 60 seconds, accompanied by an automated commission ledger.',
    },
    metrics: {
      hoursSavedMonthly: '340 ساعة/شهرياً',
      costReductionPercent: '35%',
      accuracyRate: '99.7%',
      timeToValueDays: '30 يوماً',
      roiMultiple: '4.2x',
    },
    vehicleSpecs: {
      modelClass: 'Syndication & Ledger Engine',
      latency: '0.7 ثانية',
      throughput: '25,000 تحديث وحدة/يوم',
      compliance: 'معايير الوسطاء المعتمدين في دبي ومصر',
      autonomyLevel: 'مستوى 5',
    },
    techStack: ['Portal APIs (PropertyFinder, Bayut, Aqarmap)', 'Node.js', 'PostgreSQL', 'Stripe/Paymob', 'Webhooks'],
    sampleWorkflow: [
      { ar: '1. حجز الوحدة ودفع العربون في نظام الشركة المركزي', en: '1. Unit marked reserved in central CRM' },
      { ar: '2. إيقاف الإعلانات وتحديث حالة الوحدة على كافة المنصات فوراً', en: '2. Portals updated via API within 60 seconds to prevent double bookings' },
      { ar: '3. احتساب نسبة عمولة الوكيل بدقة مع تطبيق الخصومات الضريبية', en: '3. Precise commission calculation taking split ratios and tax into account' },
      { ar: '4. إرسال كشف الحساب وتفاصيل الإيداع البنكي للوسيط آلياً', en: '4. Digital commission voucher sent to broker with bank remittance notification' },
    ],
    roiCalculatorDefaults: {
      staffCount: 5,
      hoursPerDaySpent: 5,
      hourlyWageUsd: 20,
    },
  },
  {
    id: 'enterprise-support-agent',
    slug: 'enterprise-support-agent',
    industry: 'Healthcare',
    industryAr: 'الرعاية الصحية',
    category: 'Operations',
    categoryAr: 'أتمتة العمليات',
    title: {
      ar: 'وكيل خدمة العملاء الذكي متعدد الفروع الداعم للهجات الإقليمية والتحويل البشري السلس',
      en: 'Multi-Branch Enterprise WhatsApp Support with Regional Dialect Understanding',
    },
    tagline: {
      ar: 'حل 82% من استفسارات العملاء الروتينية دون أي تدخل بشري مع الحفاظ على تجربة عميل راقية',
      en: 'Resolving 82% of tier-1 inquiries autonomously with warm tone and seamless human handoff',
    },
    summary: {
      ar: 'مساعد ذكاء اصطناعي متعدد القنوات يفهم لغة الشارع والمصطلحات الدارجة في مصر والسعودية والإمارات، يجيب عن السياسات والشكاوى ويتكامل مع فريق الدعم البشري في الحالات المعقدة.',
      en: 'Omnichannel AI customer support agent understanding regional colloquials (Egyptian, Najdi, Hijazi, Emirati), handling inquiries, complaints, and ticket routing with high empathy.',
    },
    clientProfile: {
      ar: 'مجموعة عيادات تخصصية وتجميل وصيدليات كبرى تضم 35 فرعاً في القاهرة والإسكندرية.',
      en: 'Specialized cosmetic medical & pharmacy chain with 35 locations in Cairo & Alexandria.',
    },
    regionalFocus: 'مصر والخليج',
    problem: {
      ar: 'تكلفة باهظة لمركز الاتصالات مع معدل دوران موظفين مرتفع، وتأخر الرد في المساء لأكثر من 4 ساعات.',
      en: 'High call center attrition and operational expense, leading to 4-hour ticket backlogs during non-working hours.',
    },
    solution: {
      ar: 'نظام وكلاء هجين مدرب على الأسئلة الشائعة وتفاصيل الفروع وقوائم الأسعار، يحل المعاملات الروتينية ويحول الشكاوى الحساسة مع ملخص ذكي للمشرف.',
      en: 'Hybrid agent network trained on detailed clinic pricing and policies, resolving routine questions and providing concise conversation digests during human escalation.',
    },
    metrics: {
      hoursSavedMonthly: '650 ساعة/شهرياً',
      costReductionPercent: '55%',
      accuracyRate: '99.1%',
      timeToValueDays: '30 يوماً',
      roiMultiple: '5.8x',
    },
    vehicleSpecs: {
      modelClass: 'Conversational Empathy Engine v4',
      latency: '0.3 ثانية',
      throughput: '35,000 رسالة/يوم',
      compliance: 'ISO 27001 + سياسات حماية سرية بيانات العميل',
      autonomyLevel: 'مستوى 4',
    },
    techStack: ['Gemini 3.8 Flash', 'WhatsApp Cloud API', 'Zendesk/Freshdesk API', 'Node.js', 'Vector DB'],
    sampleWorkflow: [
      { ar: '1. استلام الرسالة بالعامية المصرية أو الخليجية عبر الواتساب', en: '1. Dialectal customer inquiry received via WhatsApp' },
      { ar: '2. فهم القصد بدقة ومطابقة الفرع الأقرب للعميل والأسعار المعتمدة', en: '2. Intent understood, cross-referenced with nearest branch database' },
      { ar: '3. الإجابة الفورية بالمعلومات الدقيقة وروابط الحجز أو الدفع', en: '3. Instant tailored answer provided with booking/payment links' },
      { ar: '4. تصعيد الحالة المعقدة لممثل خدمة العملاء مع ملخص شامل وسياق المشكلة', en: '4. Complex tickets escalated to senior rep with instant AI synopsis' },
    ],
    roiCalculatorDefaults: {
      staffCount: 15,
      hoursPerDaySpent: 5,
      hourlyWageUsd: 14,
    },
  },
  {
    id: 'b2b-outbound-engine',
    slug: 'b2b-outbound-engine',
    industry: 'Financial Services',
    industryAr: 'الخدمات المالية',
    category: 'Growth',
    categoryAr: 'محركات النمو',
    title: {
      ar: 'محرك الاستقطاب والتأهيل الفائق للشركات B2B عبر الذكاء الاصطناعي ولينكد إن',
      en: 'Hyper-Personalized B2B Outbound Lead Enrichment & Booking Engine',
    },
    tagline: {
      ar: 'تخصيص رسائل التواصل مع صناع القرار في مصر والخليج ورفع معدل الردود بنسبة 320%',
      en: 'Tailoring executive outreach across MENA decision-makers with a 320% increase in reply rates',
    },
    summary: {
      ar: 'منظومة نمو للمؤسسات والشركات الاستشارية والتقنية، تبحث عن الشركات المستهدفة، وتستخرج بيانات المسؤولين التنفيذيين، وتصيغ مقترحات عمل مخصصة لكل شركة وفق تقاريرها وأخبارها الأخيرة.',
      en: 'Autonomous outbound growth pipeline for B2B financial & tech enterprises, enriching company telemetry, identifying C-level stakeholders, and crafting highly researched contextual proposals.',
    },
    clientProfile: {
      ar: 'بوابة دفع إلكتروني إقليمية وحلول مصرفية تسعى للتعاقد مع كبرى شركات التجزئة في السعودية والإمارات ومصر.',
      en: 'Regional payment gateway provider expanding enterprise merchant acquisition in KSA, UAE, and Egypt.',
    },
    regionalFocus: 'الخليج ومصر',
    problem: {
      ar: 'رسائل البريد واللينكد إن التقليدية العامة تلقى تجاهلاً شبه تام بمعدل رد أقل من 2%، وإرهاق فريق المبيعات في البحث اليدوي عن الشركات.',
      en: 'Generic cold outreach yielding <2% response rates with sales representatives wasting hours manually researching potential enterprise prospects.',
    },
    solution: {
      ar: 'وكيل أبحاث ذكاء اصطناعي يقوم بتحليل موقع الشركة وأخبارها، وصياغة مدخل حوار ذكي يوضح نقطة الضعف التشغيلية التي تعالجها الخدمة، مع متابعة مجدولة ذكية.',
      en: 'Deep-research agent analyzing prospective company releases, diagnosing pain points, drafting bespoke value propositions, and executing multi-channel follow-ups.',
    },
    metrics: {
      hoursSavedMonthly: '460 ساعة/شهرياً',
      costReductionPercent: '40%',
      accuracyRate: '98.5%',
      timeToValueDays: '30 يوماً',
      roiMultiple: '6.5x',
    },
    vehicleSpecs: {
      modelClass: 'B2B Research & Enrichment Engine',
      latency: '1.5 ثانية لكل ملف شركة معمق',
      throughput: '5,000 ملف شركة مؤهل/شهر',
      compliance: 'GDPR + لوائح الخصوصية التجارية بالخليج',
      autonomyLevel: 'مستوى 4',
    },
    techStack: ['Gemini 3.8 Flash', 'LinkedIn API Integrations', 'Apollo/Clearbit APIs', 'HubSpot', 'Sendgrid'],
    sampleWorkflow: [
      { ar: '1. مسح وتصفية قائمة الشركات المطابقة لمعايير الشريك المثالي', en: '1. Automated scanning of target companies matching target criteria' },
      { ar: '2. قراءة أحدث أخبار وتحديات الشركة عبر محرك البحث والذكاء الاصطناعي', en: '2. AI reads company public announcements and tech stack disclosures' },
      { ar: '3. صياغة رسالة مخصصة تخاطب المدير المالي أو التنفيذي مباشرة', en: '3. Highly contextualized executive briefing drafted for the C-level lead' },
      { ar: '4. حجز مكالمة التعارف آلياً ومزامنة السجل في نظام إدارة المبيعات', en: '4. Automated scheduling of discovery calls directly into sales calendars' },
    ],
    roiCalculatorDefaults: {
      staffCount: 7,
      hoursPerDaySpent: 5,
      hourlyWageUsd: 30,
    },
  },
];
