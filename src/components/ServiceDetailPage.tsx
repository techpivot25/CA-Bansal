import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, ChevronDown, Phone, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { FIRM_CONFIG, PRACTICE_AREAS, PracticeArea } from '../data/firmData';
import { EDITORIAL_EASE, HeroEnter, Reveal } from './MotionPrimitives';

interface ServiceDetailPageProps {
  practice: PracticeArea;
  onNavigateHome: () => void;
  onNavigateServicesIndex: () => void;
  onNavigateService: (slug: string) => void;
  onInquire: (practiceTitle: string) => void;
}

export function ServiceDetailPage({
  practice,
  onNavigateHome,
  onNavigateServicesIndex,
  onNavigateService,
  onInquire,
}: ServiceDetailPageProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <motion.div
      key={practice.slug}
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
                onClick={onNavigateServicesIndex}
                className="hover:text-white transition-colors"
              >
                Services
              </button>
              <span className="text-slate-400" aria-hidden="true">/</span>
              <span className="text-[#E6B865] font-semibold">{practice.shortTitle}</span>
            </nav>

            <p className="text-xs font-semibold tabular-nums text-[#E6B865] mb-2">
              Practice Vertical {practice.index} · {practice.statutoryFocus}
            </p>
            <h1
              className="font-display font-bold tracking-tight text-white [text-wrap:balance] leading-[1.14] max-w-3xl"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}
            >
              {practice.title}
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-3xl mt-4">
              {practice.summary}
            </p>
          </HeroEnter>
        </div>
      </section>

      {/* Main Content + Sidebar */}
      <section className="bg-[#F4F7FB] py-14 lg:py-20 border-b border-[#D8E2EE]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Main Editorial Column */}
            <div className="lg:col-span-8 space-y-8">
              {/* Practice Overview Card */}
              <Reveal>
                <div className="bg-white border border-[#D8E2EE] rounded-md p-6 sm:p-8">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#1B4D7E] mb-2">
                    Practice Overview
                  </p>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0F2B4C] mb-4">
                    Statutory Focus &amp; Advisory Approach
                  </h2>
                  <p className="text-base text-slate-700 leading-relaxed">
                    {practice.overview}
                  </p>
                </div>
              </Reveal>

              {/* Scope & Deliverables */}
              <Reveal delay={0.05}>
                <div className="bg-white border border-[#D8E2EE] rounded-md p-6 sm:p-8">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#1B4D7E] mb-2">
                    Core Scope
                  </p>
                  <h2 className="font-display text-xl font-bold text-[#0F2B4C] mb-5">
                    Key Deliverables &amp; Compliance Coverage
                  </h2>
                  <ul className="divide-y divide-slate-100">
                    {practice.deliverables.map((item) => (
                      <li
                        key={item}
                        className="py-3.5 first:pt-0 last:pb-0 flex items-start gap-3 text-sm sm:text-base text-slate-700 leading-relaxed"
                      >
                        <Check className="w-4 h-4 text-[#C8963E] shrink-0 mt-1" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              {/* 3-Phase Engagement Workflow */}
              <Reveal delay={0.1}>
                <div className="bg-white border border-[#D8E2EE] rounded-md p-6 sm:p-8">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#1B4D7E] mb-2">
                    Execution Methodology
                  </p>
                  <h2 className="font-display text-xl font-bold text-[#0F2B4C] mb-6">
                    How Engagements Are Structured
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {practice.engagementStages.map((stage) => (
                      <div
                        key={stage.step}
                        className="bg-[#EEF4FA] border border-[#D8E2EE] rounded p-5"
                      >
                        <p className="text-xs font-semibold tabular-nums text-[#C8963E] mb-1.5">
                          Phase {stage.step}
                        </p>
                        <h3 className="font-display text-base font-bold text-[#0F2B4C] mb-2">
                          {stage.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {stage.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              {/* Entity Profiles */}
              <Reveal delay={0.12}>
                <div className="bg-white border border-[#D8E2EE] rounded-md p-6 sm:p-8">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#1B4D7E] mb-2">
                    Applicability
                  </p>
                  <h2 className="font-display text-xl font-bold text-[#0F2B4C] mb-4">
                    Entity Profiles &amp; Organisations Served
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {practice.applicableTo.map((entity) => (
                      <div
                        key={entity}
                        className="px-4 py-3 bg-[#F4F7FB] border border-[#D8E2EE] rounded text-sm font-medium text-[#0F2B4C]"
                      >
                        {entity}
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              {/* Animated FAQ Accordion */}
              <Reveal delay={0.14}>
                <div className="bg-white border border-[#D8E2EE] rounded-md p-6 sm:p-8">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#1B4D7E] mb-2">
                    Common Questions
                  </p>
                  <h2 className="font-display text-xl font-bold text-[#0F2B4C] mb-5">
                    Procedural Clarifications
                  </h2>
                  <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
                    {practice.faqs.map((faq, idx) => {
                      const isOpen = openFaqIndex === idx;
                      return (
                        <div key={faq.question}>
                          <button
                            type="button"
                            aria-expanded={isOpen}
                            onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                            className="w-full py-4 flex items-center justify-between gap-4 text-left font-display text-sm sm:text-base font-semibold text-[#0F2B4C] hover:text-[#1B4D7E] transition-colors"
                          >
                            <span>{faq.question}</span>
                            <ChevronDown
                              className={`w-4 h-4 text-[#C8963E] shrink-0 transition-transform duration-200 ${
                                isOpen ? 'rotate-180' : ''
                              }`}
                              aria-hidden="true"
                            />
                          </button>
                          <AnimatePresence initial={false}>
                            {isOpen && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                                className="overflow-hidden"
                              >
                                <p className="pb-4 text-sm text-slate-600 leading-relaxed">
                                  {faq.answer}
                                </p>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right Sticky Sidebar: Service Switcher + Direct Consultation Card */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
              <div className="bg-white border border-[#D8E2EE] rounded-md overflow-hidden">
                <div className="bg-[#EEF4FA] px-5 py-4 border-b border-[#D8E2EE] flex items-center justify-between">
                  <h2 className="font-display text-sm font-bold text-[#0F2B4C]">
                    All Services
                  </h2>
                  <button
                    type="button"
                    onClick={onNavigateServicesIndex}
                    className="text-xs font-semibold text-[#1B4D7E] hover:text-[#0F2B4C] transition-colors"
                  >
                    Overview
                  </button>
                </div>
                <nav aria-label="Service vertical navigation" className="divide-y divide-slate-100">
                  {PRACTICE_AREAS.map((area) => {
                    const isCurrent = area.slug === practice.slug;
                    return (
                      <button
                        key={area.id}
                        type="button"
                        onClick={() => onNavigateService(area.slug)}
                        className={`w-full text-left px-5 py-3.5 flex items-center justify-between gap-3 transition-colors ${
                          isCurrent
                            ? 'bg-[#0F2B4C] text-white'
                            : 'text-slate-700 hover:bg-[#F4F7FB] hover:text-[#0F2B4C]'
                        }`}
                      >
                        <div className="flex items-baseline gap-2.5 min-w-0">
                          <span
                            className={`text-xs font-semibold tabular-nums shrink-0 ${
                              isCurrent ? 'text-[#E6B865]' : 'text-[#C8963E]'
                            }`}
                          >
                            {area.index}.
                          </span>
                          <span className="text-sm font-medium truncate">
                            {area.title}
                          </span>
                        </div>
                        <ArrowRight
                          className={`w-3.5 h-3.5 shrink-0 ${
                            isCurrent ? 'text-[#E6B865]' : 'text-slate-400'
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* Color-Filled Deep Navy Consultation Card */}
              <div className="bg-[#0F2B4C] text-white rounded-md p-6 border border-[#1E4E7F]">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#E6B865] mb-1.5">
                  Direct Advisory Desk
                </p>
                <h3 className="font-display text-lg font-bold text-white mb-2">
                  Discuss {practice.shortTitle}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed mb-5">
                  Led by {FIRM_CONFIG.principal.name} across {FIRM_CONFIG.hubsList.join(', ')}.
                </p>

                <div className="space-y-2.5 text-xs pb-5 mb-5 border-b border-slate-700/80">
                  {FIRM_CONFIG.phones.map((phone) => (
                    <a
                      key={phone.display}
                      href={phone.href}
                      className="flex items-center gap-2 text-slate-200 hover:text-white transition-colors tabular-nums"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#E6B865]" aria-hidden="true" />
                      <span>{phone.display}</span>
                    </a>
                  ))}
                  <a
                    href={`mailto:${FIRM_CONFIG.email}`}
                    className="flex items-center gap-2 text-slate-200 hover:text-white transition-colors break-all"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#E6B865] shrink-0" aria-hidden="true" />
                    <span>{FIRM_CONFIG.email}</span>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => onInquire(practice.title)}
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
