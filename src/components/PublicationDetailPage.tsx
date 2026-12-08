import { ArrowLeft, ArrowRight, CheckSquare, Printer } from 'lucide-react';
import { motion } from 'motion/react';
import { FIRM_CONFIG, PUBLICATIONS, PublicationItem } from '../data/firmData';
import { EDITORIAL_EASE, HeroEnter, Reveal } from './MotionPrimitives';

interface PublicationDetailPageProps {
  publication: PublicationItem;
  onNavigateHome: () => void;
  onNavigatePublications: () => void;
  onSelectPublicationSlug: (slug: string) => void;
  onInquire: (category: string) => void;
}

export function PublicationDetailPage({
  publication,
  onNavigateHome,
  onNavigatePublications,
  onSelectPublicationSlug,
  onInquire,
}: PublicationDetailPageProps) {
  const relatedPublications = PUBLICATIONS.filter(
    (item) => item.id !== publication.id
  ).slice(0, 3);

  return (
    <motion.div
      key={publication.slug}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
    >
      {/* Color-Filled Deep Institutional Navy Header */}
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
                onClick={onNavigatePublications}
                className="hover:text-white transition-colors"
              >
                Publications
              </button>
              <span className="text-slate-400" aria-hidden="true">/</span>
              <span className="text-[#E6B865] font-semibold">{publication.category}</span>
            </nav>

            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-200 mb-3">
              <span className="font-semibold text-[#E6B865]">{publication.format}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{publication.date}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{publication.readTime}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">Ref: {publication.referenceCode}</span>
            </div>

            <h1
              className="font-display font-bold tracking-tight text-white [text-wrap:balance] leading-[1.14] max-w-3xl"
              style={{ fontSize: 'clamp(1.85rem, 3.4vw, 2.85rem)' }}
            >
              {publication.title}
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-3xl mt-4">
              {publication.excerpt}
            </p>
          </HeroEnter>
        </div>
      </section>

      {/* Main Editorial Reading Column + Metadata Sidebar */}
      <section className="bg-[#F4F7FB] py-14 lg:py-20 border-b border-[#D8E2EE]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Reading Column */}
            <article className="lg:col-span-8 bg-white border border-[#D8E2EE] rounded-md p-6 sm:p-10 space-y-8">
              <Reveal>
                <div className="space-y-4 max-w-2xl">
                  {publication.bodyParagraphs.map((paragraph, index) => (
                    <p key={index} className="text-base text-slate-700 leading-[1.75]">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={0.05}>
                <div className="pt-6 border-t border-slate-200">
                  <h2 className="font-display text-lg font-bold text-[#0F2B4C] mb-4">
                    Key Regulatory &amp; Compliance Considerations
                  </h2>
                  <ul className="space-y-3">
                    {publication.keyPoints.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-sm sm:text-base text-slate-700 leading-relaxed"
                      >
                        <span className="text-[#C8963E] font-bold shrink-0" aria-hidden="true">—</span>
                        <span>{point}</span>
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
                    {publication.actionChecklist.map((step) => (
                      <li
                        key={step}
                        className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed"
                      >
                        <CheckSquare
                          className="w-4 h-4 text-[#C8963E] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-slate-500 max-w-xl leading-relaxed">
                  Prepared for informational reference by {FIRM_CONFIG.firmName} ({FIRM_CONFIG.principal.name}). Does not constitute formal tax or legal advice without engagement review.
                </p>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#0F2B4C] bg-[#EEF4FA] border border-[#D8E2EE] hover:border-[#0F2B4C] rounded transition-colors print:hidden"
                >
                  <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Print / Save Brief</span>
                </button>
              </div>
            </article>

            {/* Right Sidebar */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24 print:hidden">
              <div className="bg-white border border-[#D8E2EE] rounded-md p-6">
                <h2 className="font-display text-sm font-bold text-[#0F2B4C] pb-3 mb-4 border-b border-slate-100">
                  Publication Details
                </h2>
                <dl className="space-y-3 text-xs">
                  <div>
                    <dt className="text-slate-500">Reference Number</dt>
                    <dd className="font-semibold text-[#0F2B4C] tabular-nums mt-0.5">
                      {publication.referenceCode}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Category &amp; Format</dt>
                    <dd className="font-semibold text-[#0F2B4C] mt-0.5">
                      {publication.category} · {publication.format}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Applicable Frameworks</dt>
                    <dd className="font-medium text-slate-700 mt-0.5 leading-relaxed">
                      {publication.applicableActs}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Published</dt>
                    <dd className="font-medium text-[#0F2B4C] tabular-nums mt-0.5">
                      {publication.date}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="bg-white border border-[#D8E2EE] rounded-md overflow-hidden">
                <div className="bg-[#EEF4FA] px-5 py-3.5 border-b border-[#D8E2EE] flex items-center justify-between">
                  <h2 className="font-display text-sm font-bold text-[#0F2B4C]">
                    More Publications
                  </h2>
                  <button
                    type="button"
                    onClick={onNavigatePublications}
                    className="text-xs font-semibold text-[#1B4D7E] hover:text-[#0F2B4C]"
                  >
                    View All
                  </button>
                </div>
                <div className="divide-y divide-slate-100">
                  {relatedPublications.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectPublicationSlug(item.slug)}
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
                  Need Case-Specific Review?
                </p>
                <h3 className="font-display text-lg font-bold text-white mb-2">
                  Discuss Applicability
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed mb-5">
                  Connect with {FIRM_CONFIG.principal.name} to evaluate how these statutory provisions impact your entity.
                </p>
                <button
                  type="button"
                  onClick={() => onInquire(publication.category)}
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
