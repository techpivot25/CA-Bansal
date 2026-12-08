import { ArrowRight, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';
import { PRACTICE_AREAS, FIRM_CONFIG } from '../data/firmData';
import { EDITORIAL_EASE, HeroEnter, Reveal } from './MotionPrimitives';

interface ServicesIndexPageProps {
  onNavigateService: (slug: string) => void;
  onNavigateHome: () => void;
  onBookConsultation: () => void;
}

export function ServicesIndexPage({
  onNavigateService,
  onNavigateHome,
  onBookConsultation,
}: ServicesIndexPageProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
    >
      {/* Color-Filled Deep Institutional Navy Banner */}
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
              <span className="text-[#E6B865] font-semibold">Services</span>
            </nav>

            <h1
              className="font-display font-bold tracking-tight text-white [text-wrap:balance] leading-[1.14] max-w-3xl"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}
            >
              Practice Areas &amp; Statutory Capabilities
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl mt-4">
              {FIRM_CONFIG.firmName} delivers partner-led assurance, direct and indirect taxation, accounting governance, and corporate advisory across Bathinda, Delhi NCR, and Chandigarh.
            </p>
          </HeroEnter>
        </div>
      </section>

      {/* Practice Areas Directory Grid */}
      <section className="bg-[#EEF4FA] py-16 lg:py-20 border-b border-[#D8E2EE]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {PRACTICE_AREAS.map((area, idx) => (
              <Reveal key={area.id} delay={idx * 0.05}>
                <article className="h-full bg-white border border-[#D8E2EE] rounded-md overflow-hidden flex flex-col justify-between hover:border-[#1B4D7E] transition-colors duration-150">
                  <div>
                    <div className="bg-[#0F2B4C] px-6 py-4 flex items-center justify-between gap-4">
                      <span className="text-xs font-semibold tabular-nums text-[#E6B865]">
                        Practice {area.index}
                      </span>
                      <span className="text-xs text-slate-200 truncate">
                        {area.shortTitle}
                      </span>
                    </div>

                    <div className="p-6 sm:p-7">
                      <h2 className="font-display text-xl font-bold text-[#0F2B4C] mb-3">
                        {area.title}
                      </h2>
                      <p className="text-sm text-slate-600 leading-relaxed mb-5">
                        {area.overview}
                      </p>

                      <div className="pt-4 border-t border-slate-100">
                        <p className="text-xs font-semibold text-[#1B4D7E] mb-2.5">
                          Core Deliverables
                        </p>
                        <ul className="space-y-2">
                          {area.deliverables.map((item) => (
                            <li
                              key={item}
                              className="text-xs text-slate-600 leading-relaxed flex items-start gap-2"
                            >
                              <span className="text-[#C8963E] font-bold shrink-0" aria-hidden="true">—</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="px-6 py-4 bg-[#F4F7FB] border-t border-[#D8E2EE] flex items-center justify-between gap-4">
                    <span className="text-xs text-slate-500 truncate">
                      {area.statutoryFocus}
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigateService(area.slug)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2B4C] hover:text-[#1B4D7E] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Open Practice Page</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Color-Filled Consultation Banner */}
      <section className="bg-white py-14 border-b border-[#D8E2EE]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="bg-[#0F2B4C] text-white rounded-md p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#E6B865] mb-2">
                  Structured Engagement
                </p>
                <h2 className="font-display text-2xl font-bold text-white mb-2">
                  Need Clarification on Applicability or Statutory Scope?
                </h2>
                <p className="text-sm text-slate-200 leading-relaxed">
                  Connect directly with {FIRM_CONFIG.principal.name} and our advisory desk across Bathinda, Delhi NCR, and Chandigarh.
                </p>
              </div>
              <button
                type="button"
                onClick={onBookConsultation}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#0F2B4C] bg-[#E6B865] hover:bg-[#d7a752] rounded transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <span>Request Consultation</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </motion.div>
  );
}
