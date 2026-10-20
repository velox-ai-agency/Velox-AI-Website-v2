import React, { useState } from 'react';
import { 
  Factory, 
  ShoppingCart, 
  Landmark, 
  ArrowUpRight, 
  CheckCircle2, 
  ShieldCheck, 
  Zap, 
  Activity,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';
import { Language, translations } from '../data/translations';

export type TrustedSectorId = 'ALL' | 'manufacturing' | 'ecommerce' | 'finance';

interface SectorBrand {
  id: string;
  name: { ar: string; en: string };
  sector: 'manufacturing' | 'ecommerce' | 'finance';
  sectorLabel: { ar: string; en: string };
  tagline: { ar: string; en: string };
  automationDeployed: { ar: string; en: string };
  metricHighlight: { ar: string; en: string };
  logoType: 'mark' | 'monogram';
  svgIcon: (color: string) => React.ReactNode;
}

interface TrustedBySectionProps {
  language: Language;
  onRequestAudit: () => void;
  onExploreUseCases?: () => void;
}

export const TrustedBySection: React.FC<TrustedBySectionProps> = ({
  language,
  onRequestAudit,
  onExploreUseCases,
}) => {
  const t = translations[language].trustedBySection;
  const isAr = language === 'ar';
  const [activeSector, setActiveSector] = useState<TrustedSectorId>('ALL');
  const [selectedBrand, setSelectedBrand] = useState<SectorBrand | null>(null);

  // 12 High-fidelity enterprise sector brands (4 for Manufacturing, 4 for E-commerce, 4 for Finance)
  const brands: SectorBrand[] = [
    // --- 1. MANUFACTURING & INDUSTRIAL ---
    {
      id: 'atlas-forge',
      name: { ar: 'أطلس للصناعات الثقيلة', en: 'Atlas Heavy Forge & Industries' },
      sector: 'manufacturing',
      sectorLabel: { ar: 'التصنيع والإنتاج', en: 'Manufacturing' },
      tagline: { ar: 'مجمعات صناعية ومسابك متقدمة', en: 'Heavy Metallurgy & Industrial Automation' },
      automationDeployed: { 
        ar: 'مزامنة إنترنت الأشياء (IoT) مع نظم SCADA وتنبؤ الصيانة الذاتي', 
        en: 'Predictive IoT SCADA Sync & Autonomous Maintenance Scheduling' 
      },
      metricHighlight: { ar: 'تقليص توقف الخطوط 42%', en: '-42% Factory Downtime' },
      logoType: 'mark',
      svgIcon: (color) => (
        <svg viewBox="0 0 100 100" fill="none" className="w-9 h-9" aria-hidden="true">
          <polygon points="50,10 88,32 88,78 50,98 12,78 12,32" stroke={color} strokeWidth="6" strokeLinejoin="round" />
          <circle cx="50" cy="55" r="16" stroke={color} strokeWidth="5" />
          <path d="M50 25v14M50 71v14M26 55h14M60 55h14" stroke={color} strokeWidth="4" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      id: 'vanguard-robotics',
      name: { ar: 'فانغارد للروبوتات والأتمتة', en: 'Vanguard Advanced Robotics' },
      sector: 'manufacturing',
      sectorLabel: { ar: 'التصنيع والإنتاج', en: 'Manufacturing' },
      tagline: { ar: 'خطوط التجميع الروبوتية الدقيقة', en: 'Robotic Assembly & Optical Quality Control' },
      automationDeployed: { 
        ar: 'فحص الجودة البصري الذاتي بالرؤية الحاسوبية على مدار الساعة', 
        en: 'Vision AI Automated Quality Inspection on High-Speed Assembly Lines' 
      },
      metricHighlight: { ar: 'دقة فرز العيوب 99.8%', en: '99.8% Defect Detection' },
      logoType: 'mark',
      svgIcon: (color) => (
        <svg viewBox="0 0 100 100" fill="none" className="w-9 h-9" aria-hidden="true">
          <path d="M20 80L50 20L80 80" stroke={color} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M32 58h36" stroke={color} strokeWidth="5" strokeLinecap="round" />
          <circle cx="50" cy="38" r="6" fill={color} />
          <circle cx="50" cy="72" r="4" fill={color} />
        </svg>
      ),
    },
    {
      id: 'delta-precision',
      name: { ar: 'دلتا للمكونات الدقيقة', en: 'Delta Precision Engineering' },
      sector: 'manufacturing',
      sectorLabel: { ar: 'التصنيع والإنتاج', en: 'Manufacturing' },
      tagline: { ar: 'صناعة المعدات والقطع المعيارية', en: 'Precision Tooling & ISO Assembly Lines' },
      automationDeployed: { 
        ar: 'ربط طلبات المواد الخام وجدولة الماكينات مع ERP أودو وساب', 
        en: 'Autonomous Raw Material Dispatch & ERP Machine Workorder Sync' 
      },
      metricHighlight: { ar: 'توفير 180 ساعة شهرياً', en: '180 hrs saved/mo' },
      logoType: 'mark',
      svgIcon: (color) => (
        <svg viewBox="0 0 100 100" fill="none" className="w-9 h-9" aria-hidden="true">
          <polygon points="50,15 90,85 10,85" stroke={color} strokeWidth="6" strokeLinejoin="round" />
          <polygon points="50,42 72,80 28,80" fill={color} opacity="0.4" />
          <circle cx="50" cy="55" r="4" fill={color} />
        </svg>
      ),
    },
    {
      id: 'gulf-steel',
      name: { ar: 'الخليج للصلب والتصنيع المعدني', en: 'Gulf Steel & Metallurgy' },
      sector: 'manufacturing',
      sectorLabel: { ar: 'التصنيع والإنتاج', en: 'Manufacturing' },
      tagline: { ar: 'إنتاج الصلب والمقاطع الإنشائية بالشرقية', en: 'Structural Steel & Regional Mill Distribution' },
      automationDeployed: { 
        ar: 'إدارة أوزان الحمولات ومطابقة بوالص الشحن عبر بوابات الموازين آلياً', 
        en: 'Autonomous Weighbridge Ticket Verification & Gate Invoicing' 
      },
      metricHighlight: { ar: 'مضاعفة التدفق 3.5x', en: '3.5x Gate Throughput' },
      logoType: 'mark',
      svgIcon: (color) => (
        <svg viewBox="0 0 100 100" fill="none" className="w-9 h-9" aria-hidden="true">
          <rect x="18" y="22" width="64" height="14" rx="3" stroke={color} strokeWidth="5" />
          <rect x="42" y="36" width="16" height="40" stroke={color} strokeWidth="5" />
          <rect x="18" y="76" width="64" height="14" rx="3" stroke={color} strokeWidth="5" />
        </svg>
      ),
    },

    // --- 2. E-COMMERCE & RETAIL ---
    {
      id: 'omnicart',
      name: { ar: 'أومني كارت للتجارة الرقمية', en: 'OmniCart Commerce Network' },
      sector: 'ecommerce',
      sectorLabel: { ar: 'التجارة الإلكترونية والتجزئة', en: 'E-commerce' },
      tagline: { ar: 'منصة بيع متعددة القنوات وسلاسل الإمداد', en: 'Omnichannel D2C & Multi-Warehouse Fulfillment' },
      automationDeployed: { 
        ar: 'تأكيد طلبات الشراء عبر الواتساب وفرز المرتجعات آلياً خلال ثوانٍ', 
        en: 'Autonomous WhatsApp COD Order Confirmation & Returns Triage' 
      },
      metricHighlight: { ar: 'استجابة فورية 4 ثوانٍ', en: '< 4s Customer Triage' },
      logoType: 'mark',
      svgIcon: (color) => (
        <svg viewBox="0 0 100 100" fill="none" className="w-9 h-9" aria-hidden="true">
          <path d="M15 25h12l14 42h36l10-30H35" stroke={color} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="44" cy="78" r="6" fill={color} />
          <circle cx="74" cy="78" r="6" fill={color} />
          <path d="M48 42l10 8 16-16" stroke={color} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      id: 'zenith-fmcg',
      name: { ar: 'زينيث للسلع الاستهلاكية', en: 'Zenith FMCG Logistics' },
      sector: 'ecommerce',
      sectorLabel: { ar: 'التجارة الإلكترونية والتجزئة', en: 'E-commerce' },
      tagline: { ar: 'شبكة توزيع سريعة تغطي القاهرة والرياض', en: 'Rapid FMCG Micro-Hubs & Last-Mile Delivery' },
      automationDeployed: { 
        ar: 'محرك ذكي لتوزيع مسارات التوصيل والتنبؤ الفوري بالنواقص', 
        en: 'Dynamic Micro-Hub Stock Replenishment & Courier Dispatch' 
      },
      metricHighlight: { ar: '+400 ألف شحنة شهرياً', en: '400k+ Orders/mo' },
      logoType: 'mark',
      svgIcon: (color) => (
        <svg viewBox="0 0 100 100" fill="none" className="w-9 h-9" aria-hidden="true">
          <circle cx="50" cy="50" r="38" stroke={color} strokeWidth="5" />
          <path d="M26 36h48L32 64h44" stroke={color} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      id: 'velox-commerce',
      name: { ar: 'سوق إكسبريس للتجزئة', en: 'Souq Express Retail Cloud' },
      sector: 'ecommerce',
      sectorLabel: { ar: 'التجارة الإلكترونية والتجزئة', en: 'E-commerce' },
      tagline: { ar: 'تجزئة إلكترونية ومتاجر سريعة النمو', en: 'Automated Marketplace & Catalog Intelligence' },
      automationDeployed: { 
        ar: 'خوارزمية تسعير ديناميكية وتوليد آلي لوصف المنتجات بالعامية والفصحى', 
        en: 'Dynamic Real-time Algorithmic Pricing & Dialect Catalog Engine' 
      },
      metricHighlight: { ar: '+28% معدل التحويل', en: '+28% Checkout Lift' },
      logoType: 'mark',
      svgIcon: (color) => (
        <svg viewBox="0 0 100 100" fill="none" className="w-9 h-9" aria-hidden="true">
          <path d="M25 35h50l-8 48H33L25 35z" stroke={color} strokeWidth="6" strokeLinejoin="round" />
          <path d="M38 35V26a12 12 0 0 1 24 0v9" stroke={color} strokeWidth="5" strokeLinecap="round" />
          <path d="M50 48v16M42 56h16" stroke={color} strokeWidth="4" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      id: 'nexus-d2c',
      name: { ar: 'نيكسوس للعلامات المباشرة', en: 'Nexus Luxury D2C Group' },
      sector: 'ecommerce',
      sectorLabel: { ar: 'التجارة الإلكترونية والتجزئة', en: 'E-commerce' },
      tagline: { ar: 'متاجر أزياء وعطور فاخرة في الخليج', en: 'Luxury Goods, Apparel & Prestige D2C Portals' },
      automationDeployed: { 
        ar: 'مستشار مبيعات فوري عبر الواتساب مع تكامل مباشر مع بوابات الدفع', 
        en: 'VIP WhatsApp Concierge with Apple Pay & Tabby Checkout Links' 
      },
      metricHighlight: { ar: 'استجابة على مدار الساعة', en: '24/7 VIP Sales' },
      logoType: 'mark',
      svgIcon: (color) => (
        <svg viewBox="0 0 100 100" fill="none" className="w-9 h-9" aria-hidden="true">
          <rect x="22" y="22" width="56" height="56" rx="8" stroke={color} strokeWidth="5" transform="rotate(45 50 50)" />
          <circle cx="50" cy="50" r="10" stroke={color} strokeWidth="4" />
        </svg>
      ),
    },

    // --- 3. FINANCE & FINTECH ---
    {
      id: 'almanar-capital',
      name: { ar: 'المنار كابيتال للاستثمار', en: 'Al-Manar Capital Investment' },
      sector: 'finance',
      sectorLabel: { ar: 'الخدمات المالية والمدفوعات', en: 'Finance' },
      tagline: { ar: 'إدارة الأصول والاستثمار المؤسسي', en: 'Private Equity & Corporate Asset Management' },
      automationDeployed: { 
        ar: 'أتمتة المطابقة المحاسبية بين البنوك ودفاتر الأستاذ بصفر انحراف', 
        en: 'Autonomous Multi-Bank Ledger Reconciliation & Audit Trails' 
      },
      metricHighlight: { ar: 'مطابقة قيود فورية 100%', en: 'Zero Ledger Drift' },
      logoType: 'mark',
      svgIcon: (color) => (
        <svg viewBox="0 0 100 100" fill="none" className="w-9 h-9" aria-hidden="true">
          <path d="M15 85h70M25 85V48M42 85V48M58 85V48M75 85V48M18 48h64M50 18L18 48h64L50 18z" stroke={color} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      id: 'apex-fintech',
      name: { ar: 'أبيكس للمدفوعات الرقمية', en: 'Apex FinTech & Payments' },
      sector: 'finance',
      sectorLabel: { ar: 'الخدمات المالية والمدفوعات', en: 'Finance' },
      tagline: { ar: 'بوابات الفوترة والتحصيل المعتمدة', en: 'Certified Fiscal Integrator & Billing Rails' },
      automationDeployed: { 
        ar: 'الربط التلقائي بمنظومة الفاتورة الإلكترونية المصرية ومرحلة الربط ZATCA بالسعودية', 
        en: 'Instant ZATCA Phase 2 XML/UBL Generation & Egypt ETA Tax API Sync' 
      },
      metricHighlight: { ar: 'امتثال ضريبي كامل 100%', en: '100% Tax Compliant' },
      logoType: 'mark',
      svgIcon: (color) => (
        <svg viewBox="0 0 100 100" fill="none" className="w-9 h-9" aria-hidden="true">
          <path d="M20 70C20 45 45 25 80 25M25 80C55 80 75 60 75 25" stroke={color} strokeWidth="6" strokeLinecap="round" />
          <circle cx="80" cy="25" r="7" fill={color} />
          <circle cx="25" cy="80" r="5" fill={color} />
        </svg>
      ),
    },
    {
      id: 'horizon-banking',
      name: { ar: 'مجموعة هورايزون المصرفية', en: 'Horizon Islamic Banking' },
      sector: 'finance',
      sectorLabel: { ar: 'الخدمات المالية والمدفوعات', en: 'Finance' },
      tagline: { ar: 'حلول تمويل الشركات المتوافقة مع الشريعة', en: 'Sharia-Compliant Corporate Financing & Trade' },
      automationDeployed: { 
        ar: 'فحص اعرف عميلك (KYC) الآلي والتحقق من القوائم السوداء في 30 ثانية', 
        en: 'Instant Autonomous AML Screening & Corporate KYC Extraction' 
      },
      metricHighlight: { ar: 'دقة المطابقة 99.4%', en: '99.4% Compliance Score' },
      logoType: 'mark',
      svgIcon: (color) => (
        <svg viewBox="0 0 100 100" fill="none" className="w-9 h-9" aria-hidden="true">
          <circle cx="50" cy="50" r="36" stroke={color} strokeWidth="5" />
          <path d="M50 20v60M20 50h60" stroke={color} strokeWidth="5" strokeLinecap="round" />
          <circle cx="50" cy="50" r="18" stroke={color} strokeWidth="4" />
        </svg>
      ),
    },
    {
      id: 'trustline-clearing',
      name: { ar: 'تراست لاين للمقاصة والتحويل', en: 'TrustLine Fiscal Clearing' },
      sector: 'finance',
      sectorLabel: { ar: 'الخدمات المالية والمدفوعات', en: 'Finance' },
      tagline: { ar: 'شبكة تسويات مالية عبر الحدود في الخليج', en: 'Cross-Border B2B Escrow & Instant Settlements' },
      automationDeployed: { 
        ar: 'معالجة تسويات العملات الأجنبية وتوثيق العقود الذكية خلال أجزاء من الثانية', 
        en: 'Sub-Second Multi-Currency Batch Settlements & Contract Auditing' 
      },
      metricHighlight: { ar: 'زمن التسوية 0.2 ثانية', en: '0.2s Settlement' },
      logoType: 'mark',
      svgIcon: (color) => (
        <svg viewBox="0 0 100 100" fill="none" className="w-9 h-9" aria-hidden="true">
          <path d="M50 15L85 30v25c0 22-15 42-35 48-20-6-35-26-35-48V30l35-15z" stroke={color} strokeWidth="5" strokeLinejoin="round" />
          <path d="M36 52l10 10 18-18" stroke={color} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
  ];

  const filteredBrands = activeSector === 'ALL'
    ? brands
    : brands.filter((b) => b.sector === activeSector);

  return (
    <section 
      id="trusted-by"
      className="py-16 sm:py-20 bg-[var(--theme-bg-main)] border-b border-cyan-500/10 relative overflow-hidden transition-colors duration-300"
    >
      {/* Background radial cyber ambient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[250px] bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div className="max-w-2xl">
            {/* Clean unboxed text kicker without pill boxes */}
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#00d2ff] mb-2 font-bold">
              <ShieldCheck className="w-4 h-4 text-[#00d2ff]" />
              <span>{t.kicker}</span>
              <span className="opacity-40" aria-hidden="true">·</span>
              <span className="text-slate-400 font-normal">
                {isAr ? 'مصر والسعودية والإمارات' : 'Egypt & GCC Deployments'}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
              {t.title}
            </h2>

            <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
              {t.subtitle}
            </p>
          </div>

          {/* Interactive Sector Segmented Buttons */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#0a1220] border border-cyan-500/20 self-start md:self-auto shrink-0 shadow-lg">
            <button
              onClick={() => setActiveSector('ALL')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 cursor-pointer ${
                activeSector === 'ALL'
                  ? 'bg-gradient-to-r from-[#00d2ff] to-[#0284c7] text-white shadow-[0_0_15px_rgba(0,210,255,0.4)]'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {t.sectors.all}
            </button>

            <button
              onClick={() => setActiveSector('manufacturing')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 cursor-pointer ${
                activeSector === 'manufacturing'
                  ? 'bg-gradient-to-r from-[#00d2ff] to-[#0284c7] text-white shadow-[0_0_15px_rgba(0,210,255,0.4)]'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Factory className="w-3.5 h-3.5" />
              <span>{t.sectors.manufacturing}</span>
            </button>

            <button
              onClick={() => setActiveSector('ecommerce')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 cursor-pointer ${
                activeSector === 'ecommerce'
                  ? 'bg-gradient-to-r from-[#00d2ff] to-[#0284c7] text-white shadow-[0_0_15px_rgba(0,210,255,0.4)]'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>{t.sectors.ecommerce}</span>
            </button>

            <button
              onClick={() => setActiveSector('finance')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 cursor-pointer ${
                activeSector === 'finance'
                  ? 'bg-gradient-to-r from-[#00d2ff] to-[#0284c7] text-white shadow-[0_0_15px_rgba(0,210,255,0.4)]'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Landmark className="w-3.5 h-3.5" />
              <span>{t.sectors.finance}</span>
            </button>
          </div>
        </div>

        {/* Grayscale Enterprise Sector Logos Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {filteredBrands.map((brand) => {
            const isSelected = selectedBrand?.id === brand.id;

            return (
              <div
                key={brand.id}
                onClick={() => setSelectedBrand(isSelected ? null : brand)}
                className={`group relative rounded-2xl p-5 border cursor-pointer transition-all duration-300 flex flex-col justify-between overflow-hidden bg-[#09111e]/90 hover:bg-[#0c1626] ${
                  isSelected
                    ? 'border-[#00d2ff] shadow-[0_0_30px_rgba(0,210,255,0.3)] ring-1 ring-[#00d2ff]/50 -translate-y-0.5'
                    : 'border-cyan-500/15 hover:border-cyan-400/50 hover:shadow-[0_0_20px_rgba(0,210,255,0.15)] hover:-translate-y-0.5'
                }`}
              >
                {/* Top: Grayscale vector logo + Sector tag */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    {/* Grayscale SVG icon that shines to cyan on hover or selection */}
                    <div 
                      className={`transition-all duration-300 p-2 rounded-xl bg-white/[0.03] border border-white/5 ${
                        isSelected 
                          ? 'grayscale-0 opacity-100 scale-105 border-cyan-400/40 bg-cyan-500/10' 
                          : 'grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 group-hover:border-cyan-400/30 group-hover:bg-cyan-500/5'
                      }`}
                    >
                      {brand.svgIcon(isSelected ? '#00d2ff' : '#cbd5e1')}
                    </div>

                    {/* Unboxed subtle sector label */}
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 group-hover:text-cyan-300 transition-colors">
                      {brand.sectorLabel[language]}
                    </span>
                  </div>

                  {/* Brand Typography (Crisp, High-Contrast Grayscale) */}
                  <h3 className="text-sm font-bold text-slate-200 group-hover:text-white transition-colors leading-tight mb-1">
                    {brand.name[language]}
                  </h3>

                  <p className="text-[11px] text-slate-400 leading-snug line-clamp-1 mb-3">
                    {brand.tagline[language]}
                  </p>
                </div>

                {/* Bottom: Hard enterprise metric & automation tag */}
                <div className="pt-3 border-t border-white/5 flex items-center justify-between text-[11px]">
                  <span className="font-mono text-[#25D366] font-semibold text-[11px]">
                    {brand.metricHighlight[language]}
                  </span>

                  <span className="inline-flex items-center text-[10px] font-mono text-cyan-400/80 group-hover:text-[#00d2ff] transition-colors">
                    <span>{isAr ? 'عرض المنظومة' : 'View Spec'}</span>
                    {isAr ? <ChevronLeft className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Brand Modal / Expanded Drawer Detail */}
        {selectedBrand && (
          <div className="mt-6 p-6 rounded-2xl bg-gradient-to-r from-[#0a1728] via-[#091524] to-[#070e1a] border border-cyan-500/40 shadow-[0_0_35px_rgba(0,210,255,0.2)] animate-in fade-in slide-in-from-top-3 duration-200">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              
              <div className="flex items-start sm:items-center gap-4">
                <div className="p-3 rounded-2xl bg-cyan-500/10 border border-cyan-400/30 text-[#00d2ff] shrink-0">
                  {selectedBrand.svgIcon('#00d2ff')}
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#00d2ff]">
                    <span className="font-bold">{selectedBrand.sectorLabel[language]}</span>
                    <span className="opacity-40">·</span>
                    <span className="text-slate-300">{selectedBrand.metricHighlight[language]}</span>
                  </div>
                  <h4 className="text-base sm:text-lg font-bold text-white">
                    {selectedBrand.name[language]}
                  </h4>
                  <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
                    <span className="text-cyan-300 font-semibold">{isAr ? 'المنظومة المنفذة: ' : 'Deployed Architecture: '}</span>
                    {selectedBrand.automationDeployed[language]}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <button
                  onClick={onRequestAudit}
                  className="px-5 py-2.5 rounded-xl font-bold text-xs text-white bg-gradient-to-r from-[#00d2ff] to-[#1e3a8a] shadow-[0_0_20px_rgba(0,210,255,0.4)] hover:shadow-[0_0_25px_rgba(0,210,255,0.6)] flex items-center gap-1.5 cursor-pointer transition-all"
                >
                  <Zap className="w-3.5 h-3.5 text-white" />
                  <span>{isAr ? 'طلب منظومة مماثلة لمؤسستك' : 'Request Similar Automation'}</span>
                </button>

                <button
                  onClick={() => setSelectedBrand(null)}
                  className="px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-colors cursor-pointer"
                >
                  {isAr ? 'إغلاق' : 'Close'}
                </button>
              </div>

            </div>
          </div>
        )}

        {/* Bottom Proof Strip with unboxed clean typography */}
        <div className="mt-8 pt-6 border-t border-cyan-500/10 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-3">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#00d2ff] shrink-0" />
            <span>{t.statsSummary}</span>
          </div>

          <div className="flex items-center gap-3 text-[11px] font-mono text-slate-400">
            <span>{t.verifiedBadge}</span>
            <span aria-hidden="true">·</span>
            <span className="text-cyan-300">ISO 27001 & Regional PDPL Aligned</span>
          </div>
        </div>

      </div>
    </section>
  );
};
