import { FIRM_CONFIG, PRACTICE_AREAS } from '../data/firmData';
import { AboutSubRoute } from './AboutPages';
import { UtilityToolId } from './UtilitiesPage';
import { FirmLogo } from './FirmLogo';

interface FooterProps {
  onNavigateAbout: (path: AboutSubRoute) => void;
  onSelectServiceSlug: (slug: string) => void;
  onNavigateServicesIndex: () => void;
  onNavigateInsights: () => void;
  onNavigatePublications: () => void;
  onNavigateUtilities: (tool?: UtilityToolId) => void;
  onNavigateSection: (sectionId: string) => void;
}

export function Footer({
  onNavigateAbout,
  onSelectServiceSlug,
  onNavigateServicesIndex,
  onNavigateInsights,
  onNavigatePublications,
  onNavigateUtilities,
  onNavigateSection,
}: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0A1D33] text-slate-300">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-700/70">
          {/* Column 1: Firm Identity & Monogram Logo */}
          <div className="lg:col-span-4">
            <FirmLogo variant="full" theme="dark" />
            <p className="text-sm text-slate-300/90 leading-relaxed mt-4 max-w-sm">
              Led by {FIRM_CONFIG.principal.name}, providing structured audit &amp; assurance, direct &amp; indirect taxation, and corporate regulatory counsel across North India.
            </p>
            <p className="text-xs text-slate-400 mt-4 tabular-nums">
              {FIRM_CONFIG.domain}
            </p>
          </div>

          {/* Column 2: Firm, Knowledge & Utilities */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-white mb-4">
              Firm &amp; Resources
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateSection('home');
                  }}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateAbout('/about');
                  }}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  About Firm
                </a>
              </li>
              <li>
                <a
                  href="/about/firms-values"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateAbout('/about/firms-values');
                  }}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Firm&apos;s Values
                </a>
              </li>
              <li>
                <a
                  href="/about/leadership"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateAbout('/about/leadership');
                  }}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Leadership
                </a>
              </li>
              <li>
                <a
                  href="/insights"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateInsights();
                  }}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Insights &amp; Alerts
                </a>
              </li>
              <li>
                <a
                  href="/publications"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigatePublications();
                  }}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Publications
                </a>
              </li>
              <li>
                <a
                  href="/utilities"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateUtilities();
                  }}
                  className="text-[#E6B865] hover:text-white transition-colors font-medium"
                >
                  Utilities &amp; Calculators
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Practice Areas */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-white mb-4">
              Practice Areas
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="/services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateServicesIndex();
                  }}
                  className="text-[#E6B865] hover:text-white transition-colors font-medium"
                >
                  All Practice Verticals
                </a>
              </li>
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
