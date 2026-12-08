import { FIRM_CONFIG, PRACTICE_AREAS } from '../data/firmData';

interface FooterProps {
  onSelectServiceSlug: (slug: string) => void;
  onNavigateServicesIndex: () => void;
  onNavigateSection: (sectionId: string) => void;
}

export function Footer({
  onSelectServiceSlug,
  onNavigateServicesIndex,
  onNavigateSection,
}: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0A1D33] text-slate-300">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-700/70">
          {/* Column 1: Firm Identity */}
          <div className="lg:col-span-4">
            <p className="font-display text-lg font-bold text-white tracking-tight">
              {FIRM_CONFIG.firmName}
            </p>
            <p className="text-xs font-medium text-[#E6B865] tracking-wide mt-1">
              {FIRM_CONFIG.subtitle}
            </p>
            <p className="text-sm text-slate-300/90 leading-relaxed mt-4 max-w-sm">
              Led by {FIRM_CONFIG.principal.name}, providing structured audit &amp; assurance, direct &amp; indirect taxation, and corporate regulatory counsel across North India.
            </p>
            <p className="text-xs text-slate-400 mt-4 tabular-nums">
              {FIRM_CONFIG.domain}
            </p>
          </div>

          {/* Column 2: Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-white mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { id: 'home', label: 'Home' },
                { id: 'about', label: 'Leadership & Ethos' },
              ].map((link) => (
                <li key={link.id}>
                  <a
                    href={`/#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateSection(link.id);
                    }}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateServicesIndex();
                  }}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Practice Areas
                </a>
              </li>
              {[
                { id: 'footprint', label: 'Regional Hubs' },
                { id: 'insights', label: 'Insights & Updates' },
                { id: 'contact', label: 'Contact Us' },
              ].map((link) => (
                <li key={link.id}>
                  <a
                    href={`/#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateSection(link.id);
                    }}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Practice Areas (Links to /services/:slug pages) */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-white mb-4">
              Practice Areas
            </h3>
            <ul className="space-y-2.5 text-sm">
              {PRACTICE_AREAS.map((area) => (
                <li key={area.id}>
                  <a
                    href={`/services/${area.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectServiceSlug(area.slug);
                    }}
                    className="text-left text-slate-300 hover:text-white transition-colors"
                  >
                    {area.shortTitle}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Direct Contact & Hubs */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-white mb-4">
              Direct Desk &amp; Hubs
            </h3>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-xs text-slate-400 mb-1">Telephone</p>
                {FIRM_CONFIG.phones.map((phone) => (
                  <a
                    key={phone.display}
                    href={phone.href}
                    className="block text-slate-200 hover:text-white transition-colors tabular-nums"
                  >
                    {phone.display}
                  </a>
                ))}
              </div>
              <div>
                <p className="text-xs text-slate-400 mb-1">Email</p>
                <a
                  href={`mailto:${FIRM_CONFIG.email}`}
                  className="text-slate-200 hover:text-white transition-colors break-all"
                >
                  {FIRM_CONFIG.email}
                </a>
              </div>
              <div>
                <p className="text-xs text-slate-400 mb-1">Practice Hubs</p>
                <p className="text-slate-200">
                  {FIRM_CONFIG.hubsList.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom ICAI Notice & Copyright */}
        <div className="pt-8 space-y-4">
          <p className="text-xs text-slate-400 leading-relaxed max-w-4xl">
            {FIRM_CONFIG.icaiDisclaimer}
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-400 pt-2">
            <p className="tabular-nums">
              © {currentYear} {FIRM_CONFIG.firmName} {FIRM_CONFIG.subtitle}. All rights reserved.
            </p>
            <p>
              {FIRM_CONFIG.domain} · {FIRM_CONFIG.hubsList.join(' / ')}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
