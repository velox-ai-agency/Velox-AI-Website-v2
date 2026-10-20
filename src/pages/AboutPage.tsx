import React, { useEffect } from 'react';
import { 
  Building2, 
  Linkedin, 
  Instagram, 
  Youtube,
  ArrowRight,
  ArrowLeft,
  FileSearch,
  Sparkles,
  Zap,
  ShieldCheck
} from 'lucide-react';
import { Language, translations } from '../data/translations';
import { companyData } from '../data/companyData';
import { updateMetaTags } from '../utils/seo';
import { VeloxLogo } from '../components/VeloxLogo';

interface AboutPageProps {
  language: Language;
  onRequestAudit: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ language, onRequestAudit }) => {
  const t = translations[language].about;
  const isAr = language === 'ar';

  useEffect(() => {
    updateMetaTags({
      title: isAr
        ? 'عن فيلوكس للذكاء الاصطناعي | وكالة الأتمتة الرائدة لمصر والخليج'
        : 'About Velox AI | Leading AI Automation Agency for Egypt & GCC',
      description: companyData.tagline[language],
      keywords: 'Velox AI, AI automation Egypt, AI chatbot GCC, enterprise AI agency, autonomous agents',
    });
  }, [language, isAr]);

  return (
    <div className="py-16 sm:py-24 bg-[var(--theme-bg-main)] min-h-screen text-[var(--theme-text-body)] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* Hero Banner with Official Logo Highlight */}
        <div className="text-center max-w-3xl mx-auto">
          {/* Official Logo Display */}
          <div className="flex justify-center mb-6">
            <div className="p-3.5 rounded-3xl bg-gradient-to-br from-[#0c182c] to-[#060a12] border border-cyan-400/40 shadow-[0_0_35px_rgba(0,210,255,0.3)] flex items-center justify-center">
              <VeloxLogo size="xl" showText={false} animated={true} variant="original-asset" theme="cyan" />
            </div>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-semibold text-cyan-300 mb-4 font-mono">
            <Building2 className="w-4 h-4 text-[#00d2ff]" />
            <span>{t.badge}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-6">
            {t.title}
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            {t.mission}
          </p>
        </div>

        {/* Brand Asset Spotlight Card (Using User's Provided Logo) */}
        <div className="luxury-card rounded-3xl p-6 sm:p-10 border border-cyan-500/30 shadow-[0_0_40px_rgba(0,210,255,0.15)] flex flex-col md:flex-row items-center gap-8 bg-gradient-to-r from-[#0a1628] via-[#091526] to-[#060e1a]">
          <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-2xl bg-white p-3 shadow-xl shrink-0 border-2 border-cyan-400 flex items-center justify-center overflow-hidden">
            <img
              src="/assets/aistudio/velox-logo_2__84d8ab5d.png"
              alt="Velox AI Official Brand Mark"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="space-y-3 text-center md:text-left rtl:md:text-right">
            <div className="inline-block px-3 py-1 rounded-md bg-[#00d2ff]/10 text-[#00d2ff] border border-cyan-500/40 text-xs font-mono font-bold">
              {isAr ? 'الهوية البصرية الرسمية لفيلوكس' : 'OFFICIAL VELOX AI EMBLEM'}
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              {isAr ? 'رمز السرعة الذكية والأتمتة المستقلة' : 'The Geometry of Velocity & Autonomous Agents'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
              {isAr
                ? 'يجسد شعار فيلوكس تقاطع السرعة الفائقة مع عقد الشبكات العصبية للذكاء الاصطناعي، ليعبر عن رسالتنا في تمكين فرق العمل من التحول نحو مسارات أتمتة ذاتية وسلسة ترفع الإنتاجية إلى أقصى طاقاتها.'
                : 'The Velox mark embodies the convergence of operational velocity with autonomous neural agent networks, symbolizing our commitment to friction-free enterprise automation across Egypt and the GCC.'}
            </p>
          </div>
        </div>

        {/* 4 Core Engineering Values Grid */}
        <div>
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
              {t.philosophyTitle}
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto">
              {t.philosophyDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {companyData.coreValues.map((val, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-gradient-to-b from-[#0c182c] to-[#070e1b] border border-cyan-500/20 hover:border-cyan-400/60 transition-all hover:-translate-y-1 shadow-lg hover:shadow-[0_0_25px_rgba(0,210,255,0.15)] group"
              >
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-[#00d2ff] mb-4 font-bold text-sm font-mono group-hover:bg-cyan-500/20 transition-colors">
                  0{idx + 1}
                </div>
                <h3 className="text-base font-bold text-white mb-2 group-hover:text-cyan-200 transition-colors">
                  {val.title[language]}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {val.desc[language]}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Technology Ecosystem Partners */}
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-[#060e1b] via-[#091b35] to-[#060e1b] border border-cyan-500/30 text-center space-y-6 shadow-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 text-xs font-mono">
            <ShieldCheck className="w-4 h-4 text-[#00d2ff]" />
            <span>{isAr ? 'توافق واعتماد مؤسسي' : 'ENTERPRISE STACK INTEGRATIONS'}</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-white">
            {isAr ? 'التحالفات التقنية والبنى التحتية المعتمدة' : 'Official Enterprise Technology Ecosystem'}
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto">
            {isAr 
              ? 'تتكامل منظومات فيلوكس المخصصة مباشرة مع كبرى بيئات العمل السحابية ونماذج الذكاء الاصطناعي العالمية لضمان أعلى معايير الأمان والاستقرار.'
              : 'Our custom autonomous systems connect directly into major enterprise cloud environments and leading foundation models under stringent data sovereignty boundaries.'}
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-2">
            {companyData.techStackPartners.map((partner, i) => (
              <div key={i} className="p-4 rounded-xl bg-[#060c16]/80 border border-cyan-500/20 hover:border-cyan-400/50 transition-colors">
                <div className="font-bold text-sm text-[#00d2ff]">{partner.name}</div>
                <div className="text-[10px] text-slate-400 mt-1">{partner.role}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Audit CTA Card in Velox Cyber Style */}
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#0c1b33] via-[#081324] to-[#060a12] border border-cyan-500/40 shadow-[0_0_50px_rgba(0,210,255,0.2)] text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-xs font-semibold text-cyan-300 font-mono">
            <Sparkles className="w-4 h-4 text-[#00d2ff]" />
            <span>{isAr ? 'تسليم متكامل خلال 30 إلى 45 يوماً' : '30-45 DAY TIME-TO-VALUE'}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white">
            {isAr ? 'جاهز لنقل عمليات مؤسستك للتشغيل الذاتي؟' : 'Ready to Transform Your Enterprise Operations?'}
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            {isAr 
              ? 'اطلب تدقيق أتمتة مجاني وشامل لعمليات شركتك، وسيقوم مهندس حلول متخصص بدراسة سير العمل وتقديم خارطة طريق مخصصة.'
              : 'Request a free, rigorous automation feasibility audit and let our solutions architects map your high-ROI agentic workflows.'}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              onClick={onRequestAudit}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-[#00d2ff] to-[#1e3a8a] shadow-[0_0_25px_rgba(0,210,255,0.4)] hover:shadow-[0_0_35px_rgba(0,210,255,0.6)] transition-all flex items-center justify-center gap-2 cursor-pointer transform hover:-translate-y-0.5"
            >
              <FileSearch className="w-4 h-4 text-white" />
              <span>{isAr ? 'اطلب تدقيق أتمتة مجاني' : 'Request Free Automation Audit'}</span>
              {isAr ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
            </button>
            <a
              href="https://wa.me/201001668771?text=Hello%20Velox%20AI,%20I%20would%20like%20to%20inquire%20about%20enterprise%20automation%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-semibold text-sm text-white bg-white/5 hover:bg-white/10 border border-cyan-500/30 hover:border-cyan-400 transition-all flex items-center justify-center gap-2"
            >
              <Zap className="w-4 h-4 text-[#00d2ff]" />
              <span>{isAr ? 'محادثة سريعة عبر الواتساب (+201001668771)' : 'WhatsApp Desk (+201001668771)'}</span>
            </a>
          </div>
        </div>

        {/* Official Social Media Channels */}
        <div className="p-8 sm:p-10 rounded-3xl bg-[var(--theme-bg-card)] border border-[var(--theme-border)] text-center space-y-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#00d2ff] mb-2 block">
              {isAr ? 'قنوات التواصل الموثقة' : 'VERIFIED SOCIAL PRESENCE'}
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              {isAr ? 'تابع أخبار وتحديثات أتمتة الذكاء الاصطناعي مع Velox AI' : 'Follow Velox AI Across Official Social Channels'}
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {/* X */}
            <a
              href={companyData.socialLinks.x}
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-2xl bg-white/[0.03] hover:bg-white/[0.08] border border-cyan-500/20 hover:border-cyan-400/50 transition-all flex flex-col items-center gap-3 group"
            >
              <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </div>
              <div className="text-sm font-bold text-white">X (Twitter)</div>
              <div className="text-xs text-cyan-300 font-mono">@VeloxAi92328</div>
            </a>

            {/* LinkedIn */}
            <a
              href={companyData.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-2xl bg-white/[0.03] hover:bg-[#0A66C2]/15 border border-cyan-500/20 hover:border-[#0A66C2]/50 transition-all flex flex-col items-center gap-3 group"
            >
              <div className="w-12 h-12 rounded-xl bg-[#0A66C2]/15 border border-[#0A66C2]/30 flex items-center justify-center text-[#0A66C2] group-hover:scale-110 transition-transform">
                <Linkedin className="w-6 h-6" />
              </div>
              <div className="text-sm font-bold text-white">LinkedIn</div>
              <div className="text-xs text-cyan-300 font-mono">velox-ai-aa</div>
            </a>

            {/* Instagram */}
            <a
              href={companyData.socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-2xl bg-white/[0.03] hover:bg-[#E4405F]/15 border border-cyan-500/20 hover:border-[#E4405F]/50 transition-all flex flex-col items-center gap-3 group"
            >
              <div className="w-12 h-12 rounded-xl bg-[#E4405F]/15 border border-[#E4405F]/30 flex items-center justify-center text-[#E4405F] group-hover:scale-110 transition-transform">
                <Instagram className="w-6 h-6" />
              </div>
              <div className="text-sm font-bold text-white">Instagram</div>
              <div className="text-xs text-cyan-300 font-mono">@veloxai2000</div>
            </a>

            {/* YouTube */}
            <a
              href={companyData.socialLinks.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-2xl bg-white/[0.03] hover:bg-[#FF0000]/15 border border-cyan-500/20 hover:border-[#FF0000]/50 transition-all flex flex-col items-center gap-3 group"
            >
              <div className="w-12 h-12 rounded-xl bg-[#FF0000]/15 border border-[#FF0000]/30 flex items-center justify-center text-[#FF0000] group-hover:scale-110 transition-transform">
                <Youtube className="w-6 h-6" />
              </div>
              <div className="text-sm font-bold text-white">YouTube</div>
              <div className="text-xs text-cyan-300 font-mono">Velox AI Official</div>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};
