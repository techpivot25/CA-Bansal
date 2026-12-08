import { useState, useMemo } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Search, BookOpen } from 'lucide-react';
import { motion } from 'motion/react';
import {
  FIRM_CONFIG,
  PUBLICATIONS,
  PublicationCategory,
} from '../data/firmData';
import { EDITORIAL_EASE, HeroEnter, Reveal } from './MotionPrimitives';

interface PublicationsPageProps {
  initialCategory?: FilterOption;
  onNavigateHome: () => void;
  onSelectPublicationSlug: (slug: string) => void;
  onBookConsultation: () => void;
}

export type FilterOption = 'All' | PublicationCategory;

const FILTER_OPTIONS: FilterOption[] = [
  'All',
  'Ready Reckoners',
  'Compliance Guides',
  'Practice Notes',
];

export function PublicationsPage({
  initialCategory = 'All',
  onNavigateHome,
  onSelectPublicationSlug,
  onBookConsultation,
}: PublicationsPageProps) {
  const [activeCategory, setActiveCategory] = useState<FilterOption>(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');

  const featuredPublication = PUBLICATIONS.find((p) => p.featured) ?? PUBLICATIONS[0];

  const filteredPublications = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PUBLICATIONS.filter((item) => {
      const matchesCategory =
        activeCategory === 'All' || item.category === activeCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        item.title.toLowerCase().includes(query) ||
        item.excerpt.toLowerCase().includes(query) ||
        item.referenceCode.toLowerCase().includes(query) ||
        item.applicableActs.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query)
      );
    });
  }, [activeCategory, searchQuery]);

  return (
    <motion.div
      key="publications-index"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
    >
      {/* Color-Filled Deep Institutional Navy Header */}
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
              <span className="text-[#E6B865] font-semibold">Publications</span>
            </nav>

            <p className="text-xs font-semibold uppercase tracking-wider text-[#E6B865] mb-2">
              Knowledge Repository · {FIRM_CONFIG.firmName}
            </p>
            <h1
              className="font-display font-bold tracking-tight text-white [text-wrap:balance] leading-[1.14] max-w-3xl"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}
            >
              Publications, Tax Alerts &amp; Compliance Guides
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl mt-4">
              Structured technical briefings, statutory reckoners, and procedural checklists prepared for informational reference by {FIRM_CONFIG.firmName}.
            </p>
          </HeroEnter>
        </div>
      </section>

      {/* Featured Flagship Publication */}
      <section className="bg-[#EEF4FA] py-12 lg:py-16 border-b border-[#D8E2EE]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="bg-white border border-[#D8E2EE] rounded-md overflow-hidden grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 bg-[#0F2B4C] text-white p-7 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#E6B865] font-semibold mb-3">
                    <BookOpen className="w-4 h-4" aria-hidden="true" />
                    <span>Featured Publication · {featuredPublication.format}</span>
                  </div>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-white leading-snug mb-4">
                    {featuredPublication.title}
                  </h2>
                  <p className="text-sm text-slate-200 leading-relaxed">
                    {featuredPublication.excerpt}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-300">
                  <span className="tabular-nums">Ref: {featuredPublication.referenceCode}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{featuredPublication.date}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{featuredPublication.readTime}</span>
                </div>
              </div>

              <div className="lg:col-span-7 p-7 sm:p-8 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#1B4D7E] mb-3">
                    Key Highlights Covered
                  </p>
                  <ul className="space-y-3 mb-6">
                    {featuredPublication.keyPoints.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                      >
                        <span className="text-[#C8963E] font-bold shrink-0" aria-hidden="true">—</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs text-slate-500">
                    {featuredPublication.applicableActs}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectPublicationSlug(featuredPublication.slug)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0F2B4C] hover:bg-[#1B4D7E] rounded transition-colors whitespace-nowrap shrink-0 min-h-[42px]"
                  >
                    <span>Read Full Publication</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Filter & Search Archive */}
      <section className="bg-white py-14 lg:py-20 border-b border-[#D8E2EE]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-8 mb-8 border-b border-[#D8E2EE]">
            {/* Category Tabs */}
            <div
              role="group"
              aria-label="Filter publications by category"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EEF4FA] border border-[#D8E2EE] rounded-md self-start"
            >
              {FILTER_OPTIONS.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`relative px-3.5 py-2 text-xs font-semibold rounded transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[36px] ${
                      isActive ? 'text-white' : 'text-[#0F2B4C] hover:text-[#1B4D7E]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="publicationsFilterPill"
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

            {/* Search Input */}
            <div className="relative w-full lg:w-80">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search title, Act, or ref code..."
                aria-label="Search publications"
                className="w-full pl-10 pr-4 py-2.5 text-sm text-[#0F2B4C] bg-[#F4F7FB] border border-[#D8E2EE] rounded focus:outline-none focus:bg-white focus:border-[#0F2B4C]"
              />
            </div>
          </div>

          {filteredPublications.length === 0 ? (
            <div className="bg-[#F4F7FB] border border-[#D8E2EE] rounded-md p-10 text-center">
              <p className="font-display text-lg font-bold text-[#0F2B4C] mb-2">
                No Matching Publications Found
              </p>
              <p className="text-sm text-slate-600 mb-5">
                Try clearing your search keyword or switching to all categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('All');
                  setSearchQuery('');
                }}
                className="px-4 py-2 text-xs font-semibold text-white bg-[#0F2B4C] hover:bg-[#1B4D7E] rounded transition-colors"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPublications.map((pub, idx) => (
                <motion.article
                  key={pub.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28, delay: idx * 0.04, ease: EDITORIAL_EASE }}
                  whileHover={{ y: -3 }}
                  className="bg-[#F4F7FB] border border-[#D8E2EE] rounded-md p-6 flex flex-col justify-between hover:bg-white hover:border-[#1B4D7E] hover:shadow-sm transition-all duration-150"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 pb-3 mb-3 border-b border-[#D8E2EE]">
                      <span className="font-semibold text-[#1B4D7E]">{pub.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{pub.format}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{pub.date}</span>
                    </div>

                    <h3 className="font-display text-lg font-bold text-[#0F2B4C] leading-snug mb-3">
                      {pub.title}
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed mb-5">
                      {pub.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#D8E2EE] flex items-center justify-between gap-4">
                    <span className="text-xs font-medium text-slate-500 tabular-nums">
                      Ref: {pub.referenceCode}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectPublicationSlug(pub.slug)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2B4C] hover:text-[#1B4D7E] transition-colors"
                    >
                      <span>Read Publication</span>
                      <ArrowUpRight className="w-4 h-4 text-[#C8963E]" aria-hidden="true" />
                    </button>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Bottom Informational Disclaimer & CTA */}
      <section className="bg-[#EEF4FA] py-14 border-b border-[#D8E2EE]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#1B4D7E] mb-1">
              Informational Notice
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Publications hosted on {FIRM_CONFIG.domain} are compiled for general statutory awareness and do not substitute formal case-specific professional advice.
            </p>
          </div>
          <button
            type="button"
            onClick={onBookConsultation}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0F2B4C] hover:bg-[#1B4D7E] rounded transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
          >
            <span>Request Technical Consultation</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </motion.div>
  );
}
