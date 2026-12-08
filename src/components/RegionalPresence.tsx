import { useState } from 'react';
import { MapPin, Phone, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { REGIONAL_HUBS, RegionalHub } from '../data/firmData';
import { EDITORIAL_EASE, Reveal } from './MotionPrimitives';

interface RegionalPresenceProps {
  onSelectHubForConsultation: (city: string) => void;
}

export function RegionalPresence({ onSelectHubForConsultation }: RegionalPresenceProps) {
  const [activeHubId, setActiveHubId] = useState<RegionalHub['id']>('bathinda');
  const activeHub = REGIONAL_HUBS.find((h) => h.id === activeHubId) ?? REGIONAL_HUBS[0];

  return (
    <section id="footprint" className="bg-white py-16 lg:py-24 border-b border-[#D8E2EE]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#1B4D7E] mb-2">
                Regional Footprint
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2B4C] [text-wrap:balance]">
                Bathinda, Delhi NCR &amp; Chandigarh
              </h2>
              <p className="text-base text-slate-600 mt-3 leading-relaxed">
                Coordinated assurance, taxation, and regulatory representation across three primary commercial corridors in North India.
              </p>
            </div>

            {/* Interactive Hub Selector Tabs with animated active indicator */}
            <div
              role="tablist"
              aria-label="Regional hubs"
              className="inline-flex items-center gap-1 p-1 bg-[#EEF4FA] border border-[#D8E2EE] rounded-md self-start md:self-auto"
            >
              {REGIONAL_HUBS.map((hub) => {
                const isActive = hub.id === activeHubId;
                return (
                  <button
                    key={hub.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveHubId(hub.id)}
                    className={`relative px-4 py-2 text-xs font-semibold rounded transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[36px] ${
                      isActive ? 'text-white' : 'text-[#0F2B4C] hover:text-[#1B4D7E]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeHubPill"
                        transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                        className="absolute inset-0 bg-[#0F2B4C] rounded"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{hub.city}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Highlighted Active Hub Panel — Color-Filled Deep Institutional Navy */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeHub.id}
            role="tabpanel"
            aria-label={`${activeHub.city} regional details`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
            className="bg-gradient-to-br from-[#0F2B4C] to-[#173D69] text-white border border-[#1E4E7F] rounded-md p-6 sm:p-8 mb-8"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#E6B865] mb-2">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{activeHub.regionLabel}</span>
                </div>
                <h3 className="font-display text-2xl font-bold text-white mb-3">
                  {activeHub.city} Practice Hub
                </h3>
                <p className="text-base text-slate-200 leading-relaxed mb-5">
                  {activeHub.coverageSummary}
                </p>
                <div className="pt-4 border-t border-white/15">
                  <p className="text-xs font-semibold text-[#E6B865] mb-1.5">Primary Practice Focus</p>
                  <p className="text-sm font-medium text-white leading-relaxed">
                    {activeHub.practiceFocus}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5 lg:pl-8 lg:border-l lg:border-white/15 flex flex-col justify-between h-full">
                <div>
                  <p className="text-xs font-semibold text-[#E6B865] mb-3">
                    Sectors Served in {activeHub.city}
                  </p>
                  <ul className="space-y-2 mb-6">
                    {activeHub.keyIndustries.map((sector) => (
                      <li key={sector} className="text-sm text-slate-200 flex items-start gap-2.5">
                        <span className="text-[#E6B865] font-bold" aria-hidden="true">—</span>
                        <span>{sector}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
                  <a
                    href={`tel:${activeHub.coordinationPhone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#E6B865] transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#E6B865]" aria-hidden="true" />
                    <span>{activeHub.coordinationPhone}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => onSelectHubForConsultation(activeHub.city)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#0F2B4C] bg-[#E6B865] hover:bg-[#d7a752] rounded transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
                  >
                    <span>Connect with {activeHub.city} Desk</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* 3-Column Overview Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REGIONAL_HUBS.map((hub) => {
            const isSelected = hub.id === activeHubId;
            return (
              <button
                key={hub.id}
                type="button"
                onClick={() => setActiveHubId(hub.id)}
                className={`text-left p-5 rounded-md border transition-colors duration-150 ${
                  isSelected
                    ? 'bg-[#EEF4FA] border-[#0F2B4C]'
                    : 'bg-[#F4F7FB] border-[#D8E2EE] hover:border-[#1B4D7E] hover:bg-[#EEF4FA]'
                }`}
              >
                <p className="text-xs font-semibold text-[#1B4D7E] mb-1">{hub.regionLabel}</p>
                <p className="font-display text-lg font-bold text-[#0F2B4C]">{hub.city}</p>
                <p className="text-xs text-slate-600 mt-2 line-clamp-2 leading-relaxed">
                  {hub.practiceFocus}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
