import { ArrowRight, Phone, Mail } from 'lucide-react';
import { motion } from 'motion/react';
import { FIRM_CONFIG, PRACTICE_AREAS } from '../data/firmData';
import { EDITORIAL_EASE, HeroEnter } from './MotionPrimitives';

interface HeroProps {
  onSelectServiceSlug: (slug: string) => void;
  onNavigateServicesIndex: () => void;
  onNavigateSection: (sectionId: string) => void;
}

export function Hero({
  onSelectServiceSlug,
  onNavigateServicesIndex,
  onNavigateSection,
}: HeroProps) {
  return (
    <section id="home" className="border-b border-[#D8E2EE]">
      {/* Color-Filled Deep Institutional Navy Hero Band (kcmehta.com-inspired) */}
      <div className="bg-gradient-to-br from-[#0F2B4C] via-[#133863] to-[#1B4D7E] text-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-14 lg:pt-20 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Focal Editorial Column */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <HeroEnter>
                <p className="text-sm font-medium text-slate-200 tracking-wide mb-4">
                  <span className="text-[#E6B865] font-semibold">{FIRM_CONFIG.subtitle}</span>
                  <span className="mx-2 text-slate-400" aria-hidden="true">·</span>
                  <span>Bathinda</span>
                  <span className="mx-1.5 text-slate-400" aria-hidden="true">/</span>
                  <span>Delhi NCR</span>
                  <span className="mx-1.5 text-slate-400" aria-hidden="true">/</span>
                  <span>Chandigarh</span>
                </p>

                <h1
                  className="font-display font-bold tracking-tight text-white [text-wrap:balance] leading-[1.12] mb-6"
                  style={{ fontSize: 'clamp(2.25rem, 4vw, 3.35rem)' }}
                >
                  Structured Assurance, Taxation &amp; Regulatory Counsel
                </h1>

                <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl mb-8">
                  Led by <strong className="font-semibold text-white">{FIRM_CONFIG.principal.name}</strong>,{' '}
                  {FIRM_CONFIG.firmName} advises enterprises, promoters, and institutions on statutory audits,
                  direct tax representation, GST governance, and corporate compliance across North India.
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={onNavigateServicesIndex}
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#0F2B4C] bg-[#E6B865] hover:bg-[#d7a752] rounded transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <span>Explore Practice Areas</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigateSection('contact')}
                    className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white bg-white/10 border border-white/30 hover:bg-white/20 rounded transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    Get in Touch
                  </button>
                </div>
              </HeroEnter>

              {/* Direct Contact Line */}
              <HeroEnter delay={0.1}>
                <div className="mt-10 pt-6 border-t border-white/15 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-slate-200">
                  <div className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-[#E6B865] shrink-0" aria-hidden="true" />
                    <a
                      href={FIRM_CONFIG.phones[0].href}
                      className="font-medium text-white hover:text-[#E6B865] transition-colors tabular-nums"
                    >
                      {FIRM_CONFIG.phones[0].display}
                    </a>
                    <span className="text-white/30" aria-hidden="true">|</span>
                    <a
                      href={FIRM_CONFIG.phones[1].href}
                      className="font-medium text-white hover:text-[#E6B865] transition-colors tabular-nums"
                    >
                      {FIRM_CONFIG.phones[1].display}
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-[#E6B865] shrink-0" aria-hidden="true" />
                    <a
                      href={`mailto:${FIRM_CONFIG.email}`}
                      className="font-medium text-white hover:text-[#E6B865] transition-colors"
                    >
                      {FIRM_CONFIG.email}
                    </a>
                  </div>
                </div>
              </HeroEnter>
            </div>

            {/* Right Executive Key-Pillars Summary Panel (Crisp Ice-Blue Card on Navy) */}
            <HeroEnter delay={0.08} className="lg:col-span-5 flex">
              <div className="w-full bg-white text-[#0F2B4C] border border-white/20 rounded-md p-6 sm:p-7 shadow-lg flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                    <h2 className="font-display text-sm font-bold text-[#0F2B4C] tracking-wide">
                      Core Practice Pillars
                    </h2>
                    <span className="text-xs font-semibold text-[#1B4D7E] tabular-nums">
                      {FIRM_CONFIG.domain}
                    </span>
                  </div>

                  <ul className="divide-y divide-slate-100 mt-2">
                    {PRACTICE_AREAS.map((area) => (
                      <li key={area.id}>
                        <motion.button
                          type="button"
                          whileHover={{ x: 3 }}
                          transition={{ duration: 0.15, ease: EDITORIAL_EASE }}
                          onClick={() => onSelectServiceSlug(area.slug)}
                          className="w-full py-3 flex items-center justify-between gap-4 text-left group transition-colors"
                        >
                          <div className="flex items-baseline gap-3 min-w-0">
                            <span className="text-xs font-semibold tabular-nums text-[#C8963E] shrink-0">
                              {area.index}.
                            </span>
                            <span className="text-sm font-semibold text-[#0F2B4C] group-hover:text-[#1B4D7E] truncate">
                              {area.title}
                            </span>
                          </div>
                          <ArrowRight
                            className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#1B4D7E] transition-colors duration-150 shrink-0"
                            aria-hidden="true"
                          />
                        </motion.button>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
                  <span className="font-medium text-[#1B4D7E]">Partner-Led Practice</span>
                  <span className="text-slate-300" aria-hidden="true">·</span>
                  <span>{FIRM_CONFIG.officeHours}</span>
                </div>
              </div>
            </HeroEnter>
          </div>
        </div>
      </div>

      {/* Full-Width 4-Column Ice-Blue Institutional Anchor Strip */}
      <div className="bg-[#EEF4FA]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          <div>
            <p className="text-xs font-semibold text-[#1B4D7E] tabular-nums mb-1">01 · Practice Governance</p>
            <p className="font-display text-base font-bold text-[#0F2B4C]">Partner-Led Oversight</p>
            <p className="text-sm text-slate-600 mt-1 leading-relaxed">
              Direct review by CA Bhushpinder Bansal across assurance and tax engagements.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[#1B4D7E] tabular-nums mb-1">02 · Regional Hubs</p>
            <p className="font-display text-base font-bold text-[#0F2B4C]">Tri-Region Presence</p>
            <p className="text-sm text-slate-600 mt-1 leading-relaxed">
              Integrated client service coverage across Bathinda, Delhi NCR, and Chandigarh.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[#1B4D7E] tabular-nums mb-1">03 · Statutory Depth</p>
            <p className="font-display text-base font-bold text-[#0F2B4C]">Audit, Tax &amp; GST</p>
            <p className="text-sm text-slate-600 mt-1 leading-relaxed">
              Structured working papers, faceless assessment briefs, and ITC reconciliations.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[#1B4D7E] tabular-nums mb-1">04 · Professional Standards</p>
            <p className="font-display text-base font-bold text-[#0F2B4C]">ICAI Aligned Conduct</p>
            <p className="text-sm text-slate-600 mt-1 leading-relaxed">
              Fact-based compliance, ethical confidentiality, and statutory timeline discipline.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
