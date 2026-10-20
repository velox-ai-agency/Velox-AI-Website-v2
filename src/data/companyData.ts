export interface TeamMember {
  name: { ar: string; en: string };
  role: { ar: string; en: string };
  bio: { ar: string; en: string };
  avatar: string;
  linkedin: string;
}

export interface RegionalHub {
  city: { ar: string; en: string };
  country: { ar: string; en: string };
  district: { ar: string; en: string };
  address: { ar: string; en: string };
  type: { ar: string; en: string };
  image: string;
  phone: string;
  email: string;
}

export const companyData = {
  name: 'Velox AI',
  domain: 'veloxai.work',
  tagline: {
    ar: 'مساعدو ذكاء اصطناعي لفرق العمل في مصر والخليج',
    en: 'AI assistants for teams in Egypt and the GCC',
  },
  socialLinks: {
    x: 'https://x.com/VeloxAi92328',
    instagram: 'https://www.instagram.com/veloxai2000/',
    linkedin: 'https://www.linkedin.com/company/velox-ai-aa',
    youtube: 'https://www.youtube.com/channel/UC9rOhbnzo9ml8xA3aSUxsiQ',
  },
  founded: '2023',
  proofPoints: {
    automationsDeployed: '500+',
    satisfactionRate: '98%',
    hoursSaved: '10M+',
    timeToValueDays: '30-45 Days',
  },
  coreValues: [
    {
      title: { ar: 'الهندسة العملية أولاً', en: 'Practical Engineering First' },
      desc: {
        ar: 'لا نبيع شعارات رنانة، بل نقيس كل وكيل نطلقه بالساعات الموفرة شهرياً ونسبة خفض التكاليف التشغيلية.',
        en: 'We shun AI hype. Every agentic pipeline is benchmarked against hard monthly hours saved and operational cost reductions.',
      },
    },
    {
      title: { ar: 'سيادة البيانات والامتثال الإقليمي', en: 'Data Sovereignty & Regional Trust' },
      desc: {
        ar: 'أنظمتنا مصممة لتتوافق مع لوائح حماية البيانات في مصر والهيئة الوطنية للأمن السيبراني بالسعودية وقوانين الإمارات.',
        en: 'Built from ground up to comply with Egypt PDPL, Saudi NCA guidelines, and UAE data sovereignty legislation.',
      },
    },
    {
      title: { ar: 'سرعة الإنجاز (30 إلى 45 يوماً)', en: 'Rapid Time-to-Value' },
      desc: {
        ar: 'منهجيتنا الرشيقة تنقل مؤسستك من التدقيق الهندسي إلى التشغيل الإنتاجي خلال 6 أسابيع كحد أقصى.',
        en: 'Our modular deployment framework bridges diagnostic audit to production go-live in under six weeks.',
      },
    },
    {
      title: { ar: 'فهم الثقافة واللهجة المحلية', en: 'Cultural & Dialect Fluency' },
      desc: {
        ar: 'وكلاؤنا يفهمون نبرة التعامل الراقية واللهجات المصرية والخليجية (النجدية، الحجازية، الإماراتية) بطلاقة تامة.',
        en: 'Our conversational engines natively comprehend Egyptian and Gulf Arabic dialects with executive nuance.',
      },
    },
  ],
  hubs: [
    {
      city: { ar: 'القاهرة', en: 'Cairo' },
      country: { ar: 'مصر', en: 'Egypt' },
      district: { ar: 'التجمع الخامس (شارع التسعين)', en: 'New Cairo Tech District (90th St)' },
      address: {
        ar: 'مجمع مكاتب الأعمال الذكية، التجمع الخامس، القاهرة الجديدة',
        en: 'Smart Business Park, South 90th Street, New Cairo',
      },
      type: { ar: 'المقر الهندسي الإقليمي', en: 'Regional Engineering HQ' },
      image: 'https://images.unsplash.com/photo-1572252009286-268acec5ca0a?auto=format&fit=crop&w=800&q=80',
      phone: '+20 100 000 0000',
      email: 'veloxai.work@gmail.com',
    },
    {
      city: { ar: 'الرياض', en: 'Riyadh' },
      country: { ar: 'المملكة العربية السعودية', en: 'Saudi Arabia' },
      district: { ar: 'طريق الملك فهد، حي العليا', en: 'King Fahd Road, Al Olaya' },
      address: {
        ar: 'برج المملكة للأعمال، حي العليا، الرياض 12214',
        en: 'Kingdom Business Tower, Al Olaya, Riyadh 12214',
      },
      type: { ar: 'مركز الشراكات والحلول المؤسسية بالخليج', en: 'GCC Enterprise Solutions Hub' },
      image: 'https://images.unsplash.com/photo-1586724237569-f3d0c1dee8c6?auto=format&fit=crop&w=800&q=80',
      phone: '+966 50 000 0000',
      email: 'veloxai.work@gmail.com',
    },
    {
      city: { ar: 'دبي', en: 'Dubai' },
      country: { ar: 'الإمارات العربية المتحدة', en: 'United Arab Emirates' },
      district: { ar: 'مركز دبي المالي العالمي (DIFC)', en: 'Dubai International Financial Centre (DIFC)' },
      address: {
        ar: 'بوابة مركز دبي المالي، المبنى رقم 4، الطابق 11',
        en: 'Gate Precinct, Building 4, Floor 11, DIFC',
      },
      type: { ar: 'مركز أتمتة النمو والتجارة الفاخرة', en: 'Growth & Luxury Concierge Lab' },
      image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80',
      phone: '+971 50 000 0000',
      email: 'veloxai.work@gmail.com',
    },
  ],
  team: [
    {
      name: { ar: 'د. زياد النجار', en: 'Dr. Ziad El-Naggar' },
      role: { ar: 'المؤسس والرئيس التنفيذي للهندسة', en: 'Founder & Chief Solutions Architect' },
      bio: {
        ar: 'مهندس نظم ومستشار سابق لأتمتة البنى التحتية لكبرى المؤسسات في الخليج ومصر، يحمل دكتوراه في النظم الموزعة.',
        en: 'Systems engineer and former infrastructure consultant for regional conglomerates, PhD in Distributed Systems.',
      },
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
      linkedin: 'https://linkedin.com/in/ziadelnaggar',
    },
    {
      name: { ar: 'نور الزهراني', en: 'Nour Al-Zahrani' },
      role: { ar: 'نائب الرئيس لشراكات الخليج والامتثال', en: 'VP, GCC Partnerships & Compliance' },
      bio: {
        ar: 'خبرة تزيد عن 12 عاماً في قيادة التحول الرقمي للقطاعين المصرفي والصحي بالمملكة العربية السعودية والإمارات.',
        en: 'Over 12 years spearheading digital transformation initiatives across banking & healthcare in KSA and UAE.',
      },
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
      linkedin: 'https://linkedin.com/in/nourzahrani',
    },
    {
      name: { ar: 'م. عمر عبد الرحيم', en: 'Eng. Omar Abdel-Rahim' },
      role: { ar: 'رئيس قسم نماذج الوكلاء والأبحاث', en: 'Head of Autonomous Agent Systems' },
      bio: {
        ar: 'متخصص في تدريب نماذج المعالجة اللغوية الطبيعية العربية وبناء أطر عمل الوكلاء متعددي الخطوات (Multi-Agent Workflows).',
        en: 'Specialized in Arabic LLM adaptation and complex multi-agent reasoning graphs for enterprise throughput.',
      },
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
      linkedin: 'https://linkedin.com/in/omarabdelrahim',
    },
    {
      name: { ar: 'سارة القاسمي', en: 'Sara Al-Qasimi' },
      role: { ar: 'مديرة تجربة العميل والنمو الرقمي', en: 'Director of Growth & Customer Experience' },
      bio: {
        ar: 'قادت إطلاق منظومات التواصل عبر الواتساب لأكثر من 80 علامة تجارية مرموقة في قطاعات العقارات والضيافة والتجزئة.',
        en: 'Pioneered conversational WhatsApp deployment for over 80 prestige brands across hospitality and luxury real estate.',
      },
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80',
      linkedin: 'https://linkedin.com/in/saraalqasimi',
    },
  ],
  techStackPartners: [
    { name: 'Google Cloud & Gemini', role: 'Official AI Infrastructure Partner' },
    { name: 'Meta WhatsApp Cloud', role: 'Verified Business Solution Partner' },
    { name: 'ZATCA & ETA Sandboxes', role: 'Certified Fiscal Integrator' },
    { name: 'Odoo & SAP Gold Alliance', role: 'Enterprise ERP Connectors' },
  ],
};
