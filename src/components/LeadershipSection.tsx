import { useState } from 'react';
import { Phone, Mail, ShieldCheck } from 'lucide-react';
import { APPROACH_PILLARS, FIRM_CONFIG } from '../data/firmData';
import { Reveal } from './MotionPrimitives';

export function LeadershipSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="about" className="bg-[#EEF4FA] py-16 lg:py-24 border-b border-[#D8E2EE]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Firm Ethos & Principal Profile */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="text-xs font-semibold tracking-wider uppercase text-[#1B4D7E] mb-2">
                Leadership &amp; Practice Ethos
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2B4C] [text-wrap:balance] mb-5">
                Partner-Led Accountability &amp; Statutory Discipline
              </h2>

              <p className="text-base text-slate-700 leading-relaxed mb-4">
                {FIRM_CONFIG.firmName} operates on a foundational principle: complex tax, audit, and regulatory matters require direct partner engagement rather than layered delegation.
              </p>
              <p className="text-base text-slate-700 leading-relaxed mb-8">
                Under the leadership of <strong className="font-semibold text-[#0F2B4C]">{FIRM_CONFIG.principal.name}</strong> ({FIRM_CONFIG.principal.qualification}), the firm combines meticulous working-paper standards with practical commercial clarity—helping promoters, finance teams, and institutions remain consistently compliant.
              </p>
            </Reveal>

            {/* 4 Operating Principles in Color-Filled Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4">
              {APPROACH_PILLARS.map((pillar, idx) => (
                <Reveal key={pillar.index} delay={idx * 0.05}>
                  <div className="h-full bg-white border border-[#D8E2EE] rounded-md p-5">
                    <p className="text-xs font-semibold tabular-nums text-[#C8963E] mb-1">
                      {pillar.index}.
                    </p>
                    <h3 className="font-display text-base font-bold text-[#0F2B4C] mb-1.5">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Right Column: Color-Filled Deep Navy Official Firm Card & Principal Credentials */}
          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <div className="border border-[#1E4E7F] rounded-md bg-[#0F2B4C] text-white p-6 shadow-md">
                <div className="pb-4 mb-5 border-b border-white/15">
                  <p className="text-xs font-semibold text-[#E6B865] mb-1">
                    {FIRM_CONFIG.principal.designation}
                  </p>
                  <h3 className="font-display text-xl font-bold text-white">
                    {FIRM_CONFIG.principal.name}
                  </h3>
                  <p className="text-sm text-slate-300 mt-0.5">
                    {FIRM_CONFIG.firmName} · {FIRM_CONFIG.subtitle}
                  </p>
                </div>

                {/* Embedded Official Business Card Asset with Fallback */}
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

                <p className="text-xs text-slate-300 leading-relaxed mb-5">
                  {FIRM_CONFIG.principal.overview}
                </p>

                <div className="pt-4 border-t border-white/15 space-y-2.5 text-sm">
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
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
