import React, { useState, useRef, useEffect } from 'react';
import { 
  MessageSquare, 
  X, 
  Send, 
  Loader2, 
  Trash2, 
  Sparkles, 
  ShieldCheck, 
  ArrowLeft, 
  ArrowRight,
  ExternalLink,
  ChevronDown,
  Bot,
  Zap,
  Minimize2,
  Maximize2
} from 'lucide-react';
import { Language, translations } from '../data/translations';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: string;
}

interface VeloxChatbotProps {
  language: Language;
  onRequestAudit: () => void;
}

export const VeloxChatbot: React.FC<VeloxChatbotProps> = ({
  language,
  onRequestAudit,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [model, setModel] = useState<'gemini-3.8-flash' | 'gemini-3.1-flash-lite'>('gemini-3.8-flash');
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const isAr = language === 'ar';

  const defaultGreeting: ChatMessage = {
    id: 'welcome',
    role: 'model',
    content: isAr
      ? `مرحباً بك في **Velox AI**! 👋\nأنا مساعدك الذكي لاستشارات الأتمتة وأنظمة الذكاء الاصطناعي لفرق العمل في **مصر ودول مجلس التعاون الخليجي**.\n\nيمكنني مساعدتك في:\n- استكشاف فرص الأتمتة لقطاعك (رعاية صحية، لوجستيات، مالية، عقارات)\n- تفاصيل خطة التسليم المضمونة خلال **30 إلى 45 يوماً**\n- الامتثال للسيادة الرقمية (لوائح مصر PDPL، والسعودية NCA، والإمارات)\n\nكيف يمكنني مساعدتك في تسريع نمو أعمالك اليوم؟`
      : `Welcome to **Velox AI**! 👋\nI am your enterprise solutions consultant for AI automation across **Egypt and the GCC**.\n\nI can assist you with:\n- Scoping high-ROI automations for your industry (Healthcare, Logistics, Fintech, Real Estate)\n- Our guaranteed **30-45 day time-to-value** implementation framework\n- Sovereign compliance (Egypt PDPL, Saudi NCA & ZATCA Phase 2, UAE Data Office)\n\nHow can we accelerate your operations today?`,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  };

  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    try {
      const stored = localStorage.getItem('velox_chat_history');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore
    }
    return [defaultGreeting];
  });

  // Keep chat history stored
  useEffect(() => {
    try {
      localStorage.setItem('velox_chat_history', JSON.stringify(messages));
    } catch {
      // ignore
    }
  }, [messages]);

  // Scroll to bottom on new messages
  useEffect(() => {
    if (isOpen && !isMinimized) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, isMinimized, isLoading]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen && !isMinimized) {
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [isOpen, isMinimized]);

  const handleClearHistory = () => {
    setMessages([defaultGreeting]);
    localStorage.removeItem('velox_chat_history');
  };

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputMessage).trim();
    if (!text || isLoading) return;

    const userMsg: ChatMessage = {
      id: `usr_${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInputMessage('');
    setIsLoading(true);

    try {
      // Send conversation thread to backend
      const payloadMessages = newMessages
        .filter((m) => m.id !== 'welcome')
        .map((m) => ({
          role: m.role,
          content: m.content,
        }));

      // If user starts directly, ensure at least one message
      if (payloadMessages.length === 0) {
        payloadMessages.push({ role: 'user', content: text });
      }

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: payloadMessages,
          language,
          model,
        }),
      });

      const data = await res.json();
      const botReply = data.reply || (isAr ? 'تم استلام استفسارك، ولكن تعذر توليد الإجابة.' : 'Received inquiry, but failed to generate reply.');

      const botMsg: ChatMessage = {
        id: `bot_${Date.now()}`,
        role: 'model',
        content: botReply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error('Chat error:', err);
      const errorMsg: ChatMessage = {
        id: `err_${Date.now()}`,
        role: 'model',
        content: isAr
          ? 'عذراً، حدث انقطاع في الاتصال بالخادم. يمكنك التواصل فوراً مع فريق الدعم عبر الواتساب على 201000000000+ أو تجربة طلب تدقيق أتمتة مجاني.'
          : 'Sorry, connection delay occurred. Please connect directly with our engineers via WhatsApp (+201000000000) or request a free automation audit.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const starterSuggestions = isAr
    ? [
        'كيف تساعد فيلوكس في أتمتة الواتساب للقطاع العقاري؟',
        'ما هي تفاصيل خطة التسليم خلال 30-45 يوماً؟',
        'كيف نربط الفاتورة الإلكترونية مع ZATCA والضرائب؟',
        'أريد طلب تدقيق أتمتة مجاني لشركتي',
      ]
    : [
        'How does Velox automate WhatsApp for luxury real estate?',
        'What does the 30-45 day delivery guarantee include?',
        'How do you integrate with ZATCA Phase 2 & Egyptian Tax Authority?',
        'I want to request a free automation audit',
      ];

  return (
    <>
      {/* Floating Trigger Button with User's Provided Logo */}
      <div className="fixed bottom-6 right-6 rtl:left-6 rtl:right-auto z-40 flex items-center gap-3">
        {!isOpen && (
          <button
            onClick={() => setIsOpen(true)}
            className="group relative flex items-center gap-3 px-4 py-3 rounded-full bg-gradient-to-r from-[#0a1526] to-[#070d18] border border-cyan-500/40 shadow-[0_0_30px_rgba(0,210,255,0.35)] hover:shadow-[0_0_40px_rgba(0,210,255,0.6)] hover:border-cyan-400 transition-all duration-300 transform hover:-translate-y-1 cursor-pointer"
            aria-label="Open Velox AI Assistant"
          >
            {/* User's exact provided logo in circular badge */}
            <div className="relative w-9 h-9 rounded-full bg-white p-1 shadow-md border border-cyan-400/50 shrink-0 overflow-hidden group-hover:scale-105 transition-transform">
              <img
                src="/assets/aistudio/velox-logo_2__84d8ab5d.png"
                alt="Velox AI"
                className="w-full h-full object-contain"
              />
            </div>

            <div className="flex flex-col text-left rtl:text-right">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-bold text-white tracking-wide">
                  {isAr ? 'مساعد فيلوكس الذكي' : 'Velox AI Assistant'}
                </span>
                <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse"></span>
              </div>
              <span className="text-[10px] text-cyan-300 font-mono">
                {isAr ? 'استشرنا فوراً • Gemini' : 'Live Consulting • Gemini'}
              </span>
            </div>
          </button>
        )}
      </div>

      {/* Main Chatbot Window */}
      {isOpen && (
        <div 
          className={`fixed z-50 transition-all duration-300 ${
            isMinimized 
              ? 'bottom-6 right-6 rtl:left-6 rtl:right-auto w-80 rounded-2xl shadow-2xl overflow-hidden'
              : 'bottom-4 right-4 rtl:left-4 rtl:right-auto w-[94vw] sm:w-[460px] max-w-[480px] h-[86vh] sm:h-[650px] max-h-[700px] rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.8)] border border-cyan-500/30 backdrop-blur-2xl bg-[#070d18]/95 overflow-hidden flex flex-col'
          }`}
        >
          {/* Header */}
          <div className="px-4 py-3.5 bg-gradient-to-r from-[#0a182d] via-[#091527] to-[#060e1a] border-b border-cyan-500/20 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              {/* User's Provided Logo */}
              <div className="w-10 h-10 rounded-xl bg-white p-1 shadow-md border border-cyan-400/40 shrink-0 overflow-hidden">
                <img
                  src="/assets/aistudio/velox-logo_2__84d8ab5d.png"
                  alt="Velox AI"
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold text-white tracking-tight">
                    {isAr ? 'مستشار فيلوكس للذكاء الاصطناعي' : 'Velox AI Enterprise Assistant'}
                  </h3>
                </div>
                <div className="flex items-center gap-2 text-[11px] text-slate-300">
                  <span className="flex items-center gap-1 text-[#10b981] font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-ping"></span>
                    <span>{isAr ? 'متصل الآن' : 'Online'}</span>
                  </span>
                  <span>•</span>
                  <span className="text-cyan-300 font-mono text-[10px]">
                    {model === 'gemini-3.8-flash' ? 'gemini-3.8-flash' : 'gemini-3.1-flash-lite'}
                  </span>
                </div>
              </div>
            </div>

            {/* Header Action Controls */}
            <div className="flex items-center gap-1">
              <button
                onClick={handleClearHistory}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                title={isAr ? 'مسح المحادثة' : 'Clear Chat History'}
              >
                <Trash2 className="w-4 h-4" />
              </button>

              <button
                onClick={() => setIsMinimized(!isMinimized)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                title={isMinimized ? (isAr ? 'تكبير' : 'Expand') : (isAr ? 'تصغير' : 'Minimize')}
              >
                {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
              </button>

              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                title={isAr ? 'إغلاق' : 'Close'}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {!isMinimized && (
            <>
              {/* Sub-header Controls: Model Selection Toggle & Audit CTA */}
              <div className="px-4 py-2 bg-[#091220]/80 border-b border-cyan-500/10 flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] text-slate-400 font-mono uppercase">Model:</span>
                  <button
                    onClick={() => setModel(model === 'gemini-3.8-flash' ? 'gemini-3.1-flash-lite' : 'gemini-3.8-flash')}
                    className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-[10px] font-mono text-cyan-300 transition-colors"
                    title="Toggle Gemini Model Engine"
                  >
                    <Zap className="w-2.5 h-2.5" />
                    <span>{model === 'gemini-3.8-flash' ? '3.8-Flash (Deep)' : '3.1-Lite (Fast)'}</span>
                  </button>
                </div>

                <button
                  onClick={() => {
                    setIsOpen(false);
                    onRequestAudit();
                  }}
                  className="text-[11px] font-semibold text-cyan-400 hover:text-cyan-200 flex items-center gap-1 transition-colors"
                >
                  <Sparkles className="w-3 h-3 text-cyan-400" />
                  <span>{isAr ? 'طلب تدقيق أتمتة' : 'Request Free Audit'}</span>
                </button>
              </div>

              {/* Message Thread Scroll Area */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs sm:text-sm">
                {messages.map((msg) => {
                  const isUser = msg.role === 'user';
                  return (
                    <div
                      key={msg.id}
                      className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
                    >
                      {!isUser && (
                        <div className="w-7 h-7 rounded-lg bg-white p-0.5 shadow-sm border border-cyan-500/40 shrink-0 self-start mt-0.5 overflow-hidden">
                          <img
                            src="/assets/aistudio/velox-logo_2__84d8ab5d.png"
                            alt="Velox AI"
                            className="w-full h-full object-contain"
                          />
                        </div>
                      )}

                      <div
                        className={`max-w-[85%] rounded-2xl p-3.5 leading-relaxed shadow-md ${
                          isUser
                            ? 'bg-gradient-to-r from-cyan-600 to-blue-700 text-white rounded-br-xs'
                            : 'bg-[#0d1b30] text-slate-200 border border-cyan-500/20 rounded-bl-xs'
                        }`}
                      >
                        {/* Text Content with simple formatting */}
                        <div className="whitespace-pre-line break-words text-xs sm:text-sm">
                          {msg.content}
                        </div>

                        <div
                          className={`mt-1.5 text-[9px] font-mono ${
                            isUser ? 'text-cyan-100/70 text-right' : 'text-slate-400 text-left rtl:text-right'
                          }`}
                        >
                          {msg.timestamp}
                        </div>
                      </div>
                    </div>
                  );
                })}

                {isLoading && (
                  <div className="flex gap-3 justify-start items-center text-xs text-slate-400">
                    <div className="w-7 h-7 rounded-lg bg-white p-0.5 shadow-sm border border-cyan-500/40 shrink-0 overflow-hidden">
                      <img
                        src="/assets/aistudio/velox-logo_2__84d8ab5d.png"
                        alt="Velox AI"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="rounded-2xl bg-[#0d1b30] border border-cyan-500/20 px-4 py-2.5 flex items-center gap-2">
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-cyan-400" />
                      <span className="font-mono text-xs text-cyan-200">
                        {isAr ? 'جاري التحليل واستدعاء Gemini...' : 'Analyzing with Gemini...'}
                      </span>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Quick Starter Suggestions */}
              {messages.length <= 2 && (
                <div className="px-4 pb-2 border-t border-white/5 pt-2">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                    {isAr ? 'استفسارات مقترحة:' : 'Suggested topics:'}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {starterSuggestions.map((suggestion, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSendMessage(suggestion)}
                        className="text-left rtl:text-right px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-cyan-500/15 border border-white/10 hover:border-cyan-500/30 text-[11px] text-slate-300 hover:text-cyan-200 transition-colors cursor-pointer"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Chat Input Bar */}
              <div className="p-3 bg-[#0a1526] border-t border-cyan-500/20">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendMessage();
                  }}
                  className="flex items-end gap-2"
                >
                  <textarea
                    ref={inputRef}
                    rows={1}
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder={
                      isAr
                        ? 'اطرح استفسارك حول الأتمتة لـ Velox AI...'
                        : 'Ask Velox AI about your automation roadmap...'
                    }
                    className="flex-1 max-h-28 min-h-[42px] px-3.5 py-2.5 rounded-xl bg-[#060c16] border border-cyan-500/25 focus:border-cyan-400 focus:outline-none text-white text-xs sm:text-sm placeholder:text-slate-500 resize-none"
                  />

                  <button
                    type="submit"
                    disabled={!inputMessage.trim() || isLoading}
                    className={`p-2.5 rounded-xl flex items-center justify-center transition-all cursor-pointer ${
                      inputMessage.trim() && !isLoading
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg hover:shadow-cyan-500/40'
                        : 'bg-white/5 text-slate-500 cursor-not-allowed'
                    }`}
                    title={isAr ? 'إرسال' : 'Send'}
                  >
                    {isLoading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : isAr ? (
                      <ArrowLeft className="w-4 h-4" />
                    ) : (
                      <Send className="w-4 h-4" />
                    )}
                  </button>
                </form>

                {/* Footer disclaimer */}
                <div className="mt-1.5 flex items-center justify-between text-[10px] text-slate-500 px-1 font-mono">
                  <span>Powered by Gemini 3.8</span>
                  <a
                    href="https://wa.me/201000000000"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan-400 hover:underline flex items-center gap-1"
                  >
                    <span>WhatsApp</span>
                    <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
};
