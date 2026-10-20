import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  Clock, 
  Calendar, 
  User, 
  ArrowRight, 
  ArrowLeft, 
  Tag, 
  X, 
  Share2, 
  Check, 
  Sparkles,
  ChevronRight
} from 'lucide-react';
import { Language, translations } from '../data/translations';
import { blogPosts, BlogPost } from '../data/blogData';
import { updateMetaTags } from '../utils/seo';

interface BlogPageProps {
  language: Language;
  initialPostId?: string;
  onRequestAudit: () => void;
}

export const BlogPage: React.FC<BlogPageProps> = ({
  language,
  initialPostId,
  onRequestAudit,
}) => {
  const t = translations[language].blog;
  const isAr = language === 'ar';

  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [activePost, setActivePost] = useState<BlogPost | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialPostId) {
      const found = blogPosts.find((p) => p.slug === initialPostId || p.id === initialPostId);
      if (found) {
        setActivePost(found);
      }
    }
  }, [initialPostId]);

  useEffect(() => {
    if (activePost) {
      updateMetaTags({
        title: `${activePost.title[language]} | Velox AI Insights`,
        description: activePost.excerpt[language],
        keywords: activePost.tags.join(', '),
      });
    } else {
      updateMetaTags({
        title: isAr
          ? 'مركز المعرفة والأبحاث في الذكاء الاصطناعي المؤسسي | فيلوكس'
          : 'Enterprise AI Research & Strategic Insights | Velox AI',
        description: 'Actionable research on deploying autonomous AI, data sovereignty (PDPL/NCA), and WhatsApp workflows in Egypt & GCC.',
        keywords: 'AI automation Egypt, AI chatbot GCC, Sovereign AI, ZATCA AI, Real Estate AI',
      });
    }
  }, [activePost, language, isAr]);

  const categories = isAr
    ? ['ALL', 'الاستراتيجية والأمن', 'العقارات والنمو', 'المالية والامتثال', 'الهندسة والمنهجية']
    : ['ALL', 'Strategy & Compliance', 'Real Estate & Growth', 'FinTech & Tax Ops', 'Engineering & Delivery'];

  const filteredPosts = blogPosts.filter((post) => {
    if (selectedCategory === 'ALL') return true;
    return post.category[language] === selectedCategory;
  });

  const handleOpenPost = (post: BlogPost) => {
    setActivePost(post);
    window.location.hash = `page=blog&id=${post.slug}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleClosePost = () => {
    setActivePost(null);
    window.location.hash = 'page=blog';
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: activePost?.title[language],
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="py-16 sm:py-24 bg-[#07070a] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* If Active Post is Open, Display Full Reading Mode */}
        {activePost ? (
          <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-300">
            
            {/* Back button */}
            <div className="flex items-center justify-between pb-6 border-b border-white/10">
              <button
                onClick={handleClosePost}
                className="text-xs sm:text-sm font-semibold text-[#d4af37] hover:text-[#f3e5ab] flex items-center gap-2 transition-colors cursor-pointer"
              >
                {isAr ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
                <span>{isAr ? 'العودة إلى كافة المقالات' : 'Back to All Articles'}</span>
              </button>

              <button
                onClick={handleShare}
                className="px-3.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/80 text-xs flex items-center gap-1.5 border border-white/10 transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#25D366]" /> : <Share2 className="w-3.5 h-3.5 text-[#d4af37]" />}
                <span>{copied ? (isAr ? 'تم نسخ الرابط!' : 'Link Copied!') : (isAr ? 'مشاركة' : 'Share')}</span>
              </button>
            </div>

            {/* Article Header */}
            <div>
              <div className="inline-block px-3 py-1 rounded-md bg-[#d4af37]/10 text-[#d4af37] border border-[#d4af37]/30 text-xs font-semibold mb-4">
                {activePost.category[language]}
              </div>
              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white leading-tight mb-6">
                {activePost.title[language]}
              </h1>

              {/* Author & Meta */}
              <div className="flex items-center gap-4 py-4 border-y border-white/10 text-xs text-white/60">
                <img
                  src={activePost.author.avatar}
                  alt={activePost.author.name[language]}
                  className="w-10 h-10 rounded-full border border-[#d4af37]/40 object-cover"
                />
                <div>
                  <div className="font-bold text-white text-sm">
                    {activePost.author.name[language]}
                  </div>
                  <div className="text-[11px] text-[#d4af37]">
                    {activePost.author.role[language]}
                  </div>
                </div>
                <div className="ml-auto flex items-center gap-3">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {activePost.publishedDate}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {activePost.readTime}
                  </span>
                </div>
              </div>
            </div>

            {/* Featured Image */}
            <div className="rounded-3xl overflow-hidden border border-white/10 shadow-2xl h-64 sm:h-96 w-full">
              <img
                src={activePost.coverImage}
                alt={activePost.title[language]}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Article Content Paragraphs */}
            <div className="prose prose-invert max-w-none space-y-6 text-sm sm:text-base text-white/80 leading-relaxed font-normal">
              {activePost.content[language].map((paragraph, idx) => (
                <p key={idx} className="p-1">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Tags */}
            <div className="pt-6 border-t border-white/10 flex flex-wrap items-center gap-2">
              <Tag className="w-4 h-4 text-[#d4af37]" />
              {activePost.tags.map((tag, i) => (
                <span key={i} className="px-2.5 py-1 rounded-lg bg-white/5 text-white/60 text-xs font-mono">
                  #{tag}
                </span>
              ))}
            </div>

            {/* Bottom In-article CTA */}
            <div className="p-8 rounded-3xl bg-gradient-to-r from-[#171722] to-[#121218] border border-[#d4af37]/30 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div>
                <h4 className="text-lg font-bold text-white mb-1">
                  {isAr ? 'هل تواجه تحديات مماثلة في أتمتة مؤسستك؟' : 'Facing similar operational challenges?'}
                </h4>
                <p className="text-xs text-white/60">
                  {isAr ? 'احجز تدقيق أتمتة مجاني وشامل مع فريق مهندسي فيلوكس.' : 'Schedule a zero-obligation diagnostic session with our regional architects.'}
                </p>
              </div>

              <button
                onClick={onRequestAudit}
                className="px-6 py-3 rounded-xl font-bold text-xs sm:text-sm text-black bg-gradient-to-r from-[#FFF0CA] via-[#D4AF37] to-[#AA820A] shadow-lg shrink-0 cursor-pointer"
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
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/30 text-xs font-semibold text-[#f3e5ab] mb-4">
                <BookOpen className="w-4 h-4 text-[#d4af37]" />
                <span>{t.badge}</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-4">
                {t.title}
              </h1>
              <p className="text-base sm:text-lg text-white/60 leading-relaxed">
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
                      ? 'bg-[#d4af37] text-black font-bold shadow-md'
                      : 'bg-[#121217] text-white/70 hover:text-white hover:bg-white/10 border border-white/5'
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
                  className="group rounded-3xl bg-gradient-to-b from-[#131319] via-[#0d0d12] to-[#0a0a0e] border border-white/10 hover:border-[#d4af37]/50 overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-[0_0_35px_rgba(212,175,55,0.18)] hover:-translate-y-1 flex flex-col justify-between"
                >
                  <div>
                    {/* Post Image */}
                    <div className="h-52 w-full overflow-hidden relative">
                      <img
                        src={post.coverImage}
                        alt={post.title[language]}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/10 text-[11px] font-semibold text-[#f3e5ab]">
                        {post.category[language]}
                      </div>
                    </div>

                    {/* Post Content */}
                    <div className="p-6 sm:p-8 space-y-3">
                      <div className="flex items-center gap-3 text-xs text-white/50">
                        <span>{post.publishedDate}</span>
                        <span>•</span>
                        <span>{post.readTime}</span>
                      </div>

                      <h3 className="text-xl font-bold text-white group-hover:text-[#f3e5ab] transition-colors leading-snug">
                        {post.title[language]}
                      </h3>

                      <p className="text-xs sm:text-sm text-white/60 leading-relaxed line-clamp-3">
                        {post.excerpt[language]}
                      </p>
                    </div>
                  </div>

                  {/* Post Footer */}
                  <div className="px-6 sm:px-8 pb-6 pt-2 flex items-center justify-between border-t border-white/5">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={post.author.avatar}
                        alt={post.author.name[language]}
                        className="w-7 h-7 rounded-full border border-[#d4af37]/30 object-cover"
                      />
                      <span className="text-xs text-white/70 font-medium">
                        {post.author.name[language]}
                      </span>
                    </div>

                    <span className="text-xs font-semibold text-[#d4af37] group-hover:translate-x-1 transition-transform flex items-center gap-1">
                      <span>{t.readArticle}</span>
                      {isAr ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
                    </span>
                  </div>

                </div>
              ))}
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
