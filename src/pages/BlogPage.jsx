import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  Clock,
  Calendar,
  ArrowRight,
  BookOpen,
  TrendingUp,
  Newspaper,
  FileText,
  Play,
  Send,
} from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  Intersection-Observer hook for scroll-triggered animations         */
/* ------------------------------------------------------------------ */
function useScrollReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('revealed');
          observer.unobserve(el);
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

function Reveal({ children, className = '', delay = 0 }) {
  const ref = useScrollReveal();
  return (
    <div
      ref={ref}
      className={`opacity-0 translate-y-8 transition-all duration-700 ease-out [&.revealed]:opacity-100 [&.revealed]:translate-y-0 ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Categories & Articles Data                                         */
/* ------------------------------------------------------------------ */
const categories = [
  { key: 'all', label: 'All', icon: BookOpen },
  { key: 'tradelines-101', label: 'Tradelines 101', icon: BookOpen },
  { key: 'credit-building', label: 'Credit Building', icon: TrendingUp },
  { key: 'industry-news', label: 'Industry News', icon: Newspaper },
  { key: 'guides', label: 'Guides', icon: FileText },
  { key: 'videos', label: 'Videos', icon: Play },
];

const categoryColors = {
  'tradelines-101': { bg: 'bg-ocean-100', text: 'text-ocean-700', label: 'Tradelines 101' },
  'credit-building': { bg: 'bg-palm-100', text: 'text-palm-700', label: 'Credit Building' },
  'industry-news': { bg: 'bg-coral-100', text: 'text-coral-700', label: 'Industry News' },
  guides: { bg: 'bg-sky-100', text: 'text-sky-700', label: 'Guides' },
  videos: { bg: 'bg-sunset-100', text: 'text-sunset-700', label: 'Videos' },
};

const articles = [
  {
    id: 1,
    category: 'guides',
    title: 'How to Choose a Tradeline: A Buyer\'s Guide',
    excerpt:
      'Selecting the right tradeline can feel overwhelming. This comprehensive guide walks you through the key factors to consider, from account age to credit limits, so you can make the best decision for your credit goals.',
    date: 'Mar 15, 2026',
    readTime: '8 min read',
  },
  {
    id: 2,
    category: 'tradelines-101',
    title: 'Common Mistakes Made When Buying Tradelines',
    excerpt:
      'Avoid these costly pitfalls that first-time tradeline buyers often make. Learn about timing, selection, and preparation steps that can make or break your results.',
    date: 'Mar 10, 2026',
    readTime: '6 min read',
  },
  {
    id: 3,
    category: 'tradelines-101',
    title: 'Tradelines 101 [Infographic]',
    excerpt:
      'Everything you need to know about tradelines in one easy-to-understand visual guide. Perfect for sharing or bookmarking as a quick reference.',
    date: 'Mar 5, 2026',
    readTime: '3 min read',
  },
  {
    id: 4,
    category: 'credit-building',
    title: 'Credit Repair vs. Tradelines: What\'s the Difference?',
    excerpt:
      'Understand the fundamental differences between credit repair and tradelines, when to use each strategy, and how combining both can accelerate your credit improvement journey.',
    date: 'Feb 28, 2026',
    readTime: '7 min read',
  },
  {
    id: 5,
    category: 'credit-building',
    title: 'What You Should Know About Building Credit',
    excerpt:
      'A foundational guide to credit building strategies that work. From secured cards to authorized user tradelines, discover the tools available to establish and grow your credit profile.',
    date: 'Feb 20, 2026',
    readTime: '10 min read',
  },
  {
    id: 6,
    category: 'guides',
    title: 'How Many Tradelines Do I Need?',
    excerpt:
      'One of the most common questions we receive. The answer depends on several factors unique to your credit profile. Learn how to determine the right number for your situation.',
    date: 'Feb 15, 2026',
    readTime: '5 min read',
  },
  {
    id: 7,
    category: 'industry-news',
    title: 'What Happened to Equal Credit Opportunity for All?',
    excerpt:
      'An in-depth look at the Equal Credit Opportunity Act, its history, and how it impacts the tradeline industry today. Understanding your rights as a consumer is essential.',
    date: 'Feb 10, 2026',
    readTime: '9 min read',
  },
  {
    id: 8,
    category: 'tradelines-101',
    title: 'The #1 Secret on How to Unlock the Power of Tradelines',
    excerpt:
      'Timing is everything when it comes to tradelines. Discover the single most important factor that determines whether a tradeline will deliver maximum impact on your credit score.',
    date: 'Feb 5, 2026',
    readTime: '6 min read',
  },
  {
    id: 9,
    category: 'videos',
    title: 'Watch: Understanding Authorized User Tradelines',
    excerpt:
      'In this video, our credit experts break down exactly how authorized user tradelines work, who they help, and what results you can realistically expect.',
    date: 'Jan 30, 2026',
    readTime: '12 min watch',
  },
  {
    id: 10,
    category: 'credit-building',
    title: 'How to Improve Your Credit Utilization Ratio',
    excerpt:
      'Credit utilization is the second most important factor in your credit score. Learn proven strategies to optimize your utilization ratio and boost your score quickly.',
    date: 'Jan 25, 2026',
    readTime: '7 min read',
  },
  {
    id: 11,
    category: 'industry-news',
    title: 'Credit Bureau Updates: What Changed in 2026',
    excerpt:
      'Stay up to date with the latest changes from Experian, TransUnion, and Equifax. These updates could affect how tradelines and other accounts appear on your report.',
    date: 'Jan 20, 2026',
    readTime: '5 min read',
  },
  {
    id: 12,
    category: 'guides',
    title: 'The Complete Guide to Reading Your Credit Report',
    excerpt:
      'Your credit report contains a wealth of information, but it can be confusing to interpret. This guide teaches you how to read every section and spot errors that could be hurting your score.',
    date: 'Jan 15, 2026',
    readTime: '11 min read',
  },
];

/* ================================================================== */
/*  BlogPage                                                           */
/* ================================================================== */
export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredArticles = articles.filter((article) => {
    const matchesCategory =
      activeCategory === 'all' || article.category === activeCategory;
    const matchesSearch =
      searchQuery === '' ||
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="overflow-hidden">
      {/* ============================================================ */}
      {/*  HERO BANNER                                                  */}
      {/* ============================================================ */}
      <section className="relative bg-gradient-to-br from-sky-500 via-sky-600 to-ocean-500 py-24 lg:py-32 overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-20 w-80 h-80 bg-sand-400 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-10 w-72 h-72 bg-ocean-300 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
            <BookOpen className="w-4 h-4 text-sand-200" />
            <span className="text-sm text-white/90 font-medium">
              Expert Resources
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            Knowledge Center
          </h1>
          <p className="text-lg sm:text-xl text-sky-100 max-w-2xl mx-auto mb-10">
            Expert articles, guides, and resources about tradelines and credit
            building
          </p>

          {/* Search bar */}
          <div className="max-w-xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white/95 backdrop-blur-sm text-slate-800 placeholder:text-slate-400 shadow-lg focus:outline-none focus:ring-2 focus:ring-white/50 transition-shadow"
            />
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  CATEGORY TABS                                                */}
      {/* ============================================================ */}
      <section className="bg-white border-b border-slate-200 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 py-4 overflow-x-auto scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium text-sm whitespace-nowrap transition-all duration-200 ${
                  activeCategory === cat.key
                    ? 'bg-ocean-500 text-white shadow-md shadow-ocean-500/25'
                    : 'bg-ocean-50 text-ocean-700 hover:bg-ocean-100'
                }`}
              >
                <cat.icon className="w-4 h-4" />
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  ARTICLE GRID                                                 */}
      {/* ============================================================ */}
      <section className="py-16 lg:py-24 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredArticles.map((article, idx) => {
                const color = categoryColors[article.category];
                return (
                  <Reveal key={article.id} delay={idx * 80}>
                    <article className="bg-white rounded-xl shadow-sm hover:shadow-md border border-slate-100 transition-all duration-300 hover:-translate-y-1 flex flex-col h-full">
                      {/* Category tag */}
                      <div className="p-6 pb-0">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${color.bg} ${color.text}`}
                        >
                          {color.label}
                        </span>
                      </div>

                      {/* Content */}
                      <div className="p-6 flex-1 flex flex-col">
                        <h3 className="text-lg font-bold text-slate-800 mb-3 line-clamp-2 hover:text-ocean-600 transition-colors">
                          <Link to={`/blog/${article.id}`}>
                            {article.title}
                          </Link>
                        </h3>
                        <p className="text-slate-500 text-sm leading-relaxed line-clamp-3 mb-4 flex-1">
                          {article.excerpt}
                        </p>

                        {/* Meta */}
                        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                          <div className="flex items-center gap-4 text-xs text-slate-400">
                            <span className="inline-flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5" />
                              {article.date}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5" />
                              {article.readTime}
                            </span>
                          </div>
                          <Link
                            to={`/blog/${article.id}`}
                            className="inline-flex items-center gap-1 text-sm font-semibold text-ocean-500 hover:text-ocean-600 transition-colors group"
                          >
                            Read More
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-16">
              <Search className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-slate-600 mb-2">
                No articles found
              </h3>
              <p className="text-slate-400">
                Try adjusting your search or category filter.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ============================================================ */}
      {/*  NEWSLETTER CTA                                               */}
      {/* ============================================================ */}
      <section className="relative bg-gradient-to-br from-sunset-500 via-sunset-600 to-sunset-700 py-16 lg:py-20 overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-sand-300 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-coral-400 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-white/15 backdrop-blur-sm mb-6">
              <Send className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Subscribe to Our Newsletter
            </h2>
            <p className="text-sunset-100 text-lg mb-8 max-w-xl mx-auto">
              Get the latest credit tips, tradeline insights, and industry news
              delivered straight to your inbox.
            </p>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
            >
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-5 py-3.5 rounded-xl bg-white/95 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-white/50 shadow-lg"
              />
              <button
                type="submit"
                className="px-8 py-3.5 rounded-xl bg-ocean-700 hover:bg-ocean-800 text-white font-semibold shadow-lg shadow-ocean-900/25 transition-all duration-200 hover:shadow-xl whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
            <p className="text-sunset-200/70 text-sm mt-4">
              No spam, unsubscribe anytime. We respect your privacy.
            </p>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
