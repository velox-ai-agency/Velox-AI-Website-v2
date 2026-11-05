import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  Clock, 
  Calendar, 
  ArrowRight, 
  ArrowLeft, 
  Share2, 
  Check, 
  Tag, 
  FileSearch, 
  Sparkles 
} from 'lucide-react';
import { Language, translations } from '../data/translations';
import { blogPosts, BlogPost } from '../data/blogData';
import { updateMetaTags } from '../utils/seo';
import { BlogNewsletter } from '../components/BlogNewsletter';

interface BlogPageProps {
  language: Language;
  initialPostId?: string;
  onRequestAudit: () => void;
}

export const BlogPage: React.FC<BlogPageProps> = ({ 
  language, 
  initialPostId, 
  onRequestAudit 
}) => {
  const t = translations[language].blog;
  const isAr = language === 'ar';

  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [activePost, setActivePost] = useState<BlogPost | null>(null);
  const [copied, setCopied] = useState(false);

  // Categories
  const categories = ['ALL', 'Healthcare', 'Logistics', 'Financial Services', 'Real Estate'];

  // Handle direct link to post
  useEffect(() => {
    if (initialPostId) {
      const found = blogPosts.find((p) => p.id === initialPostId);
      if (found) {
        setActivePost(found);
      }
    }
  }, [initialPostId]);

  // Update SEO Meta Tags
  useEffect(() => {
    if (activePost) {
      updateMetaTags({
        title: `${activePost.title[language]} | Velox AI Insights`,
        description: activePost.excerpt[language],
        keywords: activePost.tags.join(', ') + ', Velox AI, AI automation',
      });
    } else {
      updateMetaTags({
        title: isAr
          ? 'المقالات والأبحاث الهندسية | فيلوكس للذكاء الاصطناعي'
          : 'Insights & Technical Research | Velox AI',
        description: 'Read the latest research on enterprise AI automation, automated e-invoicing, WhatsApp agents, and sovereign LLMs for high-growth businesses.',
        keywords: 'AI automation research, enterprise AI, e-invoicing automation, WhatsApp AI agents, autonomous workflows',
      });
    }
  }, [language, activePost, isAr]);

  const handleOpenPost = (post: BlogPost) => {
    setActivePost(post);
    window.location.hash = `page=blog&id=${post.id}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleClosePost = () => {
    setActivePost(null);
    window.location.hash = 'page=blog';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const filteredPosts = selectedCategory === 'ALL'
    ? blogPosts
    : blogPosts.filter((p) => p.category.en === selectedCategory || p.category.ar === selectedCategory);

  return (
    <div className="py-16 sm:py-24 bg-[var(--theme-bg-main)] min-h-screen text-[var(--theme-text-body)] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* If Active Post is Open, Display Full Reading Mode */}
        {activePost ? (
          <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-300">
            
            {/* Back button */}
            <div className="flex items-center justify-between pb-6 border-b border-cyan-500/20">
              <button
                onClick={handleClosePost}
                className="text-xs sm:text-sm font-semibold text-[#00d2ff] hover:text-cyan-300 flex items-center gap-2 transition-colors cursor-pointer"
              >
                {isAr ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
                <span>{isAr ? 'العودة إلى كافة المقالات' : 'Back to All Articles'}</span>
              </button>

              <button
                onClick={handleShare}
                className="px-3.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/80 text-xs flex items-center gap-1.5 border border-cyan-500/20 transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#25D366]" /> : <Share2 className="w-3.5 h-3.5 text-[#00d2ff]" />}
                <span>{copied ? (isAr ? 'تم نسخ الرابط!' : 'Link Copied!') : (isAr ? 'مشاركة' : 'Share')}</span>
              </button>
            </div>

            {/* Article Header */}
            <div>
              <div className="inline-block px-3 py-1 rounded-md bg-cyan-500/15 text-[#00d2ff] border border-cyan-500/30 text-xs font-semibold mb-4 font-mono">
                {activePost.category[language]}
              </div>
              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white leading-tight mb-6">
                {activePost.title[language]}
              </h1>

              {/* Author & Meta */}
              <div className="flex items-center gap-4 py-4 border-y border-cyan-500/20 text-xs text-slate-400">
                <img
                  src={activePost.author.avatar}
                  alt={activePost.author.name[language]}
                  className="w-10 h-10 rounded-full border border-cyan-500/40 object-cover"
                />
                <div>
                  <div className="font-bold text-white text-sm">
                    {activePost.author.name[language]}
                  </div>
                  <div className="text-[11px] text-[#00d2ff]">
                    {activePost.author.role[language]}
                  </div>
                </div>
                <div className="ml-auto rtl:mr-auto rtl:ml-0 flex items-center gap-3">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {typeof activePost.publishedDate === 'string' ? activePost.publishedDate : activePost.publishedDate[language]}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {typeof activePost.readTime === 'string' ? activePost.readTime : activePost.readTime[language]}
                  </span>
                </div>
              </div>
            </div>

            {/* Featured Image */}
            <div className="rounded-3xl overflow-hidden border border-cyan-500/20 shadow-2xl h-64 sm:h-96 w-full">
              <img
                src={activePost.coverImage}
                alt={activePost.title[language]}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Article Content Paragraphs */}
            <div className="prose prose-invert max-w-none space-y-6 text-sm sm:text-base text-slate-200 leading-relaxed font-normal">
              {activePost.content[language].map((paragraph, idx) => (
                <p key={idx} className="p-1">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Tags */}
            <div className="pt-6 border-t border-cyan-500/20 flex flex-wrap items-center gap-2">
              <Tag className="w-4 h-4 text-[#00d2ff]" />
              {activePost.tags.map((tag, i) => (
                <span key={i} className="px-2.5 py-1 rounded-lg bg-white/5 border border-cyan-500/15 text-slate-300 text-xs font-mono">
                  #{tag}
                </span>
              ))}
            </div>

            {/* Newsletter Signup for Readers */}
            <BlogNewsletter
              language={language}
              variant="compact"
              onRequestAudit={onRequestAudit}
            />

            {/* Bottom In-article CTA */}
            <div className="p-8 rounded-3xl bg-gradient-to-r from-[#0a182d] via-[#081324] to-[#060e1a] border border-cyan-500/30 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-[0_0_35px_rgba(0,210,255,0.15)]">
              <div>
                <h4 className="text-lg font-bold text-white mb-1">
                  {isAr ? 'هل تواجه تحديات مماثلة في أتمتة مؤسستك؟' : 'Facing similar operational challenges?'}
                </h4>
                <p className="text-xs text-slate-300">
                  {isAr ? 'احجز تدقيق أتمتة مجاني وشامل مع فريق مهندسي فيلوكس.' : 'Schedule a zero-obligation diagnostic session with our regional architects.'}
                </p>
              </div>

              <button
                onClick={onRequestAudit}
                className="px-6 py-3 rounded-xl font-bold text-xs sm:text-sm text-white bg-gradient-to-r from-[#00d2ff] to-[#1e3a8a] shadow-[0_0_20px_rgba(0,210,255,0.4)] hover:shadow-[0_0_30px_rgba(0,210,255,0.6)] shrink-0 cursor-pointer transition-all"
              >
                {translations[language].auditTool.bookAuditSession}
              </button>
            </div>

          </div>
        ) : (
          /* Articles List View */
          <div>
            {/* Header */}
            <div className="text-center max-w-3xl mx-auto mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-semibold text-cyan-300 mb-4 font-mono">
                <BookOpen className="w-4 h-4 text-[#00d2ff]" />
                <span>{t.badge}</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-4">
                {t.title}
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                {t.subtitle}
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
              {categories.map((cat, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#00d2ff] text-black font-bold shadow-[0_0_15px_rgba(0,210,255,0.4)]'
                      : 'bg-[#0a1220] text-slate-300 hover:text-white hover:bg-white/10 border border-cyan-500/20'
                  }`}
                >
                  {cat === 'ALL' ? (isAr ? 'كافة المقالات' : 'All Insights') : cat}
                </button>
              ))}
            </div>

            {/* Posts Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredPosts.map((post) => (
                <div
                  key={post.id}
                  onClick={() => handleOpenPost(post)}
                  className="group rounded-3xl bg-[var(--theme-bg-elevated)] border border-cyan-500/20 hover:border-cyan-400/60 overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-[0_0_35px_rgba(0,210,255,0.2)] hover:-translate-y-1 flex flex-col justify-between"
                >
                  <div>
                    {/* Post Image */}
                    <div className="h-52 w-full overflow-hidden relative">
                      <img
                        src={post.coverImage}
                        alt={post.title[language]}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-4 right-4 rtl:left-4 rtl:right-auto px-3 py-1 rounded-full bg-black/80 backdrop-blur-md border border-cyan-500/30 text-[11px] font-semibold text-cyan-200">
                        {post.category[language]}
                      </div>
                    </div>

                    {/* Post Content */}
                    <div className="p-6 sm:p-8 space-y-3">
                      <div className="flex items-center gap-3 text-xs text-slate-400">
                        <span>{typeof post.publishedDate === 'string' ? post.publishedDate : post.publishedDate[language]}</span>
                        <span>•</span>
                        <span>{typeof post.readTime === 'string' ? post.readTime : post.readTime[language]}</span>
                      </div>

                      <h3 className="text-xl font-bold text-white group-hover:text-cyan-200 transition-colors leading-snug">
                        {post.title[language]}
                      </h3>

                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed line-clamp-3">
                        {post.excerpt[language]}
                      </p>
                    </div>
                  </div>

                  {/* Post Footer */}
                  <div className="px-6 sm:px-8 pb-6 pt-2 flex items-center justify-between border-t border-cyan-500/15">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={post.author.avatar}
                        alt={post.author.name[language]}
                        className="w-7 h-7 rounded-full border border-cyan-500/30 object-cover"
                      />
                      <span className="text-xs text-slate-300 font-medium">
                        {post.author.name[language]}
                      </span>
                    </div>

                    <span className="text-xs font-semibold text-[#00d2ff] group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform flex items-center gap-1">
                      <span>{t.readArticle}</span>
                      {isAr ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
                    </span>
                  </div>

                </div>
              ))}
            </div>

            {/* Newsletter Lead Capture Section for New AI Automation Case Studies */}
            <BlogNewsletter
              language={language}
              variant="section"
              onRequestAudit={onRequestAudit}
            />

          </div>
        )}

      </div>
    </div>
  );
};
