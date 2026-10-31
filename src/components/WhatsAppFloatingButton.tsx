import React, { useState } from 'react';
import { MessageCircle, X, Send, ShieldCheck, Sparkles } from 'lucide-react';
import { Language } from '../data/translations';

interface WhatsAppFloatingButtonProps {
  language: Language;
}

export const WhatsAppFloatingButton: React.FC<WhatsAppFloatingButtonProps> = ({ language }) => {
  const [isOpen, setIsOpen] = useState(false);
  const isAr = language === 'ar';

  const phone = '201001668771'; // Official Velox AI WhatsApp

  const presetMessages = [
    {
      label: isAr ? 'طلب تدقيق أتمتة مجاني لمؤسستي' : 'Request Free Automation Audit',
      text: isAr
        ? 'مرحباً فيلوكس للذكاء الاصطناعي، أود طلب تدقيق أتمتة مجاني لعمليات شركتنا.'
        : 'Hello Velox AI, I would like to request a free automation audit for our business.',
    },
    {
      label: isAr ? 'استفسار عن أتمتة العمليات والربط البرمجي' : 'Operations & ERP Automation Inquiry',
      text: isAr
        ? 'مرحباً، أود الاستفسار عن منظومة أتمتة العمليات والربط مع أنظمة الشركة.'
        : 'Hello, I would like to inquire about operations automation and ERP integrations.',
    },
    {
      label: isAr ? 'حلول الفاتورة الإلكترونية والمطابقة الضريبية' : 'Enterprise E-Invoicing & Fiscal Sync',
      text: isAr
        ? 'مرحباً، نرغب في ربط منظومة الفاتورة الإلكترونية وإلغاء أخطاء المطابقة.'
        : 'Hello, we are interested in your enterprise e-invoicing and fiscal tax integration automation.',
    },
    {
      label: isAr ? 'التحدث مع مهندس حلول متخصص الآن' : 'Speak with a Solutions Architect',
      text: isAr
        ? 'مرحباً، أود التحدث مباشرة مع مهندس حلول ذكاء اصطناعي من فيلوكس.'
        : 'Hello, I would like to speak directly with a Velox AI Solutions Architect.',
    },
  ];

  const handleSendPreset = (text: string) => {
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/${phone}?text=${encoded}`, '_blank');
    setIsOpen(false);
  };

  return (
    <div className={`fixed bottom-6 ${isAr ? 'right-6 items-start' : 'left-6 items-end'} z-30 flex flex-col`}>
      
      {/* Quick Chat Popover */}
      {isOpen && (
        <div className="mb-3 w-80 sm:w-96 rounded-2xl bg-[#070d18] border border-cyan-500/40 shadow-[0_15px_50px_rgba(0,0,0,0.9)] overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-200 backdrop-blur-xl">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#0a182d] via-[#091527] to-[#070e1b] p-4 border-b border-cyan-500/20 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-full bg-[#25D366]/20 border border-[#25D366]/40 flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-[#25D366]" />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-[#25D366] ring-2 ring-[#070d18]"></span>
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h4 className="text-sm font-bold text-white">Velox AI Direct Desk</h4>
                  <span className="px-1.5 py-0.2 text-[9px] rounded bg-cyan-500/20 text-[#00d2ff] border border-cyan-500/40 font-mono">
                    ONLINE
                  </span>
                </div>
                <p className="text-[11px] text-slate-300">
                  {isAr ? 'فريق المهندسين متواجد للرد السريع' : 'Solutions team replies in ~5 mins'}
                </p>
              </div>
            </div>
            
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-lg text-white/50 hover:text-white hover:bg-white/10 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="p-4 space-y-3 bg-[#060a12]/95">
            <div className="p-3 rounded-xl bg-white/[0.03] border border-cyan-500/15 text-xs text-slate-200 leading-relaxed">
              <div className="flex items-center gap-1.5 text-[#00d2ff] font-semibold mb-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{isAr ? 'مرحباً بك في فيلوكس للذكاء الاصطناعي' : 'Welcome to Velox AI'}</span>
              </div>
              <p>
                {isAr
                  ? 'اختر أحد المسارات التالية لبدء محادثة مشفرة ومباشرة مع مهندسينا:'
                  : 'Select an option below to initiate a private consultation with our engineering team:'}
              </p>
            </div>

            <div className="space-y-2">
              {presetMessages.map((msg, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendPreset(msg.text)}
                  className="w-full text-left rtl:text-right p-2.5 rounded-xl bg-white/[0.02] hover:bg-cyan-500/10 border border-white/[0.06] hover:border-cyan-400/40 text-xs text-white/90 hover:text-cyan-200 transition-all flex items-center justify-between group cursor-pointer"
                >
                  <span className="line-clamp-1">{msg.label}</span>
                  <Send className="w-3.5 h-3.5 text-[#00d2ff] opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 transition-all" />
                </button>
              ))}
            </div>

            <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[10px] text-slate-400">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-[#25D366]" />
                {isAr ? 'تشفير تام وحماية سرية' : 'Encrypted & Confidential'}
              </span>
              <span className="font-mono text-cyan-300">+20 100 166 8771</span>
            </div>
          </div>
        </div>
      )}

      {/* Floating Pill Button */}
      <div className="flex items-center gap-2">
        {!isOpen && (
          <div className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0a1220]/95 border border-cyan-500/40 text-xs text-cyan-200 shadow-lg backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-[#25D366] animate-ping"></span>
            <span>{isAr ? 'واتساب مباشر للمشاريع' : 'Live WhatsApp Desk'}</span>
          </div>
        )}

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="relative group p-4 rounded-full bg-gradient-to-tr from-[#128C7E] to-[#25D366] text-white shadow-[0_0_25px_rgba(37,211,102,0.4)] hover:shadow-[0_0_35px_rgba(37,211,102,0.6)] transform hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer animate-float"
          aria-label="Open WhatsApp conversation"
        >
          <MessageCircle className="w-7 h-7 text-white fill-white/20" />
          <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#00d2ff] text-black font-bold text-[9px] flex items-center justify-center border-2 border-[#060a12]">
            1
          </span>
        </button>
      </div>

    </div>
  );
};
