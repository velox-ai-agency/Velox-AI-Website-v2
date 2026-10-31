export type Language = 'ar' | 'en';

export interface TranslationContent {
  nav: {
    home: string;
    services: string;
    useCases: string;
    blog: string;
    about: string;
    contact: string;
    requestAudit: string;
    tagline: string;
  };
  hero: {
    badge: string;
    titleLine1: string;
    titleHighlight: string;
    titleLine2: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    floatingStat1Label: string;
    floatingStat1Val: string;
    floatingStat2Label: string;
    floatingStat2Val: string;
    trustedBy: string;
    sliderItems: Array<{
      title: string;
      category: string;
      description: string;
      metric: string;
    }>;
  };
  proofPoints: {
    title: string;
    subtitle: string;
    stats: Array<{
      val: string;
      label: string;
      desc: string;
    }>;
  };
  services: {
    badge: string;
    title: string;
    subtitle: string;
    viewAll: string;
    exploreService: string;
    deliveryTime: string;
    operationsTitle: string;
    operationsDesc: string;
    customSystemsTitle: string;
    customSystemsDesc: string;
    growthTitle: string;
    growthDesc: string;
  };
  successStories: {
    kicker: string;
    title: string;
    subtitle: string;
    verifiedResults: string;
    viewCaseStudy: string;
    requestSimilar: string;
  };
  useCases: {
    badge: string;
    title: string;
    subtitle: string;
    filterAll: string;
    filterIndustry: string;
    filterCategory: string;
    searchPlaceholder: string;
    testDriveCta: string;
    roiSimulator: string;
    hoursSaved: string;
    timeToValue: string;
    accuracyRate: string;
    exploreSpecs: string;
  };
  auditTool: {
    badge: string;
    title: string;
    subtitle: string;
    companyPlaceholder: string;
    industryPlaceholder: string;
    bottleneckPlaceholder: string;
    goalPlaceholder: string;
    generateBtn: string;
    generatingBtn: string;
    resultTitle: string;
    monthlyHoursSaved: string;
    roiEstimated: string;
    timeframe: string;
    recommendedStack: string;
    roadmap: string;
    complianceBadge: string;
    bookAuditSession: string;
  };
  faq: {
    kicker: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    allCategories: string;
    categories: {
      timelines: string;
      integrations: string;
      security: string;
      roi: string;
      support: string;
    };
    stillHaveQuestions: string;
    chatWithArchitect: string;
    requestAuditCta: string;
  };
  about: {
    badge: string;
    title: string;
    mission: string;
    philosophyTitle: string;
    philosophyDesc: string;
  };
  blog: {
    badge: string;
    title: string;
    subtitle: string;
    readArticle: string;
    minRead: string;
  };
  newsletter: {
    kicker: string;
    title: string;
    subtitle: string;
    placeholder: string;
    ctaButton: string;
    submitting: string;
    interestsLabel: string;
    interests: {
      all: string;
      manufacturing: string;
      ecommerce: string;
      finance: string;
      healthcare: string;
      realestate: string;
    };
    frequencyLabel: string;
    frequencyBiweekly: string;
    frequencyInstant: string;
    privacyNote: string;
    successTitle: string;
    successMessage: string;
    alreadySubscribed: string;
    changeEmail: string;
    freeAuditPrompt: string;
    requestAuditBtn: string;
  };
  contact: {
    badge: string;
    title: string;
    subtitle: string;
    step1: string;
    step2: string;
    step3: string;
    step4: string;
    nextStep: string;
    prevStep: string;
    submitAudit: string;
    whatsappDirect: string;
    successTitle: string;
    successDesc: string;
  };
  footer: {
    description: string;
    quickLinks: string;
    legal: string;
    privacy: string;
    terms: string;
    allRightsReserved: string;
  };
}

export const translations: Record<Language, TranslationContent> = {
  ar: {
    nav: {
      home: 'الرئيسية',
      services: 'خدماتنا',
      useCases: 'حالات الاستخدام',
      blog: 'المقالات والأبحاث',
      about: 'عن فيلوكس',
      contact: 'تواصل معنا',
      requestAudit: 'اطلب تدقيق أتمتة مجاني',
      tagline: 'مساعدو ذكاء اصطناعي ونظم أتمتة لفرق العمل والشركات',
    },
    hero: {
      badge: 'الجيل القادم من أنظمة الذكاء الاصطناعي المؤسسي',
      titleLine1: 'مساعدو ذكاء اصطناعي ونظم أتمتة',
      titleHighlight: 'لفرق العمل الرائدة',
      titleLine2: 'للمؤسسات والشركات الكبرى',
      subtitle: 'نصمم وننشر وكلاء ذكاء اصطناعي مخصصين يتكاملون مباشرة مع أنظمة شركتك، لتحويل العمليات اليدوية المعقدة إلى سير عمل فوري وذاتي خلال 30 إلى 45 يوماً.',
      primaryCta: 'اطلب تدقيق أتمتة مجاني',
      secondaryCta: 'استكشف حالات الاستخدام الـ 10',
      floatingStat1Label: 'ساعات عمل موفرة شهرياً',
      floatingStat1Val: '+10,000,000',
      floatingStat2Label: 'متوسط العائد على الاستثمار',
      floatingStat2Val: '4.8x ROI',
      trustedBy: 'تثق بنا كبرى المؤسسات والشركات الصناعية والمالية الرائدة',
      sliderItems: [
        {
          title: 'وكيل أتمتة العمليات الطبية والتأمين',
          category: 'الرعاية الصحية',
          description: 'معالجة الموافقات الطبية وجدولة المواعيد عبر الواتساب بدقة 99.2% ومطابقة فورية للتأمين.',
          metric: 'تقليص وقت الانتظار بنسبة 85%',
        },
        {
          title: 'نظام إدارة الأسطول والشحنات الإقليمية',
          category: 'اللوجستيات',
          description: 'توجيه آلي وحل نزاعات الشحن ومتابعة التخليص الجمركي في الموانئ والمعابر الحدودية.',
          metric: 'توفير 140 ساعة عمل أسبوعياً',
        },
        {
          title: 'محرك الفوترة والامتثال الضريبي (الفاتورة الإلكترونية)',
          category: 'الخدمات المالية',
          description: 'تطابق فوري مع منظومات الفاتورة الإلكترونية المعتمدة وبوابات التحصيل والربط المالي.',
          metric: 'صفر أخطاء مطابقة ضريبية',
        },
        {
          title: 'مساعد المبيعات العقارية الفورية لكبار العملاء',
          category: 'العقارات',
          description: 'تأهيل المشترين، فرز الميزانيات، وحجز الجولات الافتراضية عبر الواتساب على مدار الساعة.',
          metric: 'مضاعفة معدل إغلاق الصفقات 3x',
        },
      ],
    },
    proofPoints: {
      title: 'أرقام تتحدث عن كفاءة وريادة فيلوكس',
      subtitle: 'أداء هندسي مثبت عبر مئات المشاريع في أسواق الشرق الأوسط وشمال أفريقيا',
      stats: [
        {
          val: '+500',
          label: 'أتمتة ناجحة مكتملة',
          desc: 'منظومات ذكاء اصطناعي تعمل على مدار الساعة في بيئات إنتاجية حقيقية.',
        },
        {
          val: '98%',
          label: 'نسبة رضا العملاء',
          desc: 'شراكات استراتيجية طويلة الأمد مع كبرى المؤسسات والشركات الناشئة.',
        },
        {
          val: '+10M',
          label: 'ساعة عمل تم توفيرها',
          desc: 'تحرير الكفاءات البشرية من المهام الروتينية للتركيز على الابتكار والنمو.',
        },
        {
          val: '30-45',
          label: 'يوماً لتحقيق القيمة (TTV)',
          desc: 'انتقال سريع وموثوق من التدقيق الهندسي إلى التشغيل الكامل وتدريب الفريق.',
        },
      ],
    },
    services: {
      badge: 'مجالات التميز الهندسي',
      title: 'حلول ذكاء اصطناعي مصممة خصيصاً للتوسع والنمو',
      subtitle: 'نجمع بين أحدث نماذج اللغة الكبيرة ونظم الوكلاء المستقلين مع بنية تحتية آمنة ومعتمدة للمؤسسات الكبرى.',
      viewAll: 'عرض كافة التفاصيل الفنية',
      exploreService: 'اكتشف البنية التحتية',
      deliveryTime: 'الجدول الزمني للتسليم: 30 إلى 45 يوماً',
      operationsTitle: 'أتمتة العمليات التشغيلية (Operations Automation)',
      operationsDesc: 'تحويل سير العمل الداخلي المتشابك بين الإدارات (HR، المخازن، سلاسل الإمداد، المحاسبة) إلى مسارات ذكية ذاتية التشغيل تقلل الأخطاء البشرية وتسرّع وتيرة الإنجاز.',
      customSystemsTitle: 'أنظمة الذكاء الاصطناعي المخصصة (Custom Systems)',
      customSystemsDesc: 'بناء وكلاء ومساعدين ذكيين مدربين بدقة على وثائق وسياسات شركتك الخاصة مع الحفاظ التام على سرية البيانات وسيادة المعلومات المحلية.',
      growthTitle: 'محركات النمو وجذب العملاء (Growth & Lead Gen)',
      growthDesc: 'نظم استقطاب وتأهيل العملاء المحتملين آلياً عبر القنوات المفضلة كواتساب ولينكد إن، مع صياغة رسائل موجهة واستجابة فورية 24/7.',
    },
    successStories: {
      kicker: 'قصص نجاح مثبتة بالأرقام',
      title: 'نتائج حقيقية لأتمتة العمليات مع شركائنا',
      subtitle: 'تعرف على كيفية انتقال كبرى الشركات من هدر الوقت اليدوي إلى منظومات ذكاء اصطناعي ذاتية التشغيل حققت عوائد استثمارية قياسية.',
      verifiedResults: 'نتائج تشغيلية مدققة وموثقة',
      viewCaseStudy: 'استكشف دراسة الحالة الكاملة',
      requestSimilar: 'احسب العائد التشغيلي لمؤسستك',
    },
    useCases: {
      badge: 'معرض المنظومات المنفذة',
      title: '10 حالات استخدام موثقة بالأرقام والنتائج',
      subtitle: 'تصفح مخزون الحلول الهندسية التي تم إطلاقها بنجاح في قطاعات الرعاية الصحية، اللوجستيات، المالية، والعقارات.',
      filterAll: 'كافة القطاعات',
      filterIndustry: 'تصفية حسب القطاع',
      filterCategory: 'نوع الأتمتة',
      searchPlaceholder: 'ابحث بالكلمات المفتاحية (مثال: تأمين، واتساب، ZATCA، عقارات)...',
      testDriveCta: 'محاكاة العائد التشغيلي',
      roiSimulator: 'حاسبة توفير التكاليف التفاعلية',
      hoursSaved: 'توفير شهري',
      timeToValue: 'زمن الإطلاق',
      accuracyRate: 'دقة النموذج',
      exploreSpecs: 'تفاصيل المواصفات والبنية',
    },
    auditTool: {
      badge: 'أداة التدقيق الذكي الفوري',
      title: 'احصل على تقرير جدوى أتمتة مخصص لمؤسستك في ثوانٍ',
      subtitle: 'يستخدم نموذج الذكاء الاصطناعي المتقدم لتحليل عقبات شركتك واقتراح بنية وكلاء ذكية مع جدول زمني وتقدير دقيق للعائد على الاستثمار.',
      companyPlaceholder: 'اسم الشركة أو المؤسسة',
      industryPlaceholder: 'اختر القطاع (رعاية صحية، لوجستيات، عقارات...)',
      bottleneckPlaceholder: 'صف أبرز عملية يدوية تستهلك وقت فريقك حالياً...',
      goalPlaceholder: 'الهدف الرئيسي (مثال: تقليص وقت الرد، خفض تكاليف الإدخال اليدوي)',
      generateBtn: 'إنشاء تقرير الجدوى الفوري بالذكاء الاصطناعي',
      generatingBtn: 'جاري التحليل الهندسي عبر الذكاء الاصطناعي...',
      resultTitle: 'خارطة طريق الأتمتة الموصى بها',
      monthlyHoursSaved: 'ساعات متوقع توفيرها شهرياً',
      roiEstimated: 'العائد الاستثماري المتوقع',
      timeframe: 'مدة التنفيذ والتشغيل',
      recommendedStack: 'الوكلاء والأنظمة المقترحة',
      roadmap: 'مراحل التنفيذ على مدى 45 يوماً',
      complianceBadge: 'جاهز للامتثال التنظيمي المحلي',
      bookAuditSession: 'حجز جلسة تدقيق هندسي معمقة مع خبرائنا',
    },
    faq: {
      kicker: 'إجابات واضحة لأسئلة المؤسسات',
      title: 'الأسئلة الشائعة حول خدمات الأتمتة والتنفيذ',
      subtitle: 'كل ما يحتاجه صناع القرار من تفاصيل حول الجداول الزمنية، تكامل الأنظمة القديمة، أمن البيانات، وحساب العائد على الاستثمار.',
      searchPlaceholder: 'ابحث في الأسئلة (مثال: الجدول الزمني، الأمان، ERP، التكلفة)...',
      allCategories: 'كافة الأسئلة',
      categories: {
        timelines: 'الجداول الزمنية والتسليم',
        integrations: 'التكامل والأنظمة',
        security: 'الأمان وسيادة البيانات',
        roi: 'التسعير والعائد المالي',
        support: 'الدقة والدعم الفني',
      },
      stillHaveQuestions: 'هل لديك استفسار محدد يخص بيئة عمل شركتك؟',
      chatWithArchitect: 'محادثة مباشرة مع مهندس حلول عبر الواتساب',
      requestAuditCta: 'اطلب تدقيق أتمتة مجاني وشامل',
    },
    about: {
      badge: 'من نحن ورؤيتنا',
      title: 'الهندسة الدقيقة تلتقي مع أعلى معايير الأعمال المؤسسية',
      mission: 'تأسست فيلوكس للذكاء الاصطناعي (Velox AI) برؤية واضحة: سد الفجوة بين أحدث ابتكارات الذكاء الاصطناعي العالمية والاحتياجات التشغيلية الحقيقية للمؤسسات الكبرى والشركات سريعة النمو.',
      philosophyTitle: 'مبادئنا الهندسية',
      philosophyDesc: 'لا نقدم حلولاً جاهزة معلبة أو شات بوت سطحي، بل نبني أنظمة ذكاء اصطناعي مؤسسية متكاملة تقيس نجاحها بالساعات الموفرة والأرباح المحققة.',
    },
    blog: {
      badge: 'مركز المعرفة والأبحاث',
      title: 'رؤى متعمقة في الذكاء الاصطناعي المؤسسي والعمليات',
      subtitle: 'مقالات وأدلة عملية لقادة الأعمال والمدراء التنفيذيين وصناع القرار.',
      readArticle: 'قراءة التحليل بالكامل',
      minRead: 'دقائق قراءة',
    },
    newsletter: {
      kicker: 'النشرة الهندسية المتخصصة',
      title: 'كن أول من يطّلع على دراسات حالات الأتمتة الجديدة',
      subtitle: 'اشترك لتصلك تحليلات حصرية ومعماريات برمجية مطبقة في كبرى الشركات والمؤسسات الرائدة، مع حسابات دقيقة للعائد الاستثماري والساعات الموفرة شهرياً.',
      placeholder: 'أدخل بريدك الإلكتروني المؤسسي (مثال: name@company.com)',
      ctaButton: 'اشترك الآن في النشرة',
      submitting: 'جاري تسجيل الاشتراك...',
      interestsLabel: 'حدد مجالات اهتمام مؤسستك:',
      interests: {
        all: 'كافة القطاعات',
        manufacturing: 'التصنيع وسلاسل الإمداد',
        ecommerce: 'التجارة الإلكترونية والتجزئة',
        finance: 'الخدمات المالية والفواتير الإلكترونية',
        healthcare: 'الرعاية الصحية والتأمين',
        realestate: 'العقارات والاستثمار الفاخر',
      },
      frequencyLabel: 'تكرار النشرة:',
      frequencyBiweekly: 'نشرة نصف شهرية متعمقة (دراسات حالة حصرية)',
      frequencyInstant: 'تنبيه فوري عند نشر أي دراسة حالة جديدة',
      privacyNote: 'نحترم خصوصية بياناتك التزاماً بأعلى معايير حماية البيانات وسيادة المعلومات. صفر رسائل مزعجة، وإلغاء الاشتراك بنقرة واحدة.',
      successTitle: 'تم اشتراكك بنجاح في نشرة فيلوكس!',
      successMessage: 'أهلاً بك ضمن نخبة قادة الأتمتة المؤسسية. ستصلك أحدث دراسات الحالات والمعماريات الهندسية مباشرة إلى بريدك الإلكتروني.',
      alreadySubscribed: 'أنت مسجل بالفعل في نشرتنا الإخبارية. تم تحديث تفضيلاتك وقطاعات اهتمامك بنجاح!',
      changeEmail: 'تغيير البريد أو تعديل التفضيلات',
      freeAuditPrompt: 'هل ترغب في دراسة جدوى مخصصة لعمليات شركتك الآن؟',
      requestAuditBtn: 'اطلب تدقيق أتمتة مجاني لمؤسستك',
    },
    contact: {
      badge: 'ابدأ رحلة التحول اليوم',
      title: 'طلب تدقيق أتمتة مجاني وشامل',
      subtitle: 'أجب عن 4 أسئلة موجزة وسيقوم فريق المهندسين لدينا بإعداد تحليل متعمق لعملياتك مع خطة عمل واضحة.',
      step1: 'بيانات المؤسسة والقطاع',
      step2: 'طبيعة العمليات والعقبات',
      step3: 'الأنظمة الحالية والجدول الزمني',
      step4: 'معلومات التواصل المباشر',
      nextStep: 'المتابعة للخطوة التالية',
      prevStep: 'الخطوة السابقة',
      submitAudit: 'إرسال طلب التدقيق الفوري',
      whatsappDirect: 'محادثة سريعة عبر الواتساب',
      successTitle: 'تم استلام طلب التدقيق بنجاح!',
      successDesc: 'سيتواصل معك مهندس حلول متخصص من فيلوكس لمناقشة الخطة الهندسية خلال أقل من 24 ساعة.',
    },
    footer: {
      description: 'فيلوكس للذكاء الاصطناعي (Velox AI) — وكالة رائدة في أتمتة الذكاء الاصطناعي المؤسسي. نطور وكلاء ومنظومات ذكية تدفع كفاءة الشركات إلى أقصى طاقاتها.',
      quickLinks: 'روابط سريعة',
      legal: 'البيانات القانونية والامتثال',
      privacy: 'سياسة الخصوصية وسيادة البيانات',
      terms: 'شروط الخدمة',
      allRightsReserved: 'جميع الحقوق محفوظة © 2026 فيلوكس للذكاء الاصطناعي (veloxai.work)',
    },
  },
  en: {
    nav: {
      home: 'Home',
      services: 'Services',
      useCases: 'Use Cases',
      blog: 'Insights',
      about: 'About Velox',
      contact: 'Contact',
      requestAudit: 'Request Free Audit',
      tagline: 'Enterprise AI assistants and autonomous workflows',
    },
    hero: {
      badge: 'Next-Generation Enterprise AI Systems',
      titleLine1: 'AI Assistants & Automation Systems',
      titleHighlight: 'Built for High-Growth Teams',
      titleLine2: 'for Enterprise Scale',
      subtitle: 'We engineer and deploy custom autonomous AI agents that integrate directly into your core systems, turning repetitive operational bottlenecks into autonomous workflows in 30 to 45 days.',
      primaryCta: 'Request a Free Automation Audit',
      secondaryCta: 'Explore 10 Proven Use Cases',
      floatingStat1Label: 'Monthly Hours Reclaimed',
      floatingStat1Val: '+10,000,000',
      floatingStat2Label: 'Average Client ROI',
      floatingStat2Val: '4.8x ROI',
      trustedBy: 'Trusted by enterprise operations, logistics, and finance teams',
      sliderItems: [
        {
          title: 'Healthcare Triage & Pre-Auth Agent',
          category: 'Healthcare',
          description: 'Instant insurance pre-authorization and WhatsApp appointment booking with 99.2% accuracy.',
          metric: '85% Reduction in Patient Wait Time',
        },
        {
          title: 'Regional Logistics Fleet Dispatcher',
          category: 'Logistics',
          description: 'Autonomous dispatching, route exception handling, and real-time customs clearance coordination.',
          metric: '140+ Hours Saved Weekly',
        },
        {
          title: 'Enterprise Automated E-Invoicing Engine',
          category: 'Financial Services',
          description: 'Seamless integration with modern enterprise tax platforms, ERPs, and compliance pipelines.',
          metric: 'Zero Invoice Discrepancy Errors',
        },
        {
          title: 'HNW Real Estate Concierge Agent',
          category: 'Real Estate',
          description: 'Instant buyer qualification, budget verification, and automated 3D tour scheduling via WhatsApp.',
          metric: '3x Increase in Closing Velocity',
        },
      ],
    },
    proofPoints: {
      title: 'Engineering Rigor Backed by Tangible Metrics',
      subtitle: 'Battle-tested across mission-critical enterprise environments',
      stats: [
        {
          val: '+500',
          label: 'Automations Deployed',
          desc: 'Production-grade AI systems running 24/7 with mission-critical reliability.',
        },
        {
          val: '98%',
          label: 'Client Satisfaction',
          desc: 'Enduring strategic relationships with market leaders and high-growth ventures.',
        },
        {
          val: '+10M',
          label: 'Hours Saved',
          desc: 'Empowering human talent by automating tedious manual data entry and workflows.',
        },
        {
          val: '30-45',
          label: 'Days Time-to-Value',
          desc: 'Rapid scoping, prototype validation, production deployment, and team enablement.',
        },
      ],
    },
    services: {
      badge: 'Core Competencies',
      title: 'Engineered for Enterprise Scale & Autonomous Efficiency',
      subtitle: 'We combine sovereign-compliant infrastructure, advanced LLMs, and agentic autonomy with deep enterprise systems integration.',
      viewAll: 'View Technical Specifications',
      exploreService: 'Explore Architecture',
      deliveryTime: 'Deployment Timeline: 30 to 45 Days',
      operationsTitle: 'Operations Automation',
      operationsDesc: 'Connecting fragmented cross-departmental workflows (ERP, supply chain, CRM, accounting) into self-healing, low-latency automated pipelines.',
      customSystemsTitle: 'Custom Systems & AI Agents',
      customSystemsDesc: 'Custom-built autonomous agents trained on proprietary enterprise knowledge bases, operating under stringent data privacy and regional security rules.',
      growthTitle: 'Growth & Lead Generation',
      growthDesc: 'Automated omnichannel customer acquisition, intelligent lead qualification on WhatsApp & LinkedIn, and 24/7 real-time buyer engagement.',
    },
    successStories: {
      kicker: 'PROVEN CLIENT IMPACT',
      title: 'Measurable Enterprise Outcomes & Client Stories',
      subtitle: 'See how leading enterprises transitioned from manual operational bottlenecks to high-velocity autonomous agents with verifiable ROI.',
      verifiedResults: 'Audited Operational Results',
      viewCaseStudy: 'Explore Full Architecture',
      requestSimilar: 'Calculate Your Projected ROI',
    },
    useCases: {
      badge: 'Verified Deployments',
      title: '10 High-Impact Enterprise Use Cases',
      subtitle: 'Filter our deployment inventory across Healthcare, Logistics, Financial Services, and Real Estate.',
      filterAll: 'All Industries',
      filterIndustry: 'Filter by Industry',
      filterCategory: 'Automation Type',
      searchPlaceholder: 'Search by keyword (e.g., insurance, WhatsApp, ZATCA, real estate)...',
      testDriveCta: 'Simulate Operational ROI',
      roiSimulator: 'Interactive Cost Savings Calculator',
      hoursSaved: 'Monthly Savings',
      timeToValue: 'Deployment Time',
      accuracyRate: 'Model Precision',
      exploreSpecs: 'View Full Specs & Architecture',
    },
    auditTool: {
      badge: 'Interactive AI Diagnostic Tool',
      title: 'Generate Your Custom Automation Feasibility Audit',
      subtitle: 'Powered by advanced AI to diagnose your operational bottlenecks and generate a realistic agentic blueprint with concrete ROI projections.',
      companyPlaceholder: 'Company or Organization Name',
      industryPlaceholder: 'Select Industry (Healthcare, Logistics, Real Estate...)',
      bottleneckPlaceholder: 'Describe the main manual process slowing your team down...',
      goalPlaceholder: 'Primary Target KPI (e.g. cut response time, eliminate manual data entry)',
      generateBtn: 'Generate Instant AI Feasibility Report',
      generatingBtn: 'Analyzing Operational Workflow with AI...',
      resultTitle: 'Recommended Automation Architecture',
      monthlyHoursSaved: 'Projected Monthly Hours Saved',
      roiEstimated: 'Estimated ROI Multiple',
      timeframe: 'Implementation Timeline',
      recommendedStack: 'Recommended Agents & Integrations',
      roadmap: '45-Day Execution Roadmap',
      complianceBadge: 'Regional Compliance Guaranteed',
      bookAuditSession: 'Schedule In-Depth Architectural Review',
    },
    faq: {
      kicker: 'CLARITY FOR DECISION-MAKERS',
      title: 'Frequently Asked Questions & Implementation Guide',
      subtitle: 'Clear, transparent answers on deployment roadmaps, legacy ERP integrations, data sovereignty, security, and proven ROI metrics.',
      searchPlaceholder: 'Search FAQs (e.g., timeline, security, ERP, cost, accuracy)...',
      allCategories: 'All Categories',
      categories: {
        timelines: 'Timelines & Delivery',
        integrations: 'Integrations & Stack',
        security: 'Security & Sovereignty',
        roi: 'Pricing & ROI',
        support: 'Accuracy & SLAs',
      },
      stillHaveQuestions: 'Have a unique integration challenge or custom requirement?',
      chatWithArchitect: 'Live WhatsApp Consultation with a Solutions Architect',
      requestAuditCta: 'Request a Free Technical Feasibility Audit',
    },
    about: {
      badge: 'Who We Are',
      title: 'Precision Engineering Meets High-Growth Business Dynamics',
      mission: 'Velox AI was founded with a single mission: bridging the gap between frontier AI technology and the practical operational realities of modern high-growth enterprises.',
      philosophyTitle: 'Our Engineering Philosophy',
      philosophyDesc: 'We reject generic wrappers and brittle chatbots. We build resilient, sovereign-ready AI systems measured strictly by time saved and revenue unlocked.',
    },
    blog: {
      badge: 'Knowledge Hub',
      title: 'Enterprise AI Strategy & Operational Blueprints',
      subtitle: 'Actionable research and executive playbooks on deploying autonomous AI in enterprise operations.',
      readArticle: 'Read Full Analysis',
      minRead: 'min read',
    },
    newsletter: {
      kicker: 'ENGINEERING & CASE STUDY BRIEFING',
      title: 'Get New AI Automation Case Studies in Your Inbox',
      subtitle: 'Join enterprise technology and operations leaders worldwide. Receive verifiable architecture breakdowns, ROI benchmarks, and lessons learned from production agent deployments.',
      placeholder: 'Enter your enterprise work email (e.g. name@company.com)',
      ctaButton: 'Subscribe to Case Studies',
      submitting: 'Registering Subscription...',
      interestsLabel: 'Select Your Industry Focus:',
      interests: {
        all: 'All Sectors',
        manufacturing: 'Manufacturing & SCADA',
        ecommerce: 'E-commerce & Fulfillment',
        finance: 'Finance, Tax & Invoicing',
        healthcare: 'Healthcare & Insurance',
        realestate: 'Luxury Real Estate',
      },
      frequencyLabel: 'Alert Frequency:',
      frequencyBiweekly: 'Bi-weekly Executive Digest (Deep Case Studies)',
      frequencyInstant: 'Instant Alert on New Case Study Release',
      privacyNote: 'Strictly zero spam. Full compliance with international enterprise data privacy regulations. One-click unsubscribe anytime.',
      successTitle: 'Subscription Confirmed!',
      successMessage: 'Welcome to the Velox AI executive briefing circle. You will receive our newest engineering case studies and ROI blueprints directly.',
      alreadySubscribed: 'You are already registered! Your sector focus and alert preferences have been successfully updated.',
      changeEmail: 'Change email or update preferences',
      freeAuditPrompt: 'Need a customized operational assessment for your organization?',
      requestAuditBtn: 'Request Free Automation Audit',
    },
    contact: {
      badge: 'Accelerate Your Operations',
      title: 'Request a Free Automation Audit',
      subtitle: 'Answer 4 brief questions and our regional solutions engineering team will deliver a comprehensive operational diagnosis.',
      step1: 'Company Profile & Sector',
      step2: 'Operational Bottlenecks',
      step3: 'Tech Stack & Timeline',
      step4: 'Contact Information',
      nextStep: 'Continue to Next Step',
      prevStep: 'Back',
      submitAudit: 'Submit Audit Request',
      whatsappDirect: 'Chat Instantly via WhatsApp',
      successTitle: 'Audit Request Received!',
      successDesc: 'A senior solutions architect from Velox AI will review your submission and reach out within 24 hours.',
    },
    footer: {
      description: 'Velox AI (veloxai.work) — Premier Enterprise AI Automation Agency. Engineering autonomous AI agents that drive operational efficiency.',
      quickLinks: 'Quick Links',
      legal: 'Legal & Compliance',
      privacy: 'Data Sovereignty & Privacy Policy',
      terms: 'Terms of Service',
      allRightsReserved: 'All Rights Reserved © 2026 Velox AI (veloxai.work)',
    },
  },
};
