export interface ServiceItem {
  id: string;
  slug: string;
  title: { ar: string; en: string };
  tagline: { ar: string; en: string };
  overview: { ar: string; en: string };
  timeline: string;
  expectedRoi: string;
  iconName: string;
  deliverables: Array<{ ar: string; en: string }>;
  workflowSteps: Array<{
    step: number;
    title: { ar: string; en: string };
    desc: { ar: string; en: string };
  }>;
  supportedIntegrations: string[];
  metrics: {
    hoursReclaimed: { ar: string; en: string };
    accuracy: string;
    latencyReduction: { ar: string; en: string };
  };
}

export const servicesData: ServiceItem[] = [
  {
    id: 'operations-automation',
    slug: 'operations',
    title: {
      ar: 'أتمتة العمليات التشغيلية',
      en: 'Operations Automation',
    },
    tagline: {
      ar: 'ربط إدارات الشركة بسير عمل ذاتي التشغيل وبدون أخطاء بشرية',
      en: 'Autonomous cross-departmental pipelines that eliminate manual bottlenecks',
    },
    overview: {
      ar: 'نقوم بتحليل وتفكيك سلاسل الإجراءات اليدوية المعقدة في المؤسسة (من إصدار الفواتير ومطابقة السجلات إلى إدارة المستودعات والطلبات)، وإعادة بنائها عبر وكلاء ذكاء اصطناعي يتواصلون تلقائياً مع أنظمة ERP والبريد الإلكتروني والواتساب.',
      en: 'We dissect and reconstruct complex multi-step enterprise workflows—from invoice reconciliation and inventory management to automated cross-branch approvals—into autonomous AI pipelines integrated with your ERP, CRM, and communication layers.',
    },
    timeline: '30-40 Days',
    expectedRoi: '4.5x - 6.0x First-Year ROI',
    iconName: 'Workflow',
    deliverables: [
      {
        ar: 'ربط مركزي بين أنظمة ERP (Odoo, SAP, Oracle) وقنوات التواصل الفوري',
        en: 'Central bridge between ERP systems (Odoo, SAP, Oracle) and communication channels',
      },
      {
        ar: 'محرك معالجة الوثائق الذكي (IDP) للفواتير وبوالص الشحن والعقود',
        en: 'Intelligent Document Processing (IDP) for invoices, bills of lading, and contracts',
      },
      {
        ar: 'وكيل التدقيق والمطابقة التلقائية مع تنبيهات الاستثناءات المباشرة',
        en: 'Automated reconciliation agent with real-time discrepancy escalations',
      },
      {
        ar: 'لوحة قيادة تشغيلية حية لقياس الساعات الموفرة ومعدلات الإنجاز',
        en: 'Executive real-time telemetry dashboard monitoring time saved and throughput',
      },
    ],
    workflowSteps: [
      {
        step: 1,
        title: { ar: 'التدقيق الإجرائي ورسم الخرائط', en: 'Workflow Mapping & Latency Audit' },
        desc: {
          ar: 'تحديد نقاط الاختناق اليدوية، وقياس تكلفة التأخير لكل معاملة في بيئة العمل الحالية.',
          en: 'Cataloging every manual handoff, measuring processing latency, and pinpointing error vectors.',
        },
      },
      {
        step: 2,
        title: { ar: 'هندسة بنية الوكلاء الذكية', en: 'Agentic Architecture & Guardrails' },
        desc: {
          ar: 'تصميم وكلاء متخصصين مزودين بضوابط تحقق دقيقة ونماذج مدربة على بياناتك المؤسسية.',
          en: 'Architecting isolated agents with deterministic validation rules and enterprise LLM grounding.',
        },
      },
      {
        step: 3,
        title: { ar: 'التكامل البرمجي مع الأنظمة الحالية', en: 'API Integration & Bi-directional Sync' },
        desc: {
          ar: 'ربط واجهات برمجة التطبيقات (APIs) بقواعد بيانات الشركة، وأتمتة نقل البيانات دون أي توقف.',
          en: 'Establishing zero-downtime webhooks and encrypted pipelines with existing databases and ERPs.',
        },
      },
      {
        step: 4,
        title: { ar: 'التشغيل التجريبي والتحقق من الدقة', en: 'Staged Sandbox & Rigorous QA' },
        desc: {
          ar: 'تشغيل متوازي للتأكد من تجاوز دقة المعالجة 99% مع اختبار سيناريوهات الضغط.',
          en: 'Parallel sandbox run validating >99% precision across edge cases and high-volume workloads.',
        },
      },
      {
        step: 5,
        title: { ar: 'الإطلاق الإنتاجي وتمكين الفريق', en: 'Production Go-Live & Team Enablement' },
        desc: {
          ar: 'تسليم النظام مع وثائق فنية كاملة وتدريب فرق العمل على مراقبة وإدارة الوكلاء.',
          en: 'Full enterprise cutover, staff training, and ongoing proactive telemetry monitoring.',
        },
      },
    ],
    supportedIntegrations: ['SAP', 'Oracle', 'Odoo', 'Microsoft Dynamics', 'Zoho CRM', 'Slack', 'WhatsApp Cloud API', 'PostgreSQL', 'ZATCA API'],
    metrics: {
      hoursReclaimed: {
        ar: '180 - 450 ساعة/شهرياً',
        en: '180 - 450 hrs/month',
      },
      accuracy: '99.4%',
      latencyReduction: {
        ar: '85% أسرع',
        en: '85% Faster',
      },
    },
  },
  {
    id: 'custom-systems',
    slug: 'custom-systems',
    title: {
      ar: 'أنظمة الذكاء الاصطناعي المخصصة',
      en: 'Custom Systems & AI Agents',
    },
    tagline: {
      ar: 'مساعدون أذكياء مدربون خصيصاً على لوائح ومعلومات ومستندات شركتك',
      en: 'Proprietary enterprise AI assistants grounded in your institutional knowledge',
    },
    overview: {
      ar: 'نبني أنظمة ذكاء اصطناعي سيادية وخاصة بشركتك، قادرة على قراءة وفهم أرشيفك المعرفي، واللوائح التنظيمية، وإجراءات العمل الداخلية. يتصرف الوكلاء كمستشارين تنفيذيين يساعدون الموظفين ويتخذون القرارات المبرمجة بدقة تامة وبأعلى معايير التشفير.',
      en: 'We build sovereign, enterprise-grade AI assistants that digest your proprietary documents, legal frameworks, and operating manuals. These agents act as tireless co-pilots for your staff, executing complex multi-turn workflows under strict data privacy boundaries.',
    },
    timeline: '35-45 Days',
    expectedRoi: '5.2x First-Year ROI',
    iconName: 'Cpu',
    deliverables: [
      {
        ar: 'محرك استرجاع معرفي متقدم (Agentic RAG) خالي من الهلاوس',
        en: 'Advanced Agentic RAG architecture with multi-vector citation and zero-hallucination guardrails',
      },
      {
        ar: 'وكلاء ذكاء اصطناعي متعددو التخصصات (مالية، قانونية، خدمة عملاء، تشغيل)',
        en: 'Multi-agent network covering specialized roles (financial analyst, compliance auditor, support concierge)',
      },
      {
        ar: 'بنية استضافة آمنة متوافقة مع أعلى معايير سيادة البيانات والأمن السيبراني',
        en: 'Compliant sovereign infrastructure adhering to strict enterprise privacy and data protection mandates',
      },
      {
        ar: 'واجهات مستخدم تفاعلية مخصصة للويب وتطبيقات الهواتف والواتساب',
        en: 'Custom branded user interfaces for web, internal intranets, and WhatsApp enterprise channels',
      },
    ],
    workflowSteps: [
      {
        step: 1,
        title: { ar: 'تدقيق البيانات والمعرفة المؤسسية', en: 'Knowledge Ingestion & Vector Structuring' },
        desc: {
          ar: 'تجميع وفهرسة سياسات الشركة والمستندات التقنية في قواعد بيانات متجهية فائقة السرعة.',
          en: 'Cleaning, chunking, and embedding private corporate knowledge into secure vector indices.',
        },
      },
      {
        step: 2,
        title: { ar: 'ضبط النماذج وبناء الحواجز الأمنية', en: 'Model Fine-tuning & Safety Boundaries' },
        desc: {
          ar: 'تخصيص نماذج الذكاء الاصطناعي لتتحدث بلهجة وسياق أعمال الشرق الأوسط مع منع تسريب البيانات.',
          en: 'Fine-tuning Arabic/English dialect awareness and setting impenetrable access control rules.',
        },
      },
      {
        step: 3,
        title: { ar: 'ربط الوكيل بأدوات اتخاذ القرار', en: 'Tool Calling & Action Execution' },
        desc: {
          ar: 'تمكين الوكلاء من استدعاء دوال برمجية محددة (مثل إنشاء عروض أسعار، فحص التراخيص، إرسال العقود).',
          en: 'Equipping agents with authorized function-calling tools (generating quotes, checking licenses, sending contracts).',
        },
      },
      {
        step: 4,
        title: { ar: 'الاختبار الأمني والامتثال التنظيمي', en: 'Security Penetration & Compliance Audit' },
        desc: {
          ar: 'اختبارات اختراق دقيقة لضمان عدم تسريب بيانات حساسة ومطابقة القوانين المحلية.',
          en: 'Rigorous red-teaming, prompt injection defense, and validation against regional regulatory standards.',
        },
      },
      {
        step: 5,
        title: { ar: 'النشر المؤسسي والرصد المستمر', en: 'Deployment & Continuous Evaluation' },
        desc: {
          ar: 'إطلاق النظام مع حلقات تقييم دورية لتحسين مخرجات الذكاء الاصطناعي تلقائياً.',
          en: 'Rolling out into production with automated feedback loops and continuous model refinement.',
        },
      },
    ],
    supportedIntegrations: ['Google Gemini API', 'Anthropic Claude', 'OpenAI', 'Pinecone', 'Qdrant', 'SharePoint', 'Google Drive', 'Salesforce', 'Custom REST APIs'],
    metrics: {
      hoursReclaimed: {
        ar: '250 - 600 ساعة/شهرياً',
        en: '250 - 600 hrs/month',
      },
      accuracy: '99.8%',
      latencyReduction: {
        ar: '0.4s زمن الاستجابة',
        en: '0.4s Response Time',
      },
    },
  },
  {
    id: 'growth-lead-gen',
    slug: 'growth',
    title: {
      ar: 'محركات النمو وجذب العملاء',
      en: 'Growth & Lead Generation',
    },
    tagline: {
      ar: 'تحويل الزوار والمهتمين إلى صفقات مؤهلة عبر الواتساب ولينكد إن 24/7',
      en: '24/7 autonomous buyer qualification and omnichannel conversion engines',
    },
    overview: {
      ar: 'يعتبر الواتساب ولينكد إن هما شريان إتمام الصفقات الكبرى لفرق المبيعات الحديثة. نصمم منظومات نمو مدعومة بالذكاء الاصطناعي تجيب على استفسارات العملاء فورياً، وتتحقق من ميزانياتهم وجديتهم، وتحجز المواعيد في تقاويم مسؤولي المبيعات بشكل تلقائي.',
      en: 'Modern high-value commerce thrives on instant conversational channels like WhatsApp and LinkedIn. We engineer intelligent growth engines that engage high-intent prospects within seconds, qualify budgets and intent, and automatically book qualified consultations onto your sales team\'s calendar.',
    },
    timeline: '25-35 Days',
    expectedRoi: '3.8x - 5.5x Pipeline Acceleration',
    iconName: 'TrendingUp',
    deliverables: [
      {
        ar: 'وكيل مبيعات واتساب فوري ثنائي اللغة يتقن مختلف اللهجات الطبيعية والإنجليزية',
        en: 'Bilingual conversational WhatsApp agent with natural dialect comprehension and English fluency',
      },
      {
        ar: 'نظام تسجيل وتأهيل العملاء المحتملين (Lead Scoring & Routing)',
        en: 'Dynamic lead scoring engine that routes high-value opportunities straight to senior account executives',
      },
      {
        ar: 'أتمتة المتابعات الذكية متعددة القنوات (WhatsApp + Email + SMS)',
        en: 'Multi-touchpoint follow-up sequences that rekindle cold leads based on behavioral triggers',
      },
      {
        ar: 'تكامل كامل مع برامج إدارة علاقات العملاء (HubSpot, Zoho, Salesforce)',
        en: 'Two-way synchronization with your CRM, logging transcripts, intent scores, and scheduled meetings',
      },
    ],
    workflowSteps: [
      {
        step: 1,
        title: { ar: 'تحديد شخصية المشتري المثالي (ICP)', en: 'ICP Definition & Funnel Architecture' },
        desc: {
          ar: 'تحديد معايير التأهيل الصارمة (حجم الميزانية، المسمى الوظيفي، النطاق المستهدف).',
          en: 'Codifying ideal buyer criteria, qualification qualification gates, and value messaging hooks.',
        },
      },
      {
        step: 2,
        title: { ar: 'تدريب سيناريوهات المحادثة الطبيعية', en: 'Dialect-Aware Conversation Scripting' },
        desc: {
          ar: 'صياغة نبرة تفاعلية راقية تعكس وقار العلامة التجارية وتخاطب عقلية العميل والمستثمر بذكاء.',
          en: 'Fine-tuning voice tone, cultural etiquette, and persuasive consultative positioning.',
        },
      },
      {
        step: 3,
        title: { ar: 'ربط بوابة الواتساب الرسمية والتقويم', en: 'Meta WhatsApp Cloud API & Calendar Sync' },
        desc: {
          ar: 'تهيئة الحسابات الرسمية الموثقة مع حجز المواعيد التلقائي ومزامنة بيانات الـ CRM.',
          en: 'Official verified Meta Cloud API setup with Calendly/Google Calendar sync and contact tagging.',
        },
      },
      {
        step: 4,
        title: { ar: 'التشغيل الحي ومراقبة التحويلات', en: 'Live Traffic Ramp & Conversion A/B Testing' },
        desc: {
          ar: 'توجيه الحملات الإعلانية ومسارات الاستقطاب لاختبار أسرع مسار لإغلاق الصفقات.',
          en: 'Channeling outbound and inbound campaigns with automated prompt A/B testing to optimize meetings booked.',
        },
      },
    ],
    supportedIntegrations: ['Meta WhatsApp Cloud API', 'HubSpot', 'Salesforce', 'Zoho CRM', 'Pipedrive', 'Calendly', 'Google Meet', 'Paymob', 'LinkedIn Sales Navigator'],
    metrics: {
      hoursReclaimed: {
        ar: '120 - 300 ساعة/شهرياً',
        en: '120 - 300 hrs/month',
      },
      accuracy: '98.9%',
      latencyReduction: {
        ar: 'استجابة خلال 5 ثوانٍ 24/7',
        en: '5-sec Response 24/7',
      },
    },
  },
];
