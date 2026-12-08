import { useState, useMemo } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckSquare, Printer, Search } from 'lucide-react';
import { motion } from 'motion/react';
import {
  FIRM_CONFIG,
  INSIGHTS_ARTICLES,
  InsightArticle,
  InsightCategory,
} from '../data/firmData';
import { EDITORIAL_EASE, HeroEnter, Reveal } from './MotionPrimitives';

type InsightFilter = 'All' | InsightCategory;
const INSIGHT_FILTERS: InsightFilter[] = ['All', 'Income Tax', 'GST', 'Compliance'];

interface InsightsPageProps {
  onNavigateHome: () => void;
  onSelectInsightSlug: (slug: string) => void;
  onNavigatePublications: () => void;
  onBookConsultation: () => void;
}

export function InsightsPage({
  onNavigateHome,
  onSelectInsightSlug,
  onNavigatePublications,
  onBookConsultation,
}: InsightsPageProps) {
  const [activeCategory, setActiveCategory] = useState<InsightFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredInsights = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return INSIGHTS_ARTICLES.filter((item) => {
      const catMatch = activeCategory === 'All' || item.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.excerpt.toLowerCase().includes(q) ||
        item.referenceCode.toLowerCase().includes(q) ||
        item.applicableActs.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, searchQuery]);

  return (
    <motion.div
      key="insights-index"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
    >
      <section className="bg-gradient-to-br from-[#0F2B4C] via-[#133863] to-[#1B4D7E] text-white border-b border-[#1E4E7F]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <HeroEnter>
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-300 mb-6">
              <button
                type="button"
                onClick={onNavigateHome}
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Home</span>
              </button>
              <span className="text-slate-400" aria-hidden="true">/</span>
              <span className="text-[#E6B865] font-semibold">Insights</span>
            </nav>

            <p className="text-xs font-semibold uppercase tracking-wider text-[#E6B865] mb-2">
              Regulatory Alerts &amp; Updates · {FIRM_CONFIG.firmName}
            </p>
            <h1
              className="font-display font-bold tracking-tight text-white [text-wrap:balance] leading-[1.14] max-w-3xl"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}
            >
              Insights, Tax Alerts &amp; Statutory Updates
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl mt-4">
              Timely commentary on direct tax assessments, GST portal reconciliations, and corporate compliance developments—complementing our structured Publications library.
            </p>
          </HeroEnter>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-20 border-b border-[#D8E2EE]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-8 mb-8 border-b border-[#D8E2EE]">
            <div
              role="group"
              aria-label="Filter insights by category"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EEF4FA] border border-[#D8E2EE] rounded-md self-start"
            >
              {INSIGHT_FILTERS.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`relative px-3.5 py-2 text-xs font-semibold rounded transition-colors whitespace-nowrap shrink-0 min-h-[36px] ${
                      isActive ? 'text-white' : 'text-[#0F2B4C] hover:text-[#1B4D7E]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="insightsPageFilterPill"
                        transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                        className="absolute inset-0 bg-[#0F2B4C] rounded"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-80">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search insights or Act..."
                aria-label="Search insights"
                className="w-full pl-10 pr-4 py-2.5 text-sm text-[#0F2B4C] bg-[#F4F7FB] border border-[#D8E2EE] rounded focus:outline-none focus:bg-white focus:border-[#0F2B4C]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredInsights.map((article, idx) => (
              <motion.article
                key={article.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, delay: idx * 0.04, ease: EDITORIAL_EASE }}
                whileHover={{ y: -3 }}
                className="bg-[#F4F7FB] border border-[#D8E2EE] rounded-md p-6 flex flex-col justify-between hover:bg-white hover:border-[#1B4D7E] hover:shadow-sm transition-all duration-150"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-500 pb-3 mb-3 border-b border-[#D8E2EE]">
                    <span className="font-semibold text-[#1B4D7E]">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{article.date}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{article.readTime}</span>
                  </div>

                  <h2 className="font-display text-lg font-bold text-[#0F2B4C] leading-snug mb-3">
                    {article.title}
                  </h2>

                  <p className="text-sm text-slate-600 leading-relaxed mb-5">
                    {article.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#D8E2EE] flex items-center justify-between gap-4">
                  <span className="text-xs font-medium text-slate-500 tabular-nums">
                    Ref: {article.referenceCode}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectInsightSlug(article.slug)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2B4C] hover:text-[#1B4D7E] transition-colors"
                  >
                    <span>Read Alert</span>
                    <ArrowUpRight className="w-4 h-4 text-[#C8963E]" aria-hidden="true" />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#EEF4FA] py-14 border-b border-[#D8E2EE]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#1B4D7E] mb-1">
              Long-Form Handbooks
            </p>
            <h2 className="font-display text-xl font-bold text-[#0F2B4C]">
              Looking for Ready Reckoners &amp; Technical Manuals?
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onNavigatePublications}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0F2B4C] hover:bg-[#1B4D7E] rounded transition-colors min-h-[44px]"
            >
              <span>Browse Publications</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onBookConsultation}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0F2B4C] bg-white border border-[#D8E2EE] hover:border-[#0F2B4C] rounded transition-colors min-h-[44px]"
            >
              <span>Book Consultation</span>
            </button>
          </div>
        </div>
      </section>
    </motion.div>
  );
}

interface InsightDetailPageProps {
  article: InsightArticle;
  onNavigateHome: () => void;
  onNavigateInsights: () => void;
  onSelectInsightSlug: (slug: string) => void;
  onInquire: (category: string) => void;
}

export function InsightDetailPage({
  article,
  onNavigateHome,
  onNavigateInsights,
  onSelectInsightSlug,
  onInquire,
}: InsightDetailPageProps) {
  const related = INSIGHTS_ARTICLES.filter((a) => a.id !== article.id).slice(0, 3);

  return (
    <motion.div
      key={article.slug}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
    >
      <section className="bg-gradient-to-br from-[#0F2B4C] via-[#133863] to-[#1B4D7E] text-white border-b border-[#1E4E7F]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <HeroEnter>
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-slate-300 mb-6">
              <button
                type="button"
                onClick={onNavigateHome}
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Home</span>
              </button>
              <span className="text-slate-400" aria-hidden="true">/</span>
              <button
                type="button"
                onClick={onNavigateInsights}
                className="hover:text-white transition-colors"
              >
                Insights
              </button>
              <span className="text-slate-400" aria-hidden="true">/</span>
              <span className="text-[#E6B865] font-semibold">{article.category}</span>
            </nav>

            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-200 mb-3">
              <span className="font-semibold text-[#E6B865]">{article.category}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{article.date}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{article.readTime}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">Ref: {article.referenceCode}</span>
            </div>

            <h1
              className="font-display font-bold tracking-tight text-white [text-wrap:balance] leading-[1.14] max-w-3xl"
              style={{ fontSize: 'clamp(1.85rem, 3.4vw, 2.85rem)' }}
            >
              {article.title}
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-3xl mt-4">
              {article.excerpt}
            </p>
          </HeroEnter>
        </div>
      </section>

      <section className="bg-[#F4F7FB] py-14 lg:py-20 border-b border-[#D8E2EE]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <article className="lg:col-span-8 bg-white border border-[#D8E2EE] rounded-md p-6 sm:p-10 space-y-8">
              <Reveal>
                <div className="space-y-4 max-w-2xl">
                  {article.bodyParagraphs.map((p, idx) => (
                    <p key={idx} className="text-base text-slate-700 leading-[1.75]">
                      {p}
                    </p>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={0.05}>
                <div className="pt-6 border-t border-slate-200">
                  <h2 className="font-display text-lg font-bold text-[#0F2B4C] mb-4">
                    Key Regulatory Takeaways
                  </h2>
                  <ul className="space-y-3">
                    {article.keyPoints.map((pt) => (
                      <li key={pt} className="flex items-start gap-3 text-sm sm:text-base text-slate-700 leading-relaxed">
                        <span className="text-[#C8963E] font-bold shrink-0" aria-hidden="true">—</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="bg-[#EEF4FA] border border-[#D8E2EE] rounded-md p-6">
                  <h2 className="font-display text-base font-bold text-[#0F2B4C] mb-4">
                    Actionable Verification Checklist
                  </h2>
                  <ul className="space-y-3">
                    {article.actionChecklist.map((step) => (
                      <li key={step} className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed">
                        <CheckSquare className="w-4 h-4 text-[#C8963E] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-slate-500 max-w-xl leading-relaxed">
                  Informational regulatory update issued by {FIRM_CONFIG.firmName} ({FIRM_CONFIG.principal.name}).
                </p>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#0F2B4C] bg-[#EEF4FA] border border-[#D8E2EE] hover:border-[#0F2B4C] rounded transition-colors print:hidden"
                >
                  <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Print / Save Alert</span>
                </button>
              </div>
            </article>

            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24 print:hidden">
              <div className="bg-white border border-[#D8E2EE] rounded-md p-6">
                <h2 className="font-display text-sm font-bold text-[#0F2B4C] pb-3 mb-4 border-b border-slate-100">
                  Alert Metadata
                </h2>
                <dl className="space-y-3 text-xs">
                  <div>
                    <dt className="text-slate-500">Reference Code</dt>
                    <dd className="font-semibold text-[#0F2B4C] tabular-nums mt-0.5">{article.referenceCode}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Applicable Acts</dt>
                    <dd className="font-medium text-slate-700 mt-0.5 leading-relaxed">{article.applicableActs}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Published</dt>
                    <dd className="font-medium text-[#0F2B4C] tabular-nums mt-0.5">{article.date}</dd>
                  </div>
                </dl>
              </div>

              <div className="bg-white border border-[#D8E2EE] rounded-md overflow-hidden">
                <div className="bg-[#EEF4FA] px-5 py-3.5 border-b border-[#D8E2EE] flex items-center justify-between">
                  <h2 className="font-display text-sm font-bold text-[#0F2B4C]">Recent Insights</h2>
                  <button
                    type="button"
                    onClick={onNavigateInsights}
                    className="text-xs font-semibold text-[#1B4D7E] hover:text-[#0F2B4C]"
                  >
                    View All
                  </button>
                </div>
                <div className="divide-y divide-slate-100">
                  {related.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectInsightSlug(item.slug)}
                      className="w-full text-left p-4 hover:bg-[#F4F7FB] transition-colors group"
                    >
                      <p className="text-xs font-semibold text-[#C8963E] mb-1">
                        {item.category} · {item.date}
                      </p>
                      <p className="text-sm font-semibold text-[#0F2B4C] group-hover:text-[#1B4D7E] leading-snug">
                        {item.title}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-[#0F2B4C] text-white rounded-md p-6 border border-[#1E4E7F]">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#E6B865] mb-1.5">
                  Need Statutory Guidance?
                </p>
                <h3 className="font-display text-lg font-bold text-white mb-2">
                  Discuss Applicability
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed mb-5">
                  Connect with {FIRM_CONFIG.principal.name} to review compliance timelines for your entity.
                </p>
                <button
                  type="button"
                  onClick={() => onInquire(article.category)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#0F2B4C] bg-[#E6B865] hover:bg-[#d7a752] rounded transition-colors min-h-[44px]"
                >
                  <span>Request Consultation</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
