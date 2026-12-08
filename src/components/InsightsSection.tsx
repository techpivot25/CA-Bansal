import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { INSIGHTS_ARTICLES } from '../data/firmData';
import { EDITORIAL_EASE, Reveal } from './MotionPrimitives';

interface InsightsSectionProps {
  onSelectInsightSlug: (slug: string) => void;
  onNavigateInsights: () => void;
  onNavigatePublications: () => void;
}

export function InsightsSection({
  onSelectInsightSlug,
  onNavigateInsights,
  onNavigatePublications,
}: InsightsSectionProps) {
  const recentInsights = INSIGHTS_ARTICLES.slice(0, 3);

  return (
    <section className="bg-[#EEF4FA] py-16 lg:py-24 border-b border-[#D8E2EE]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#1B4D7E] mb-2">
                Insights &amp; Publications
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2B4C] [text-wrap:balance]">
                Recent Tax Alerts &amp; Regulatory Updates
              </h2>
              <p className="text-base text-slate-600 mt-3 leading-relaxed">
                Timely statutory alerts across Income Tax, GST, and corporate governance—paired with comprehensive handbooks in our Publications library.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
              <button
                type="button"
                onClick={onNavigateInsights}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0F2B4C] hover:bg-[#1B4D7E] rounded transition-colors whitespace-nowrap shrink-0 min-h-[42px]"
              >
                <span>All Insights</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onNavigatePublications}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0F2B4C] bg-white border border-[#D8E2EE] hover:border-[#0F2B4C] rounded transition-colors whitespace-nowrap shrink-0 min-h-[42px]"
              >
                <span>Publications</span>
                <ArrowRight className="w-4 h-4 text-[#C8963E]" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recentInsights.map((article, idx) => (
            <Reveal key={article.id} delay={idx * 0.05}>
              <motion.article
                whileHover={{ y: -3 }}
                transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
                className="h-full bg-white border border-[#D8E2EE] rounded-md p-6 flex flex-col justify-between hover:border-[#1B4D7E] hover:shadow-sm transition-all duration-150"
              >
                <div>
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
                    onClick={() => onSelectInsightSlug(article.slug)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2B4C] hover:text-[#1B4D7E] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2B4C]"
                  >
                    <span>Read Alert</span>
                    <ArrowUpRight className="w-4 h-4 text-[#C8963E]" aria-hidden="true" />
                  </button>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
