import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { PRACTICE_AREAS } from '../data/firmData';
import { EDITORIAL_EASE, Reveal } from './MotionPrimitives';

interface ServicesGridProps {
  onSelectServiceSlug: (slug: string) => void;
  onNavigateServicesIndex: () => void;
}

export function ServicesGrid({
  onSelectServiceSlug,
  onNavigateServicesIndex,
}: ServicesGridProps) {
  return (
    <section id="services" className="bg-white py-16 lg:py-24 border-b border-[#D8E2EE]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#1B4D7E] mb-2">
                Practice Areas
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2B4C] [text-wrap:balance]">
                Comprehensive Accounting, Assurance &amp; Tax Capabilities
              </h2>
              <p className="text-base text-slate-600 mt-3 leading-relaxed">
                Our practice is organised into six specialised verticals to provide businesses and individuals with structured statutory compliance and clear financial counsel.
              </p>
            </div>
            <button
              type="button"
              onClick={onNavigateServicesIndex}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0F2B4C] hover:bg-[#1B4D7E] rounded transition-colors whitespace-nowrap shrink-0 self-start md:self-auto min-h-[42px]"
            >
              <span>All Practice Pages</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRACTICE_AREAS.map((area, idx) => (
            <Reveal key={area.id} delay={idx * 0.05}>
              <motion.article
                whileHover={{ y: -3 }}
                transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
                className="h-full bg-[#F4F7FB] border border-[#D8E2EE] rounded-md overflow-hidden flex flex-col justify-between hover:bg-white hover:border-[#1B4D7E] hover:shadow-sm transition-all duration-150 group"
              >
                <div>
                  <div className="bg-[#0F2B4C] px-6 py-3.5 flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold tabular-nums text-[#E6B865]">
                      {area.index}.
                    </span>
                    <span className="text-xs text-slate-200 truncate max-w-[200px]">
                      {area.shortTitle}
                    </span>
                  </div>

                  <div className="p-6">
                    <h3 className="font-display text-lg font-bold text-[#0F2B4C] mb-3 leading-snug">
                      {area.title}
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed mb-5">
                      {area.summary}
                    </p>

                    <ul className="space-y-2">
                      {area.deliverables.slice(0, 3).map((item) => (
                        <li key={item} className="text-xs text-slate-600 leading-relaxed flex items-start gap-2">
                          <span className="text-[#C8963E] font-bold shrink-0" aria-hidden="true">—</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 py-4 bg-white border-t border-[#D8E2EE]">
                  <button
                    type="button"
                    onClick={() => onSelectServiceSlug(area.slug)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2B4C] group-hover:text-[#1B4D7E] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2B4C]"
                  >
                    <span>Explore {area.shortTitle}</span>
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
