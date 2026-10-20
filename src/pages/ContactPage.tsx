import React, { useState, useEffect } from 'react';
import { 
  Send, 
  MessageSquare, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft, 
  ShieldCheck, 
  FileSearch,
  Instagram,
  Linkedin,
  Youtube,
  AlertCircle,
  Zap
} from 'lucide-react';
import { Language, translations } from '../data/translations';
import { updateMetaTags } from '../utils/seo';
import { companyData } from '../data/companyData';

interface ContactPageProps {
  language: Language;
  prefillData?: any;
}

export const ContactPage: React.FC<ContactPageProps> = ({ language, prefillData }) => {
  const t = translations[language].contact;
  const isAr = language === 'ar';

  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 4;

  // Form State
  const [formData, setFormData] = useState({
    companyName: prefillData?.companyName || '',
    industry: prefillData?.industry || '',
    country: isAr ? 'مصر' : 'Egypt',
    teamSize: '10-50',
    bottleneck: prefillData?.bottleneck || '',
    targetMetric: '',
    currentTechStack: '',
    timeline: '30-45 Days',
    fullName: '',
    email: '',
    phone: '',
    notes: '',
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [requestId, setRequestId] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    updateMetaTags({
      title: isAr
        ? 'طلب تدقيق أتمتة مجاني | تواصل مع فيلوكس للذكاء الاصطناعي'
        : 'Request a Free Automation Audit | Contact Velox AI',
      description: 'Schedule your comprehensive enterprise AI automation diagnosis for operations in Egypt and the GCC.',
      keywords: 'AI automation Egypt, AI chatbot GCC, automation audit, contact Velox AI',
    });
  }, [language, isAr]);

  const handleChange = (field: string, val: string) => {
    setFormData((prev) => ({ ...prev, [field]: val }));
  };

  const handleNext = () => {
    setError(null);
    if (currentStep === 1) {
      if (!formData.companyName || !formData.industry) {
        setError(isAr ? 'يرجى إدخال اسم الشركة واختيار القطاع' : 'Please provide company name and industry');
        return;
      }
    } else if (currentStep === 2) {
      if (!formData.bottleneck) {
        setError(isAr ? 'يرجى وصف أبرز عملية يدوية أو اختناق تشغيلي' : 'Please describe your main operational bottleneck');
        return;
      }
    } else if (currentStep === 4) {
      if (!formData.fullName || !formData.email || !formData.phone) {
        setError(isAr ? 'يرجى إدخال الاسم، البريد الإلكتروني، ورقم الواتساب' : 'Please provide full name, email, and WhatsApp number');
        return;
      }
    }
    if (currentStep < totalSteps) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    setError(null);
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.phone) {
      setError(isAr ? 'يرجى استكمال بيانات التواصل' : 'Please complete contact details');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          company: formData.companyName,
          industry: formData.industry,
          message: `Bottleneck: ${formData.bottleneck} | Target: ${formData.targetMetric} | Stack: ${formData.currentTechStack} | Timeline: ${formData.timeline} | Team: ${formData.teamSize} | Country: ${formData.country}`,
        }),
      });

      const data = await response.json();
      setRequestId(data.requestId || `VLX-${Date.now().toString().slice(-6)}`);
      setSubmitted(true);
    } catch (err: any) {
      console.error(err);
      setError(
        isAr
          ? 'حدث خطأ في الإرسال. يمكنك مراسلتنا فوراً عبر الواتساب لتأكيد طلبك (+201001668771).'
          : 'Submission failed. Please message us directly via WhatsApp (+201001668771) to submit your audit request.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDirectWhatsApp = () => {
    const text = isAr
      ? `مرحباً فيلوكس للذكاء الاصطناعي، أود طلب تدقيق أتمتة لشركة: ${formData.companyName || 'مؤسستنا'}\nالقطاع: ${formData.industry || 'عام'}\nالعائق الحالي: ${formData.bottleneck || 'أتمتة العمليات'}\nالتواصل: ${formData.fullName} - ${formData.phone}`
      : `Hello Velox AI, I would like to request an automation audit for: ${formData.companyName || 'Our Company'}\nIndustry: ${formData.industry || 'General'}\nBottleneck: ${formData.bottleneck || 'Operations'}\nContact: ${formData.fullName} - ${formData.phone}`;

    window.open(`https://wa.me/201001668771?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="py-16 sm:py-24 bg-[var(--theme-bg-main)] min-h-screen text-[var(--theme-text-body)] transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-semibold text-cyan-300 mb-4 font-mono">
            <FileSearch className="w-4 h-4 text-[#00d2ff]" />
            <span>{t.badge}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-4">
            {t.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Form Container */}
        <div className="luxury-card rounded-3xl p-6 sm:p-10 border border-cyan-500/25 bg-[var(--theme-bg-elevated)] shadow-[0_0_50px_rgba(0,0,0,0.8)] relative">
          
          {!submitted ? (
            <div>
              {/* Stepper Progress Bar */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-3 text-xs font-semibold">
                  <span className="text-cyan-300 font-mono">
                    {isAr ? `الخطوة ${currentStep} من ${totalSteps}: ` : `Step ${currentStep} of ${totalSteps}: `}
                    {currentStep === 1 && t.step1}
                    {currentStep === 2 && t.step2}
                    {currentStep === 3 && t.step3}
                    {currentStep === 4 && t.step4}
                  </span>
                  <span className="font-mono text-cyan-400 font-bold">
                    {Math.round((currentStep / totalSteps) * 100)}%
                  </span>
                </div>

                <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#00d2ff] to-[#38bdf8] transition-all duration-300 shadow-[0_0_10px_rgba(0,210,255,0.8)]"
                    style={{ width: `${(currentStep / totalSteps) * 100}%` }}
                  ></div>
                </div>
              </div>

              {/* Step 1: Company Profile & Industry */}
              {currentStep === 1 && (
                <div className="space-y-6 animate-in fade-in duration-200">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="contact-company" className="block text-xs font-semibold text-slate-200 uppercase tracking-wider mb-2">
                        {isAr ? 'اسم الشركة أو المؤسسة *' : 'Company Name *'}
                      </label>
                      <input
                        id="contact-company"
                        name="companyName"
                        type="text"
                        required
                        value={formData.companyName}
                        onChange={(e) => handleChange('companyName', e.target.value)}
                        placeholder={isAr ? 'مثال: شركة النيل للخدمات اللوجستية' : 'e.g. Nile Logistics Corp'}
                        className="w-full bg-[#0a1220] border border-cyan-500/20 focus:border-[#00d2ff] rounded-xl py-3 px-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-[#00d2ff]"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-industry" className="block text-xs font-semibold text-slate-200 uppercase tracking-wider mb-2">
                        {isAr ? 'القطاع الرئيسي *' : 'Industry Sector *'}
                      </label>
                      <select
                        id="contact-industry"
                        name="industry"
                        value={formData.industry}
                        onChange={(e) => handleChange('industry', e.target.value)}
                        className="w-full bg-[#0a1220] border border-cyan-500/20 focus:border-[#00d2ff] rounded-xl py-3 px-4 text-sm text-white focus:outline-none cursor-pointer"
                      >
                        <option value="" disabled>{isAr ? '-- اختر القطاع --' : '-- Select Industry --'}</option>
                        <option value="Healthcare">{isAr ? 'الرعاية الصحية والمستشفيات' : 'Healthcare'}</option>
                        <option value="Logistics">{isAr ? 'اللوجستيات والشحن' : 'Logistics'}</option>
                        <option value="Financial Services">{isAr ? 'الخدمات المالية والتأمين' : 'Financial Services'}</option>
                        <option value="Real Estate">{isAr ? 'العقارات والتطوير' : 'Real Estate'}</option>
                        <option value="Retail">{isAr ? 'التجزئة والتجارة الإلكترونية' : 'Retail & E-Commerce'}</option>
                        <option value="Other">{isAr ? 'قطاع آخر' : 'Other'}</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="contact-country" className="block text-xs font-semibold text-slate-200 uppercase tracking-wider mb-2">
                        {isAr ? 'الدولة / النطاق المستهدف' : 'Country / Primary Market'}
                      </label>
                      <select
                        id="contact-country"
                        name="country"
                        value={formData.country}
                        onChange={(e) => handleChange('country', e.target.value)}
                        className="w-full bg-[#0a1220] border border-cyan-500/20 focus:border-[#00d2ff] rounded-xl py-3 px-4 text-sm text-white focus:outline-none cursor-pointer"
                      >
                        <option value="Egypt">{isAr ? 'مصر' : 'Egypt'}</option>
                        <option value="Saudi Arabia">{isAr ? 'المملكة العربية السعودية' : 'Saudi Arabia'}</option>
                        <option value="UAE">{isAr ? 'الإمارات العربية المتحدة' : 'United Arab Emirates'}</option>
                        <option value="Qatar">{isAr ? 'قطر' : 'Qatar'}</option>
                        <option value="Kuwait">{isAr ? 'الكويت' : 'Kuwait'}</option>
                        <option value="Other">{isAr ? 'دولة أخرى' : 'Other'}</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="contact-teamsize" className="block text-xs font-semibold text-slate-200 uppercase tracking-wider mb-2">
                        {isAr ? 'حجم فريق العمل الإجمالي' : 'Total Company Size'}
                      </label>
                      <select
                        id="contact-teamsize"
                        name="teamSize"
                        value={formData.teamSize}
                        onChange={(e) => handleChange('teamSize', e.target.value)}
                        className="w-full bg-[#0a1220] border border-cyan-500/20 focus:border-[#00d2ff] rounded-xl py-3 px-4 text-sm text-white focus:outline-none cursor-pointer"
                      >
                        <option value="1-10">1 - 10 {isAr ? 'موظفين' : 'employees'}</option>
                        <option value="11-50">11 - 50 {isAr ? 'موظفاً' : 'employees'}</option>
                        <option value="51-200">51 - 200 {isAr ? 'موظفاً' : 'employees'}</option>
                        <option value="200+">+200 {isAr ? 'موظف (مؤسسة كبرى)' : 'employees (Enterprise)'}</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Bottleneck Details */}
              {currentStep === 2 && (
                <div className="space-y-6 animate-in fade-in duration-200">
                  <div>
                    <label htmlFor="contact-bottleneck" className="block text-xs font-semibold text-slate-200 uppercase tracking-wider mb-2">
                      {isAr ? 'صف العملية اليدوية أو العائق التشغيلي الأبرز *' : 'Describe the primary manual operational bottleneck *'}
                    </label>
                    <textarea
                      id="contact-bottleneck"
                      name="bottleneck"
                      required
                      rows={4}
                      value={formData.bottleneck}
                      onChange={(e) => handleChange('bottleneck', e.target.value)}
                      placeholder={isAr ? 'مثال: يتلقى فريقنا مئات الاستفسارات على الواتساب والمكالمات لحجز المواعيد وتأكيد أوراق التأمين، ويستغرق الرد ساعات طويلة...' : 'e.g. Our team receives hundreds of booking and claims inquiries daily, taking hours to manually match against policies in our ERP...'}
                      className="w-full bg-[#0a1220] border border-cyan-500/20 focus:border-[#00d2ff] rounded-xl p-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-[#00d2ff] resize-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-metric" className="block text-xs font-semibold text-slate-200 uppercase tracking-wider mb-2">
                      {isAr ? 'المعيار أو الهدف الرئيسي المطلوب تحقيقه' : 'Primary Target Metric (KPI)'}
                    </label>
                    <input
                      id="contact-metric"
                      name="targetMetric"
                      type="text"
                      value={formData.targetMetric}
                      onChange={(e) => handleChange('targetMetric', e.target.value)}
                      placeholder={isAr ? 'مثال: خفض زمن الاستجابة إلى أقل من دقيقة، وتوفير 200 ساعة عمل شهرياً' : 'e.g. Reduce response latency to <60s, reclaim 200 staff hours monthly'}
                      className="w-full bg-[#0a1220] border border-cyan-500/20 focus:border-[#00d2ff] rounded-xl py-3 px-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-[#00d2ff]"
                    />
                  </div>
                </div>
              )}

              {/* Step 3: Tech Stack & Desired Timeline */}
              {currentStep === 3 && (
                <div className="space-y-6 animate-in fade-in duration-200">
                  <div>
                    <label htmlFor="contact-tech" className="block text-xs font-semibold text-slate-200 uppercase tracking-wider mb-2">
                      {isAr ? 'الأنظمة والبرمجيات المستخدمة حالياً (ERP, CRM)' : 'Current Software Stack (ERP, CRM, Databases)'}
                    </label>
                    <input
                      id="contact-tech"
                      name="currentTechStack"
                      type="text"
                      value={formData.currentTechStack}
                      onChange={(e) => handleChange('currentTechStack', e.target.value)}
                      placeholder={isAr ? 'مثال: Odoo, SAP, Salesforce, WhatsApp Business, Excel' : 'e.g. SAP B1, Odoo, HubSpot, WhatsApp, Oracle'}
                      className="w-full bg-[#0a1220] border border-cyan-500/20 focus:border-[#00d2ff] rounded-xl py-3 px-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-[#00d2ff]"
                    />
                  </div>

                  <div>
                    <label id="contact-timeline-label" className="block text-xs font-semibold text-slate-200 uppercase tracking-wider mb-2">
                      {isAr ? 'الجدول الزمني المستهدف للنشر والتشغيل' : 'Target Go-Live Timeline'}
                    </label>
                    <div role="group" aria-labelledby="contact-timeline-label" className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {['30-45 Days (Recommended)', 'Within 60 Days', 'Immediate Pilot (14 Days)'].map((opt, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => handleChange('timeline', opt)}
                          className={`p-3 rounded-xl text-xs font-semibold text-center border transition-all cursor-pointer ${
                            formData.timeline === opt
                              ? 'bg-cyan-500/20 border-[#00d2ff] text-cyan-200 font-bold shadow-[0_0_15px_rgba(0,210,255,0.3)]'
                              : 'bg-white/[0.02] border-white/10 text-slate-400 hover:bg-white/5'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Contact Information */}
              {currentStep === 4 && (
                <div className="space-y-6 animate-in fade-in duration-200">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="contact-fullname" className="block text-xs font-semibold text-slate-200 uppercase tracking-wider mb-2">
                        {isAr ? 'الاسم الكامل *' : 'Full Name *'}
                      </label>
                      <input
                        id="contact-fullname"
                        name="fullName"
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) => handleChange('fullName', e.target.value)}
                        placeholder={isAr ? 'مثال: م. أحمد منصور' : 'e.g. Ahmed Mansour'}
                        className="w-full bg-[#0a1220] border border-cyan-500/20 focus:border-[#00d2ff] rounded-xl py-3 px-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-[#00d2ff]"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-200 uppercase tracking-wider mb-2">
                        {isAr ? 'البريد الإلكتروني للعمل *' : 'Work Email *'}
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        placeholder="name@company.com"
                        className="w-full bg-[#0a1220] border border-cyan-500/20 focus:border-[#00d2ff] rounded-xl py-3 px-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-[#00d2ff]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-semibold text-slate-200 uppercase tracking-wider mb-2">
                      {isAr ? 'رقم الهاتف / الواتساب المباشر *' : 'Direct Phone / WhatsApp *'}
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      placeholder="+20 100 166 8771"
                      className="w-full bg-[#0a1220] border border-cyan-500/20 focus:border-[#00d2ff] rounded-xl py-3 px-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-[#00d2ff]"
                    />
                  </div>
                </div>
              )}

              {error && (
                <div className="mt-4 p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-300 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {/* Navigation Controls */}
              <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between gap-4">
                {currentStep > 1 ? (
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="px-5 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-colors cursor-pointer"
                  >
                    {t.prevStep}
                  </button>
                ) : (
                  <div></div>
                )}

                {currentStep < totalSteps ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="px-6 py-2.5 rounded-xl font-bold text-xs sm:text-sm text-white bg-gradient-to-r from-[#00d2ff] to-[#1e3a8a] shadow-[0_0_20px_rgba(0,210,255,0.4)] hover:shadow-[0_0_30px_rgba(0,210,255,0.6)] transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>{t.nextStep}</span>
                    {isAr ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={loading}
                    className="px-8 py-3 rounded-xl font-bold text-xs sm:text-sm text-white bg-gradient-to-r from-[#00d2ff] via-[#0284c7] to-[#1e3a8a] shadow-[0_0_25px_rgba(0,210,255,0.4)] hover:shadow-[0_0_35px_rgba(0,210,255,0.6)] disabled:opacity-50 flex items-center gap-2 cursor-pointer"
                  >
                    {loading ? (
                      <span>{isAr ? 'جاري الإرسال...' : 'Submitting...'}</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4 text-white" />
                        <span>{t.submitAudit}</span>
                      </>
                    )}
                  </button>
                )}
              </div>

              {/* Alternative Direct WhatsApp */}
              <div className="mt-8 pt-6 border-t border-white/5 text-center">
                <span className="text-xs text-slate-400 block mb-3 font-mono">
                  {isAr ? 'أو تواصل فورياً دون ملء النموذج:' : 'OR INITIATE INSTANT CHAT:'}
                </span>
                <button
                  type="button"
                  onClick={handleDirectWhatsApp}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-[#25D366] bg-[#25D366]/10 hover:bg-[#25D366]/20 border border-[#25D366]/30 transition-colors cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{t.whatsappDirect} (+201001668771)</span>
                </button>

                {/* Social media connections */}
                <div className="mt-4 pt-4 border-t border-white/5 flex flex-wrap items-center justify-center gap-2.5">
                  <span className="text-[11px] text-slate-400 w-full sm:w-auto">
                    {isAr ? 'تابع قنوات فيلوكس الرسمية:' : 'Connect on official channels:'}
                  </span>
                  
                  <a
                    href={companyData.socialLinks.x}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white border border-white/10 text-[11px] transition-colors"
                  >
                    <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                    </svg>
                    <span>@VeloxAi92328</span>
                  </a>

                  <a
                    href={companyData.socialLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-[#0A66C2]/20 text-white hover:text-[#0A66C2] border border-white/10 text-[11px] transition-colors"
                  >
                    <Linkedin className="w-3 h-3" />
                    <span>velox-ai-aa</span>
                  </a>

                  <a
                    href={companyData.socialLinks.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-[#E4405F]/20 text-white hover:text-[#E4405F] border border-white/10 text-[11px] transition-colors"
                  >
                    <Instagram className="w-3 h-3" />
                    <span>@veloxai2000</span>
                  </a>

                  <a
                    href={companyData.socialLinks.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-[#FF0000]/20 text-white hover:text-[#FF0000] border border-white/10 text-[11px] transition-colors"
                  >
                    <Youtube className="w-3 h-3" />
                    <span>YouTube</span>
                  </a>
                </div>
              </div>

            </div>
          ) : (
            /* Success confirmation card */
            <div className="text-center py-12 space-y-6 animate-in fade-in duration-300">
              <div className="w-16 h-16 rounded-full bg-[#25D366]/20 border border-[#25D366]/40 flex items-center justify-center text-[#25D366] mx-auto shadow-[0_0_25px_rgba(37,211,102,0.3)]">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                  {t.successTitle}
                </h2>
                <p className="text-sm text-slate-300 max-w-lg mx-auto">
                  {t.successDesc}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#0a1220] border border-cyan-500/20 max-w-sm mx-auto text-xs text-slate-300 space-y-1">
                <div>{isAr ? 'الرقم المرجعي للطلب:' : 'Reference ID:'} <span className="font-mono text-[#00d2ff] font-bold">{requestId}</span></div>
                <div>{isAr ? 'الشركة:' : 'Company:'} {formData.companyName}</div>
                <div>{isAr ? 'الجدول الزمني:' : 'Timeline:'} {formData.timeline}</div>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  onClick={handleDirectWhatsApp}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl font-bold text-xs text-white bg-[#25D366]/20 hover:bg-[#25D366]/30 border border-[#25D366]/40 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4 text-[#25D366]" />
                  <span>{isAr ? 'متابعة الطلب عبر الواتساب فوراً' : 'Follow up via WhatsApp Now'}</span>
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
