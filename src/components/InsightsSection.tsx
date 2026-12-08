import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { INSIGHTS_ARTICLES, InsightArticle, InsightCategory } from '../data/firmData';
import { EDITORIAL_EASE, Reveal } from './MotionPrimitives';

interface InsightsSectionProps {
  onSelectArticle: (article: InsightArticle) => void;
}

type FilterOption = 'All' | InsightCategory;
const FILTER_OPTIONS: FilterOption[] = ['All', 'Income Tax', 'GST', 'Compliance'];

export function InsightsSection({ onSelectArticle }: InsightsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');

  const filteredArticles =
    activeFilter === 'All'
      ? INSIGHTS_ARTICLES
      : INSIGHTS_ARTICLES.filter((article) => article.category === activeFilter);

  return (
    <section id="insights" className="bg-[#EEF4FA] py-16 lg:py-24 border-b border-[#D8E2EE]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#1B4D7E] mb-2">
                Insights &amp; Updates
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2B4C] [text-wrap:balance]">
                Regulatory Briefings &amp; Statutory Checklists
              </h2>
              <p className="text-base text-slate-600 mt-3 leading-relaxed">
                Informational notes on Income Tax assessments, GST reconciliations, and corporate compliance governance.
              </p>
            </div>

            {/* Interactive Filter Controls */}
            <div
              role="group"
              aria-label="Filter insights by category"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-white border border-[#D8E2EE] rounded-md self-start md:self-auto"
            >
              {FILTER_OPTIONS.map((category) => {
                const isActive = activeFilter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveFilter(category)}
                    className={`relative px-3.5 py-1.5 text-xs font-semibold rounded transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[36px] ${
                      isActive ? 'text-white' : 'text-[#0F2B4C] hover:text-[#1B4D7E]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeInsightFilter"
                        transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                        className="absolute inset-0 bg-[#0F2B4C] rounded"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.map((article, idx) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: idx * 0.04, ease: EDITORIAL_EASE }}
              whileHover={{ y: -3 }}
              className="bg-white border border-[#D8E2EE] rounded-md p-6 flex flex-col justify-between hover:border-[#1B4D7E] hover:shadow-sm transition-all duration-150"
            >
              <div>
                {/* Zero-pill unboxed metadata with typographic separators */}
                <div className="flex items-center gap-2 text-xs text-slate-500 pb-3 mb-3 border-b border-slate-100">
                  <span className="font-semibold text-[#1B4D7E]">{article.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{article.date}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{article.readTime}</span>
                </div>

                <h3 className="font-display text-lg font-bold text-[#0F2B4C] leading-snug mb-3">
                  {article.title}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed mb-5">
                  {article.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                <span className="text-xs font-medium text-slate-400 tabular-nums">
                  Ref: {article.referenceCode}
                </span>
                <button
                  type="button"
                  onClick={() => onSelectArticle(article)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2B4C] hover:text-[#1B4D7E] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2B4C]"
                >
                  <span>Read Briefing</span>
                  <ArrowUpRight className="w-4 h-4 text-[#C8963E]" aria-hidden="true" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
