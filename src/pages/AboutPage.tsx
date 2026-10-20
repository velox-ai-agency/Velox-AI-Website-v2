import React, { useEffect } from 'react';
import { 
  Building2, 
  MapPin, 
  ShieldCheck, 
  Users, 
  Linkedin, 
  Award, 
  Sparkles, 
  Cpu, 
  Globe2, 
  Phone, 
  Mail,
  CheckCircle2,
  Layers,
  ArrowRight,
  ArrowLeft,
  Instagram,
  Youtube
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
        ? 'عن فيلوكس للذكاء الاصطناعي | وكالة الأتمتة لمصر والخليج'
        : 'About Velox AI | AI Automation Agency for Egypt & GCC',
      description: companyData.tagline[language] + ' — Regional presence in Cairo, Riyadh, and Dubai.',
      keywords: 'Velox AI, AI automation Egypt, AI chatbot GCC, Cairo AI agency, Riyadh AI automation, Dubai DIFC AI',
    });
  }, [language, isAr]);

  return (
    <div className="py-16 sm:py-24 bg-[#060a12] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        
        {/* Hero Banner with Official Logo Highlight */}
        <div className="text-center max-w-3xl mx-auto">
          {/* Official Logo Display */}
          <div className="flex justify-center mb-6">
            <div className="p-3 rounded-3xl bg-gradient-to-br from-[#0e1d33] to-[#070d18] border border-cyan-500/40 shadow-[0_0_35px_rgba(0,210,255,0.25)] flex items-center justify-center">
              <VeloxLogo size="xl" showText={false} animated={true} />
            </div>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-semibold text-cyan-200 mb-4 font-mono">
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

        {/* Brand Asset Spotlight Card */}
        <div className="luxury-card rounded-3xl p-6 sm:p-10 border border-cyan-500/20 shadow-2xl flex flex-col md:flex-row items-center gap-8 bg-gradient-to-r from-[#0a1628] to-[#060e1a]">
          <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-2xl bg-white p-3 shadow-xl shrink-0 border-2 border-cyan-400 flex items-center justify-center overflow-hidden">
            <img
              src="/assets/aistudio/velox-logo_2__84d8ab5d.png"
              alt="Velox AI Official Brand Mark"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="space-y-3 text-center md:text-left">
            <div className="inline-block px-2.5 py-0.5 rounded bg-[#00d2ff]/10 text-[#00d2ff] border border-cyan-500/30 text-[11px] font-mono font-bold">
              {isAr ? 'الهوية البصرية الرسمية لفيلوكس' : 'OFFICIAL VELOX AI EMBLEM'}
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              {isAr ? 'رمز السرعة الذكية والأتمتة المستقلة' : 'The Geometry of Velocity & Autonomous Agents'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
              {isAr
                ? 'يجسد شعار فيلوكس تقاطع السرعة الفائقة (حرف V المندفع بسهم تسارع) مع عقد الشبكات العصبية للذكاء الاصطناعي (العقد الزرقاء السماوية)، ليعبر عن رسالتنا في تمكين فرق العمل من الانتقال للتشغيل الذاتي فائق السرعة.'
                : 'The Velox mark embodies the convergence of operational velocity (the forward-accelerating V chevron) with autonomous neural agent networks (the electric cyan nodes), symbolizing our commitment to friction-free enterprise automation across Egypt and the GCC.'}
            </p>
          </div>
        </div>

        {/* 4 Core Values Grid */}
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
                className="p-6 rounded-2xl bg-gradient-to-b from-[#0c182c] to-[#070e1b] border border-cyan-500/15 hover:border-cyan-400/50 transition-all hover:-translate-y-1"
              >
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-[#00d2ff] mb-4 font-bold text-sm font-mono">
                  0{idx + 1}
                </div>
                <h3 className="text-base font-bold text-white mb-2">
                  {val.title[language]}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {val.desc[language]}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Regional Hubs (Cairo, Riyadh, Dubai) */}
        <div>
          <div className="text-center mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-[#00d2ff] mb-2 block">
              {isAr ? 'تواجد إقليمي راسخ' : 'REGIONAL INFRASTRUCTURE'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              {t.hubsTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {companyData.hubs.map((hub, idx) => (
              <div
                key={idx}
                className="luxury-card rounded-3xl overflow-hidden border border-cyan-500/20 hover:border-cyan-400/60 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="h-48 w-full overflow-hidden relative">
                    <img
                      src={hub.image}
                      alt={hub.city[language]}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-black/80 backdrop-blur-md border border-cyan-500/30 text-[11px] font-semibold text-cyan-200">
                      {hub.type[language]}
                    </div>
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-2 text-[#00d2ff] text-xs font-semibold">
                      <MapPin className="w-4 h-4" />
                      <span>{hub.city[language]} — {hub.country[language]}</span>
                    </div>

                    <h3 className="text-lg font-bold text-white">
                      {hub.district[language]}
                    </h3>

                    <p className="text-xs text-slate-300 leading-relaxed">
                      {hub.address[language]}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0 border-t border-white/5 mt-4 text-xs text-slate-400 space-y-1.5">
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-[#00d2ff]" />
                    <span>{hub.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-[#00d2ff]" />
                    <span>{hub.email}</span>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>

        {/* Leadership Team */}
        <div>
          <div className="text-center mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-[#00d2ff] mb-2 block">
              {isAr ? 'كفاءات هندسية رائدة' : 'EXECUTIVE ARCHITECTS'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              {t.teamTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {companyData.team.map((member, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-[#0a1424] border border-cyan-500/15 hover:border-cyan-400/50 transition-all text-center group"
              >
                <div className="w-24 h-24 rounded-full mx-auto mb-4 overflow-hidden border-2 border-cyan-500/30 group-hover:border-[#00d2ff] transition-all">
                  <img
                    src={member.avatar}
                    alt={member.name[language]}
                    className="w-full h-full object-cover"
                  />
                </div>

                <h3 className="text-base font-bold text-white mb-1 group-hover:text-cyan-200 transition-colors">
                  {member.name[language]}
                </h3>

                <div className="text-[11px] font-semibold text-[#00d2ff] mb-3">
                  {member.role[language]}
                </div>

                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                  {member.bio[language]}
                </p>

                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5 text-[#00d2ff]" />
                  <span>LinkedIn Profile</span>
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Technology Ecosystem Partners */}
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-[#060e1b] via-[#091b35] to-[#060e1b] border border-cyan-500/30 text-center space-y-6">
          <h3 className="text-xl sm:text-2xl font-bold text-white">
            {isAr ? 'التحالفات التقنية والبنى التحتية المعتمدة' : 'Official Enterprise Technology Ecosystem'}
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {companyData.techStackPartners.map((partner, i) => (
              <div key={i} className="p-4 rounded-xl bg-[#060c16]/80 border border-cyan-500/20">
                <div className="font-bold text-sm text-[#00d2ff]">{partner.name}</div>
                <div className="text-[10px] text-slate-400 mt-1">{partner.role}</div>
              </div>
            ))}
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
              className="p-5 rounded-2xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 hover:border-white/30 transition-all flex flex-col items-center gap-3 group"
            >
              <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </div>
              <div className="text-sm font-bold text-white">X (Twitter)</div>
              <div className="text-xs text-slate-400 font-mono">@VeloxAi92328</div>
            </a>

            {/* LinkedIn */}
            <a
              href={companyData.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-2xl bg-white/[0.03] hover:bg-[#0A66C2]/15 border border-white/10 hover:border-[#0A66C2]/50 transition-all flex flex-col items-center gap-3 group"
            >
              <div className="w-12 h-12 rounded-xl bg-[#0A66C2]/15 border border-[#0A66C2]/30 flex items-center justify-center text-[#0A66C2] group-hover:scale-110 transition-transform">
                <Linkedin className="w-6 h-6" />
              </div>
              <div className="text-sm font-bold text-white">LinkedIn</div>
              <div className="text-xs text-slate-400 font-mono">velox-ai-aa</div>
            </a>

            {/* Instagram */}
            <a
              href={companyData.socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-2xl bg-white/[0.03] hover:bg-[#E4405F]/15 border border-white/10 hover:border-[#E4405F]/50 transition-all flex flex-col items-center gap-3 group"
            >
              <div className="w-12 h-12 rounded-xl bg-[#E4405F]/15 border border-[#E4405F]/30 flex items-center justify-center text-[#E4405F] group-hover:scale-110 transition-transform">
                <Instagram className="w-6 h-6" />
              </div>
              <div className="text-sm font-bold text-white">Instagram</div>
              <div className="text-xs text-slate-400 font-mono">@veloxai2000</div>
            </a>

            {/* YouTube */}
            <a
              href={companyData.socialLinks.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-2xl bg-white/[0.03] hover:bg-[#FF0000]/15 border border-white/10 hover:border-[#FF0000]/50 transition-all flex flex-col items-center gap-3 group"
            >
              <div className="w-12 h-12 rounded-xl bg-[#FF0000]/15 border border-[#FF0000]/30 flex items-center justify-center text-[#FF0000] group-hover:scale-110 transition-transform">
                <Youtube className="w-6 h-6" />
              </div>
              <div className="text-sm font-bold text-white">YouTube</div>
              <div className="text-xs text-slate-400 font-mono">Velox AI Official</div>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};
