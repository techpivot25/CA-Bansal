import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Phone, Mail, ShieldCheck, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import {
  FIRM_CONFIG,
  FIRM_VALUES,
  EXPERIENCE_PILLARS,
  EXPERIENCE_LIFECYCLE,
  REGIONAL_HUBS,
} from '../data/firmData';
import { EDITORIAL_EASE, HeroEnter, Reveal } from './MotionPrimitives';

export type AboutSubRoute = '/about' | '/about/firms-values' | '/about/our-experience' | '/about/leadership';

interface AboutPageHeaderProps {
  activeRoute: AboutSubRoute;
  breadcrumbLabel: string;
  title: string;
  subtitle: string;
  onNavigateHome: () => void;
  onNavigateAbout: (path: AboutSubRoute) => void;
}

const ABOUT_TABS: { path: AboutSubRoute; label: string }[] = [
  { path: '/about', label: 'Firm Overview' },
  { path: '/about/firms-values', label: "Firm's Values" },
  { path: '/about/our-experience', label: 'The Firm Experience' },
  { path: '/about/leadership', label: 'Leadership' },
];

function AboutPageHeader({
  activeRoute,
  breadcrumbLabel,
  title,
  subtitle,
  onNavigateHome,
  onNavigateAbout,
}: AboutPageHeaderProps) {
  return (
    <>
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
              {activeRoute === '/about' ? (
                <span className="text-[#E6B865] font-semibold">About</span>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => onNavigateAbout('/about')}
                    className="hover:text-white transition-colors"
                  >
                    About
                  </button>
                  <span className="text-slate-400" aria-hidden="true">/</span>
                  <span className="text-[#E6B865] font-semibold">{breadcrumbLabel}</span>
                </>
              )}
            </nav>

            <p className="text-xs font-semibold uppercase tracking-wider text-[#E6B865] mb-2">
              {FIRM_CONFIG.firmName} · {FIRM_CONFIG.subtitle}
            </p>
            <h1
              className="font-display font-bold tracking-tight text-white [text-wrap:balance] leading-[1.14] max-w-3xl"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}
            >
              {title}
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl mt-4">
              {subtitle}
            </p>
          </HeroEnter>
        </div>
      </section>

      {/* Dedicated About Sub-Navigation Bar */}
      <div className="bg-[#EEF4FA] border-b border-[#D8E2EE]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="About section pages" className="flex items-center gap-2 overflow-x-auto py-3">
            {ABOUT_TABS.map((tab) => {
              const isActive = activeRoute === tab.path;
              return (
                <button
                  key={tab.path}
                  type="button"
                  onClick={() => onNavigateAbout(tab.path)}
                  className={`relative px-4 py-2 text-xs sm:text-sm font-semibold rounded transition-colors whitespace-nowrap shrink-0 min-h-[38px] ${
                    isActive
                      ? 'bg-[#0F2B4C] text-white'
                      : 'text-[#0F2B4C] hover:bg-white hover:text-[#1B4D7E]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </>
  );
}

interface SharedAboutProps {
  onNavigateHome: () => void;
  onNavigateAbout: (path: AboutSubRoute) => void;
  onBookConsultation: () => void;
  onNavigateServicesIndex: () => void;
}

/* 1. /about — Firm Overview */
export function AboutOverviewPage({
  onNavigateHome,
  onNavigateAbout,
  onBookConsultation,
  onNavigateServicesIndex,
}: SharedAboutProps) {
  return (
    <motion.div
      key="about-overview"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
    >
      <AboutPageHeader
        activeRoute="/about"
        breadcrumbLabel="About"
        title="Institutional Ethos, Values & Partner-Led Practice"
        subtitle="Serving enterprises, institutions, and promoter-led businesses across Bathinda, Delhi NCR, and Chandigarh with structured assurance and regulatory clarity."
        onNavigateHome={onNavigateHome}
        onNavigateAbout={onNavigateAbout}
      />

      <section className="bg-white py-16 lg:py-20 border-b border-[#D8E2EE]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl mb-12">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#1B4D7E] mb-2">
                About {FIRM_CONFIG.firmName}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2B4C] mb-4">
                Built on Statutory Discipline &amp; Direct Accountability
              </h2>
              <p className="text-base text-slate-600 leading-relaxed mb-4">
                {FIRM_CONFIG.firmName} is a Chartered Accountancy practice led by{' '}
                <strong className="font-semibold text-[#0F2B4C]">{FIRM_CONFIG.principal.name}</strong>, structured to deliver dependable statutory audits, direct and indirect tax representation, accounting governance, and corporate advisory.
              </p>
              <p className="text-base text-slate-600 leading-relaxed">
                Explore the three pillars that define how our practice operates—from our foundational ethics and client engagement model to partner-level leadership.
              </p>
            </div>
          </Reveal>

          {/* 3 Gateway Cards for Values, Experience, Leadership */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                index: '01',
                title: "Firm's Values",
                path: '/about/firms-values' as AboutSubRoute,
                summary:
                  'Six core professional tenets—Integrity, Independence, Consistency, Clarity, Excellence, and Versatility—guiding every engagement.',
                cta: "Explore Firm's Values",
              },
              {
                index: '02',
                title: 'The Firm Experience',
                path: '/about/our-experience' as AboutSubRoute,
                summary:
                  'Partner-led reviews, monthly compliance calendars, scrutiny-ready working papers, and unified tri-city coordination.',
                cta: 'Explore Our Experience',
              },
              {
                index: '03',
                title: 'Leadership',
                path: '/about/leadership' as AboutSubRoute,
                summary:
                  'Profile and oversight framework of CA Bhushpinder Bansal across assurance, taxation, GST, and financial advisory.',
                cta: 'Meet Leadership',
              },
            ].map((card, idx) => (
              <Reveal key={card.path} delay={idx * 0.06}>
                <motion.article
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
                  className="h-full bg-[#F4F7FB] border border-[#D8E2EE] rounded-md overflow-hidden flex flex-col justify-between hover:bg-white hover:border-[#1B4D7E] transition-all"
                >
                  <div>
                    <div className="bg-[#0F2B4C] px-6 py-3.5 flex items-center justify-between">
                      <span className="text-xs font-semibold tabular-nums text-[#E6B865]">
                        {card.index}.
                      </span>
                      <span className="text-xs text-slate-200">About Section</span>
                    </div>
                    <div className="p-6">
                      <h3 className="font-display text-xl font-bold text-[#0F2B4C] mb-3">
                        {card.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {card.summary}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 py-4 bg-white border-t border-[#D8E2EE]">
                    <button
                      type="button"
                      onClick={() => onNavigateAbout(card.path)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2B4C] hover:text-[#1B4D7E] transition-colors"
                    >
                      <span>{card.cta}</span>
                      <ArrowRight className="w-4 h-4 text-[#C8963E]" aria-hidden="true" />
                    </button>
                  </div>
                </motion.article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Regional Presence Snapshot */}
      <section className="bg-[#EEF4FA] py-16 border-b border-[#D8E2EE]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#1B4D7E] mb-2">
                  Tri-City Coverage
                </p>
                <h2 className="font-display text-2xl font-bold text-[#0F2B4C]">
                  Regional Hubs Across North India
                </h2>
              </div>
              <button
                type="button"
                onClick={onNavigateServicesIndex}
                className="text-sm font-semibold text-[#0F2B4C] hover:text-[#1B4D7E] inline-flex items-center gap-1.5 self-start md:self-auto"
              >
                <span>View Practice Verticals</span>
                <ArrowRight className="w-4 h-4 text-[#C8963E]" aria-hidden="true" />
              </button>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REGIONAL_HUBS.map((hub, idx) => (
              <Reveal key={hub.id} delay={idx * 0.05}>
                <div className="h-full bg-white border border-[#D8E2EE] rounded-md p-6">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#C8963E] mb-2">
                    <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{hub.regionLabel}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#0F2B4C] mb-2">
                    {hub.city}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {hub.coverageSummary}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 bg-[#0F2B4C] text-white rounded-md p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-xl font-bold text-white mb-1">
                Schedule an Introductory Discussion
              </h3>
              <p className="text-sm text-slate-200">
                Connect with {FIRM_CONFIG.principal.name} and our advisory desk across Bathinda, Delhi NCR, and Chandigarh.
              </p>
            </div>
            <button
              type="button"
              onClick={onBookConsultation}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#0F2B4C] bg-[#E6B865] hover:bg-[#d7a752] rounded transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
            >
              <span>Book Consultation</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </motion.div>
  );
}

/* 2. /about/firms-values — Firm's Values (inspired by kcmehta.com/firms-values/) */
export function FirmsValuesPage({
  onNavigateHome,
  onNavigateAbout,
  onBookConsultation,
}: SharedAboutProps) {
  return (
    <motion.div
      key="firms-values"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
    >
      <AboutPageHeader
        activeRoute="/about/firms-values"
        breadcrumbLabel="Firm's Values"
        title="Firm's Values"
        subtitle="Six foundational principles—Integrity, Independence, Consistency, Clarity, Excellence, and Versatility—that anchor every assurance and advisory assignment."
        onNavigateHome={onNavigateHome}
        onNavigateAbout={onNavigateAbout}
      />

      <section className="bg-white py-16 lg:py-20 border-b border-[#D8E2EE]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl mb-12">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#1B4D7E] mb-2">
                Foundational Tenets
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2B4C] mb-4">
                Values That Define Our Professional Conduct
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Chartered accountancy carries statutory trust from regulators, financial institutions, and enterprise stakeholders alike. At {FIRM_CONFIG.firmName}, our practice is governed by six enduring values aligned with the ethical framework of the Institute of Chartered Accountants of India (ICAI).
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FIRM_VALUES.map((val, idx) => (
              <Reveal key={val.index} delay={idx * 0.05}>
                <article className="h-full bg-[#F4F7FB] border border-[#D8E2EE] rounded-md overflow-hidden flex flex-col justify-between">
                  <div>
                    <div className="bg-[#0F2B4C] px-6 py-4 flex items-center justify-between">
                      <span className="text-xs font-semibold tabular-nums text-[#E6B865]">
                        Tenet {val.index}
                      </span>
                      <span className="text-xs text-slate-300">Core Value</span>
                    </div>
                    <div className="p-6">
                      <h3 className="font-display text-xl font-bold text-[#0F2B4C] mb-3">
                        {val.title}
                      </h3>
                      <p className="text-sm text-slate-700 leading-relaxed mb-4">
                        {val.summary}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 py-4 bg-white border-t border-[#D8E2EE]">
                    <p className="text-xs font-semibold text-[#1B4D7E] mb-1">In Practice</p>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {val.practiceApplication}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Next Step Cross-Navigation */}
      <section className="bg-[#EEF4FA] py-14 border-b border-[#D8E2EE]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#1B4D7E] mb-1">
              Continue Exploring About {FIRM_CONFIG.firmName}
            </p>
            <h2 className="font-display text-xl font-bold text-[#0F2B4C]">
              See How These Values Translate Into Client Engagement
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigateAbout('/about/our-experience')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0F2B4C] hover:bg-[#1B4D7E] rounded transition-colors min-h-[44px]"
            >
              <span>The Firm Experience</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onBookConsultation}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0F2B4C] bg-white border border-[#D8E2EE] hover:border-[#0F2B4C] rounded transition-colors min-h-[44px]"
            >
              <span>Contact Us</span>
            </button>
          </div>
        </div>
      </section>
    </motion.div>
  );
}

/* 3. /about/our-experience — The Firm Experience (inspired by kcmehta.com/the-kcm-experience/) */
export function FirmExperiencePage({
  onNavigateHome,
  onNavigateAbout,
  onBookConsultation,
}: SharedAboutProps) {
  return (
    <motion.div
      key="firm-experience"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
    >
      <AboutPageHeader
        activeRoute="/about/our-experience"
        breadcrumbLabel="The Firm Experience"
        title="The BANSAL B & CO. Experience"
        subtitle="How direct partner oversight, proactive monthly calendars, and scrutiny-ready working papers create dependable outcomes for growing businesses."
        onNavigateHome={onNavigateHome}
        onNavigateAbout={onNavigateAbout}
      />

      <section className="bg-white py-16 lg:py-20 border-b border-[#D8E2EE]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {EXPERIENCE_PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.index} delay={idx * 0.05}>
                <article className="h-full bg-[#F4F7FB] border border-[#D8E2EE] rounded-md overflow-hidden flex flex-col justify-between">
                  <div>
                    <div className="bg-[#0F2B4C] px-6 py-4 flex items-center justify-between">
                      <span className="text-xs font-semibold tabular-nums text-[#E6B865]">
                        Pillar {pillar.index}
                      </span>
                      <span className="text-xs text-slate-200">{pillar.subtitle}</span>
                    </div>
                    <div className="p-6 sm:p-7">
                      <h2 className="font-display text-xl font-bold text-[#0F2B4C] mb-3">
                        {pillar.title}
                      </h2>
                      <p className="text-sm text-slate-700 leading-relaxed mb-5">
                        {pillar.description}
                      </p>
                      <div className="pt-4 border-t border-[#D8E2EE]">
                        <p className="text-xs font-semibold text-[#1B4D7E] mb-2.5">
                          Client Impact
                        </p>
                        <ul className="space-y-2">
                          {pillar.outcomes.map((outcome) => (
                            <li
                              key={outcome}
                              className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed"
                            >
                              <Check className="w-4 h-4 text-[#C8963E] shrink-0 mt-0.5" aria-hidden="true" />
                              <span>{outcome}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement Lifecycle Band */}
      <section className="bg-[#0F2B4C] text-white py-16 lg:py-20 border-b border-[#1E4E7F]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#E6B865] mb-2">
                Engagement Lifecycle
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-3">
                From Onboarding Diagnostics to Year-End Assurance
              </h2>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                Every ongoing retainer follows a structured three-stage rhythm designed to eliminate last-minute filing surprises.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {EXPERIENCE_LIFECYCLE.map((stage, idx) => (
              <Reveal key={stage.phase} delay={idx * 0.06}>
                <div className="h-full bg-[#163A63] border border-white/15 rounded-md p-6">
                  <p className="text-xs font-semibold tabular-nums text-[#E6B865] mb-2">
                    {stage.phase}
                  </p>
                  <h3 className="font-display text-lg font-bold text-white mb-3">
                    {stage.title}
                  </h3>
                  <p className="text-sm text-slate-200 leading-relaxed">
                    {stage.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#EEF4FA] py-14 border-b border-[#D8E2EE]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#1B4D7E] mb-1">
              Principal Oversight
            </p>
            <h2 className="font-display text-xl font-bold text-[#0F2B4C]">
              Meet the Leadership Behind {FIRM_CONFIG.firmName}
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigateAbout('/about/leadership')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0F2B4C] hover:bg-[#1B4D7E] rounded transition-colors min-h-[44px]"
            >
              <span>View Leadership</span>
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

/* 4. /about/leadership — Leadership (inspired by kcmehta.com/leadership/) */
export function LeadershipPage({
  onNavigateHome,
  onNavigateAbout,
  onBookConsultation,
}: SharedAboutProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <motion.div
      key="about-leadership"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
    >
      <AboutPageHeader
        activeRoute="/about/leadership"
        breadcrumbLabel="Leadership"
        title="Leadership"
        subtitle={`Partner-led practice governance under ${FIRM_CONFIG.principal.name}, combining statutory rigour with accessible client counsel across Bathinda, Delhi NCR, and Chandigarh.`}
        onNavigateHome={onNavigateHome}
        onNavigateAbout={onNavigateAbout}
      />

      <section className="bg-white py-16 lg:py-20 border-b border-[#D8E2EE]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Biography & Oversight Matrix */}
            <div className="lg:col-span-7">
              <Reveal>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#1B4D7E] mb-2">
                  {FIRM_CONFIG.principal.designation}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2B4C] mb-5">
                  {FIRM_CONFIG.principal.name}
                </h2>
                <div className="space-y-4 mb-10">
                  {FIRM_CONFIG.principal.extendedBio.map((paragraph, idx) => (
                    <p key={idx} className="text-base text-slate-700 leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <div className="pt-8 border-t border-[#D8E2EE]">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#1B4D7E] mb-2">
                    Areas of Direct Oversight
                  </p>
                  <h3 className="font-display text-xl font-bold text-[#0F2B4C] mb-5">
                    Practice Governance Across Verticals
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {FIRM_CONFIG.principal.oversightAreas.map((item, idx) => (
                      <div
                        key={item.domain}
                        className="bg-[#F4F7FB] border border-[#D8E2EE] rounded-md p-5"
                      >
                        <p className="text-xs font-semibold tabular-nums text-[#C8963E] mb-1">
                          0{idx + 1}.
                        </p>
                        <h4 className="font-display text-base font-bold text-[#0F2B4C] mb-1.5">
                          {item.domain}
                        </h4>
                        <p className="text-sm text-slate-600 leading-relaxed">
                          {item.focus}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right Column: Official Firm Card & Direct Contact */}
            <div className="lg:col-span-5">
              <Reveal delay={0.1}>
                <div className="border border-[#1E4E7F] rounded-md bg-[#0F2B4C] text-white p-6 shadow-md">
                  <div className="pb-4 mb-5 border-b border-white/15">
                    <p className="text-xs font-semibold text-[#E6B865] mb-1">
                      {FIRM_CONFIG.principal.qualification}
                    </p>
                    <h3 className="font-display text-xl font-bold text-white">
                      {FIRM_CONFIG.principal.name}
                    </h3>
                    <p className="text-sm text-slate-300 mt-0.5">
                      {FIRM_CONFIG.firmName} · {FIRM_CONFIG.subtitle}
                    </p>
                  </div>

                  <div className="bg-white border border-white/20 rounded overflow-hidden mb-5">
                    {!imageError ? (
                      <img
                        src={FIRM_CONFIG.cardAssetPath}
                        alt="Official firm card of BANSAL B & CO. Chartered Accountants featuring CA Bhushpinder Bansal, contact numbers, and Bathinda, Delhi NCR, and Chandigarh hubs"
                        referrerPolicy="no-referrer"
                        onError={() => setImageError(true)}
                        className="w-full h-auto object-contain block"
                      />
                    ) : (
                      <div className="aspect-[16/10] flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#F4F7FB] to-white">
                        <ShieldCheck className="w-8 h-8 text-[#C8963E] mb-3" aria-hidden="true" />
                        <p className="font-display text-lg font-bold text-[#0F2B4C]">{FIRM_CONFIG.firmName}</p>
                        <p className="text-xs text-slate-500 mt-1">{FIRM_CONFIG.subtitle}</p>
                        <p className="text-sm font-medium text-[#0F2B4C] mt-3">{FIRM_CONFIG.principal.name}</p>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2.5 text-sm pb-5 mb-5 border-b border-white/15">
                    {FIRM_CONFIG.phones.map((phone) => (
                      <div key={phone.display} className="flex items-center justify-between gap-2">
                        <span className="text-xs text-slate-300 flex items-center gap-2">
                          <Phone className="w-3.5 h-3.5 text-[#E6B865]" aria-hidden="true" />
                          <span>{phone.label}</span>
                        </span>
                        <a
                          href={phone.href}
                          className="font-medium text-white hover:text-[#E6B865] transition-colors tabular-nums"
                        >
                          {phone.display}
                        </a>
                      </div>
                    ))}
                    <div className="flex items-center justify-between gap-2 pt-1">
                      <span className="text-xs text-slate-300 flex items-center gap-2">
                        <Mail className="w-3.5 h-3.5 text-[#E6B865]" aria-hidden="true" />
                        <span>Official Email</span>
                      </span>
                      <a
                        href={`mailto:${FIRM_CONFIG.email}`}
                        className="font-medium text-white hover:text-[#E6B865] transition-colors truncate"
                      >
                        {FIRM_CONFIG.email}
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={onBookConsultation}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#0F2B4C] bg-[#E6B865] hover:bg-[#d7a752] rounded transition-colors min-h-[44px]"
                  >
                    <span>Schedule Consultation</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
