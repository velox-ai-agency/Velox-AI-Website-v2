export interface BlogPost {
  id: string;
  slug: string;
  title: { ar: string; en: string };
  excerpt: { ar: string; en: string };
  category: { ar: string; en: string };
  readTime: string;
  publishedDate: string;
  author: {
    name: { ar: string; en: string };
    role: { ar: string; en: string };
    avatar: string;
  };
  coverImage: string;
  content: {
    ar: string[];
    en: string[];
  };
  tags: string[];
}

export const blogPosts: BlogPost[] = [
  {
    id: 'sovereign-ai-egypt-gcc',
    slug: 'sovereign-ai-egypt-gcc',
    title: {
      ar: 'خارطة طريق الذكاء الاصطناعي السيادي: كيف تبني شركات مصر والخليج أنظمة آمنة وممتثلة؟',
      en: 'The Sovereign AI Roadmap: Navigating Data Privacy & Compliance in Egypt & the GCC',
    },
    excerpt: {
      ar: 'دليل عملي للمدراء التنفيذيين ومسؤولي أمن المعلومات لفهم متطلبات الهيئة الوطنية للأمن السيبراني بالسعودية وقانون حماية البيانات المصري دون التنازل عن قوة نماذج الذكاء الاصطناعي.',
      en: 'An executive briefing on deploying enterprise AI agents while remaining 100% compliant with Egypt PDPL, Saudi NCA, and UAE data sovereignty mandates.',
    },
    category: {
      ar: 'الاستراتيجية والأمن',
      en: 'Strategy & Compliance',
    },
    readTime: '6 دقائق',
    publishedDate: '15 أكتوبر 2026',
    author: {
      name: { ar: 'د. طارق المنشاوي', en: 'Dr. Tarek El-Minshawi' },
      role: { ar: 'كبير مهندسي النظم السيادية في فيلوكس', en: 'Head of Sovereign Systems at Velox AI' },
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    },
    coverImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
    tags: ['AI Sovereignty', 'Egypt PDPL', 'Saudi NCA', 'Data Privacy', 'Enterprise AI'],
    content: {
      ar: [
        'مع تسارع تبني أدوات الذكاء الاصطناعي في منطقة الشرق الأوسط وشمال أفريقيا، واجهت الشركات الكبرى معضلة حرجة: كيف نستفيد من النماذج اللغوية المتقدمة دون إرسال بيانات عملائنا المالية والطبية الحساسة إلى خوادم عامة خارج حدودنا الإقليمية؟',
        'في مصر، يفرض قانون حماية البيانات الشخصية رقم 151 لسنة 2020 شروطاً صارمة على تداول البيانات الحساسة ونقلها عبر الحدود. وفي المملكة العربية السعودية، تضع الهيئة الوطنية للأمن السيبراني (NCA) ضوابط صارمة تمنع مشاركة السجلات الحيوية خارج السحابة السيادية المعتمدة.',
        'الحل الذي نطوره في فيلوكس للذكاء الاصطناعي يعتمد على "بنية الوكلاء المنعزلة" (Isolated Agentic Sandboxes)؛ حيث يتم تشغيل النماذج داخل بيئات مشفرة ومقيدة جغرافياً، وتطبيق تقنيات إخفاء الهوية (PII Anonymization) في الوقت الحقيقي قبل أي معالجة استدلالية.',
        'النتيجة هي حصول المؤسسة على أقوى قدرات الأتمتة والذكاء الاصطناعي مع راحة بال كاملة وامتثال موثق للجهات الرقابية والمصرفية.',
      ],
      en: [
        'As generative and agentic AI adoption explodes across Egypt and the GCC, enterprise leadership faces a pivotal question: how do we leverage frontier AI capabilities without jeopardizing proprietary business telemetry and sensitive customer records?',
        'In Egypt, Law No. 151 of 2020 (PDPL) sets stringent parameters on cross-border data transfer. Concurrently, Saudi Arabia\'s National Cybersecurity Authority (NCA) and UAE data privacy laws require localized data residency for financial and healthcare verticals.',
        'Velox AI\'s sovereign architecture deploys isolated agent sandboxes running in regional cloud infrastructure (Cairo, Riyadh, Dubai), coupled with real-time PII anonymization pipelines.',
        'This allows regional enterprises to harness autonomous AI workflows while maintaining unquestionable regulatory compliance and ironclad auditability.',
      ],
    },
  },
  {
    id: 'whatsapp-real-estate-ai',
    slug: 'whatsapp-real-estate-ai',
    title: {
      ar: 'لماذا يحقق وكلاء الواتساب الذكيون معدل إغلاق صفقات أعلى 3 أضعاف لشركات التطوير العقاري؟',
      en: 'Why Conversational WhatsApp AI Delivers 3x Closing Velocity for Luxury Real Estate',
    },
    excerpt: {
      ar: 'تحليل سلوك مشتري العقارات في دبي والقاهرة الجديدة: لماذا تفشل النماذج التقليدية لجمع البيانات (Forms) وتنتصر المحادثة الفورية الذكية المتفهمة للهجة المحلية.',
      en: 'Analyzing high-net-worth buyer psychology in New Cairo and Dubai: why static lead forms are obsolete and conversational agents dominate.',
    },
    category: {
      ar: 'العقارات والنمو',
      en: 'Real Estate & Growth',
    },
    readTime: '5 دقائق',
    publishedDate: '10 أكتوبر 2026',
    author: {
      name: { ar: 'كريم العساف', en: 'Kareem Al-Assaf' },
      role: { ar: 'شريك استراتيجيات النمو العقاري', en: 'Partner, Real Estate Growth Strategy' },
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    },
    coverImage: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80',
    tags: ['Real Estate AI', 'WhatsApp Cloud API', 'Dubai Real Estate', 'New Cairo', 'Lead Qualification'],
    content: {
      ar: [
        'في قطاع العقارات الفاخرة، السرعة ليست مجرد ميزة تنافسية بل هي الفارق الوحيد بين إتمام صفقة بملايين الجنيهات أو خسارتها لصالح منافس آخر. تشير الإحصاءات إلى أن احتمالية تأهيل العميل المهتم تنخفض بنسبة 391% إذا تأخر الرد لأكثر من دقيقة واحدة.',
        'العميل الإقليمي في الخليج ومصر يفضل التواصل المباشر عبر الواتساب بدلاً من ملء استمارات طويلة أو انتظار مكالمة هاتفية قد تأتي في وقت غير مناسب.',
        'يقوم وكيل فيلوكس العقاري بالرد خلال 5 ثوانٍ، ويتحدث بلهجة راقية ومحترمة، ويفهم الفرق بين المستثمر الباحث عن عائد إيجاري (ROI) والمشتري الباحث عن سكن عائلي.',
        'من خلال دمج جولات Matterport ثلاثية الأبعاد وخطط الأقساط المعتمدة، يصل العميل إلى مستشار المبيعات وهو جاهز تماماً لتوقيع استمارة الحجز.',
      ],
      en: [
        'In premium real estate, response velocity is the single strongest predictor of transaction conversion. Research reveals that lead qualification drops by over 390% if an inquiry goes unanswered for more than 60 seconds.',
        'High-net-worth buyers in Dubai, Riyadh, and Cairo overwhelmingly favor direct, asynchronous communication via WhatsApp rather than filling out cumbersome website forms.',
        'Velox AI\'s luxury real estate agent engages within five seconds, speaking with cultured etiquette and discerning whether a buyer seeks capital appreciation or an immediate family residence.',
        'By curating unit floorplans, 3D walkthrough links, and payment milestone tables, the buyer arrives at the sales director\'s desk already pre-qualified and transaction-ready.',
      ],
    },
  },
  {
    id: 'zatca-eta-einvoicing-automation',
    slug: 'zatca-eta-einvoicing-automation',
    title: {
      ar: 'أتمتة الفاتورة الإلكترونية بين ZATCA ومنظومة الضرائب المصرية: تجنب الغرامات وتصفير الأخطاء',
      en: 'Automating ZATCA Phase 2 & Egyptian E-Invoicing: Zero Errors and Instant Reconciliation',
    },
    excerpt: {
      ar: 'كيف تستخدم المؤسسات الصناعية والتجارية محركات الذكاء الاصطناعي لمطابقة أوامر التوريد مع الفواتير الضريبية وتوليد الأكواد المشفرة لحظياً.',
      en: 'How regional commercial groups use automated validation agents to eliminate tax reconciliation errors and prevent heavy penalties.',
    },
    category: {
      ar: 'المالية والامتثال',
      en: 'FinTech & Tax Ops',
    },
    readTime: '7 دقائق',
    publishedDate: '02 أكتوبر 2026',
    author: {
      name: { ar: 'م. أحمد الشربيني', en: 'Eng. Ahmed El-Sherbini' },
      role: { ar: 'مدير تكامل المنظومات المالية', en: 'Lead Financial Systems Architect' },
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80',
    },
    coverImage: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1200&q=80',
    tags: ['ZATCA Phase 2', 'ETA Egypt', 'E-Invoicing', 'Finance Automation', 'ERP Integration'],
    content: {
      ar: [
        'يشهد المشهد الضريبي في مصر والسعودية تحولاً رقمياً شاملاً مع تطبيق منظومة الفاتورة الإلكترونية المصرية ومرحلة الربط والتكامل (Phase 2) لهيئة الزكاة والضريبة والجمارك (ZATCA).',
        'التحدي الأكبر للشركات التي تصدر آلاف المعاملات شهرياً يكمن في تفاوت أكواد السلع والخدمات (GS1 / EGS) ووجود تضارب بين أوامر الشراء الصادرة من المخازن والفواتير النهائية.',
        'نظام فيلوكس للأتمتة المالية يعمل كطبقة ذكية بين برامج الـ ERP والبوابة الضريبية الرسمية، حيث يدقق كل سطر، ويولد التوقيع الرقمي المشفر ورمز الاستجابة السريعة (QR Code) دون أي تأخير.',
        'هذا التكامل وفر لعملائنا ما يزيد عن 500 ساعة شهرياً وأزال مخاطر الغرامات المالية بنسبة 100%.',
      ],
      en: [
        'The fiscal landscape across Egypt and Saudi Arabia is undergoing an unprecedented digital overhaul through the Egyptian Tax Authority portal and Saudi ZATCA Phase 2 integration.',
        'For high-volume enterprises, the primary friction point is aligning ERP line items, GS1/EGS commodity codes, and purchase orders before generating compliant XML payloads.',
        'Velox AI\'s fiscal automation layer sits silently between your core ERP and governmental APIs, mathematically verifying rates, calculating withholdings, applying cryptographic signatures, and stamping QR codes.',
        'Our enterprise clients have reduced monthly finance reconciliation hours from 180 to under 4, while eliminating audit penalties entirely.',
      ],
    },
  },
  {
    id: '30-45-day-time-to-value',
    slug: '30-45-day-time-to-value',
    title: {
      ar: 'منهجية الـ 30 إلى 45 يوماً: كيف ننتقل من تدقيق العمليات إلى أول عائد استثماري ملموس؟',
      en: 'The 30-45 Day Time-to-Value Playbook: From Operational Diagnosis to Realized ROI',
    },
    excerpt: {
      ar: 'لماذا تفشل مشاريع التحول الرقمي التقليدية التي تستغرق 18 شهراً، وكيف تسمح البنى المعيارية للوكلاء الذكيين بتحقيق قيمة فورية في أقل من 6 أسابيع.',
      en: 'Why multi-year IT transformation projects fail, and how modular agentic engineering delivers measurable efficiency in under six weeks.',
    },
    category: {
      ar: 'الهندسة والمنهجية',
      en: 'Engineering & Delivery',
    },
    readTime: '5 دقائق',
    publishedDate: '24 سبتمبر 2026',
    author: {
      name: { ar: 'م. ياسمين فهمي', en: 'Eng. Yasmine Fahmy' },
      role: { ar: 'رئيسة هندسة العمليات وتجربة العميل', en: 'Head of Operations Engineering' },
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    },
    coverImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80',
    tags: ['Time to Value', 'Agile AI', 'Enterprise Delivery', 'ROI Playbook', 'Change Management'],
    content: {
      ar: [
        'عانت الشركات في الشرق الأوسط لعقود من مشاريع استشارية ضخمة تعد بالكثير وتستغرق سنوات للتطبيق، لتنتهي بنتائج باهتة وأنظمة لا يستخدمها الموظفون.',
        'في فيلوكس، نتبع عقيدة هندسية مختلفة: التركيز على "الاختناق ذو الأثر الأكبر" (Highest-Impact Friction Point) وحله عبر وكيل ذكي مستقل خلال 30 إلى 45 يوماً كحد أقصى.',
        'يبدأ الأسبوع الأول بتدقيق دقيق وخرائط لتدفق البيانات، يليه أسبوعان لبناء النموذج وتكامل الـ API، ثم أسبوع للاختبار الموازي مع الفريق البشري، وصولاً للإطلاق الكامل.',
        'هذه المنهجية الرشيقة تضمن أن يرى مجلس الإدارة والمدير المالي عائداً ملموساً وساعات عمل موفرة قبل نهاية الربع المالي نفسه.',
      ],
      en: [
        'For decades, Middle Eastern enterprises suffered from bloated software consulting engagements that spanned 18 months and concluded with shelfware that teams rarely adopted.',
        'At Velox AI, we enforce a strict 30-to-45 day time-to-value discipline: targeting the single highest-friction operational bottleneck and deploying an autonomous, battle-tested agent within weeks.',
        'Week 1 focuses on latency telemetry; Weeks 2-3 encompass API bridging and guardrail fine-tuning; Week 4 conducts sandbox shadow validation; Weeks 5-6 culminate in enterprise cutover and team enablement.',
        'This cadence ensures executive leadership and financial officers observe indisputable ROI and liberated team capacity within the active operating quarter.',
      ],
    },
  },
];
