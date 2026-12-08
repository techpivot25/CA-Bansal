import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PRACTICE_AREAS } from '../data/firmData';
import { EDITORIAL_EASE } from './MotionPrimitives';
import { AboutSubRoute } from './AboutPages';
import { UtilityToolId } from './UtilitiesPage';
import { FirmLogo } from './FirmLogo';

interface NavbarProps {
  currentPath: string;
  onNavigateAbout: (path: AboutSubRoute) => void;
  onNavigateServiceSlug: (slug: string) => void;
  onNavigateServicesIndex: () => void;
  onNavigateInsights: () => void;
  onNavigatePublications: () => void;
  onNavigateUtilities: (tool?: UtilityToolId) => void;
  onNavigateSection: (sectionId: string) => void;
}

const ABOUT_MENU_ITEMS: { path: AboutSubRoute; index: string; label: string }[] = [
  { path: '/about/firms-values', index: '01', label: "Firm's Values" },
  { path: '/about/our-experience', index: '02', label: 'The Firm Experience' },
  { path: '/about/leadership', index: '03', label: 'Leadership' },
];

const UTILITY_MENU_ITEMS: { tool: UtilityToolId; index: string; label: string }[] = [
  { tool: 'tax-calculator', index: '01', label: 'Income Tax Calculator' },
  { tool: 'emi-calculator', index: '02', label: 'Loan EMI Calculator' },
  { tool: 'gst-calculator', index: '03', label: 'GST Calculator' },
  { tool: 'due-dates', index: '04', label: 'Statutory Due Dates' },
  { tool: 'important-links', index: '05', label: 'Official Portal Links' },
];

export function Navbar({
  currentPath,
  onNavigateAbout,
  onNavigateServiceSlug,
  onNavigateServicesIndex,
  onNavigateInsights,
  onNavigatePublications,
  onNavigateUtilities,
  onNavigateSection,
}: NavbarProps) {
  const [openDropdown, setOpenDropdown] = useState<'about' | 'services' | 'insights' | 'utilities' | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navRef = useRef<HTMLElement>(null);

  const isAboutRoute = currentPath.startsWith('/about');
  const isServicesRoute = currentPath.startsWith('/services');
  const isKnowledgeRoute = currentPath.startsWith('/insights') || currentPath.startsWith('/publications');
  const isUtilitiesRoute = currentPath.startsWith('/utilities');

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const closeMenus = () => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  };

  const handleSectionClick = (sectionId: string) => {
    closeMenus();
    onNavigateSection(sectionId);
  };

  const handleAboutSelect = (path: AboutSubRoute) => {
    closeMenus();
    onNavigateAbout(path);
  };

  const handleServiceSelect = (slug: string) => {
    closeMenus();
    onNavigateServiceSlug(slug);
  };

  const handleServicesOverview = () => {
    closeMenus();
    onNavigateServicesIndex();
  };

  const handleInsightsClick = () => {
    closeMenus();
    onNavigateInsights();
  };

  const handlePublicationsClick = () => {
    closeMenus();
    onNavigatePublications();
  };

  const handleUtilitySelect = (tool?: UtilityToolId) => {
    closeMenus();
    onNavigateUtilities(tool);
  };

  return (
    <header className="sticky top-0 z-40 h-16 bg-white/95 backdrop-blur-sm border-b border-[#D8E2EE]">
      <div className="max-w-[1200px] mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6">
        {/* Zone 1: Brand mark + single-line firm wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleSectionClick('home');
          }}
          className="whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F2B4C]"
        >
          <FirmLogo variant="compact" theme="light" />
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          ref={navRef}
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleSectionClick('home');
            }}
            className={`transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F2B4C] ${
              currentPath === '/'
                ? 'text-[#0F2B4C] font-semibold border-[#C8963E]'
                : 'border-transparent hover:text-[#0F2B4C] hover:border-[#C8963E]'
            }`}
          >
            Home
          </a>

          {/* About Dropdown */}
          <div className="relative">
            <button
              type="button"
              aria-expanded={openDropdown === 'about'}
              aria-haspopup="true"
              onClick={() => setOpenDropdown((prev) => (prev === 'about' ? null : 'about'))}
              className={`inline-flex items-center gap-1 transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F2B4C] ${
                isAboutRoute
                  ? 'text-[#0F2B4C] font-semibold border-[#C8963E]'
                  : 'border-transparent hover:text-[#0F2B4C] hover:border-[#C8963E]'
              }`}
            >
              <span>About</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-150 ${
                  openDropdown === 'about' ? 'rotate-180 text-[#0F2B4C]' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {openDropdown === 'about' && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.16, ease: EDITORIAL_EASE }}
                  role="menu"
                  aria-label="About the firm"
                  className="absolute left-0 top-full mt-3 w-72 bg-white border border-[#D8E2EE] shadow-lg rounded-md overflow-hidden z-50"
                >
                  <div className="px-4 py-2.5 bg-[#0F2B4C] text-white flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-200">About The Firm</span>
                    <button
                      type="button"
                      onClick={() => handleAboutSelect('/about')}
                      className="text-xs font-semibold text-[#E6B865] hover:text-white transition-colors"
                    >
                      Overview
                    </button>
                  </div>
                  <div className="py-1 divide-y divide-slate-100">
                    {ABOUT_MENU_ITEMS.map((item) => {
                      const active = currentPath === item.path;
                      return (
                        <a
                          key={item.path}
                          href={item.path}
                          role="menuitem"
                          onClick={(e) => {
                            e.preventDefault();
                            handleAboutSelect(item.path);
                          }}
                          className={`w-full text-left px-4 py-2.5 transition-colors flex items-baseline gap-3 group ${
                            active ? 'bg-[#EEF4FA] text-[#0F2B4C]' : 'hover:bg-[#F4F7FB]'
                          }`}
                        >
                          <span className="text-xs font-semibold tabular-nums text-[#C8963E] shrink-0">
                            {item.index}.
                          </span>
                          <span className="text-sm font-medium text-slate-700 group-hover:text-[#0F2B4C] truncate">
                            {item.label}
                          </span>
                        </a>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Services Dropdown */}
          <div className="relative">
            <button
              type="button"
              aria-expanded={openDropdown === 'services'}
              aria-haspopup="true"
              onClick={() => setOpenDropdown((prev) => (prev === 'services' ? null : 'services'))}
              className={`inline-flex items-center gap-1 transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F2B4C] ${
                isServicesRoute
                  ? 'text-[#0F2B4C] font-semibold border-[#C8963E]'
                  : 'border-transparent hover:text-[#0F2B4C] hover:border-[#C8963E]'
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-150 ${
                  openDropdown === 'services' ? 'rotate-180 text-[#0F2B4C]' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {openDropdown === 'services' && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.16, ease: EDITORIAL_EASE }}
                  role="menu"
                  aria-label="Practice areas"
                  className="absolute left-0 top-full mt-3 w-80 bg-white border border-[#D8E2EE] shadow-lg rounded-md overflow-hidden z-50"
                >
                  <div className="px-4 py-2.5 bg-[#0F2B4C] text-white flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-200">Practice Verticals</span>
                    <button
                      type="button"
                      onClick={handleServicesOverview}
                      className="text-xs font-semibold text-[#E6B865] hover:text-white transition-colors"
                    >
                      All Services
                    </button>
                  </div>
                  <div className="py-1 divide-y divide-slate-100">
                    {PRACTICE_AREAS.map((area) => {
                      const active = currentPath === `/services/${area.slug}`;
                      return (
                        <a
                          key={area.id}
                          href={`/services/${area.slug}`}
                          role="menuitem"
                          onClick={(e) => {
                            e.preventDefault();
                            handleServiceSelect(area.slug);
                          }}
                          className={`w-full text-left px-4 py-2.5 transition-colors flex items-baseline gap-3 group ${
                            active ? 'bg-[#EEF4FA] text-[#0F2B4C]' : 'hover:bg-[#F4F7FB]'
                          }`}
                        >
                          <span className="text-xs font-semibold tabular-nums text-[#C8963E] shrink-0">
                            {area.index}.
                          </span>
                          <span className="text-sm font-medium text-slate-700 group-hover:text-[#0F2B4C] truncate">
                            {area.title}
                          </span>
                        </a>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Insights & Publications Dropdown */}
          <div className="relative">
            <button
              type="button"
              aria-expanded={openDropdown === 'insights'}
              aria-haspopup="true"
              onClick={() => setOpenDropdown((prev) => (prev === 'insights' ? null : 'insights'))}
              className={`inline-flex items-center gap-1 transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F2B4C] ${
                isKnowledgeRoute
                  ? 'text-[#0F2B4C] font-semibold border-[#C8963E]'
                  : 'border-transparent hover:text-[#0F2B4C] hover:border-[#C8963E]'
              }`}
            >
              <span>Insights</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-150 ${
                  openDropdown === 'insights' ? 'rotate-180 text-[#0F2B4C]' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {openDropdown === 'insights' && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.16, ease: EDITORIAL_EASE }}
                  role="menu"
                  aria-label="Insights and Publications"
                  className="absolute left-0 top-full mt-3 w-72 bg-white border border-[#D8E2EE] shadow-lg rounded-md overflow-hidden z-50"
                >
                  <div className="px-4 py-2.5 bg-[#0F2B4C] text-white flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-200">Knowledge Desk</span>
                    <button
                      type="button"
                      onClick={handleInsightsClick}
                      className="text-xs font-semibold text-[#E6B865] hover:text-white transition-colors"
                    >
                      All Alerts
                    </button>
                  </div>
                  <div className="py-1 divide-y divide-slate-100">
                    <a
                      href="/insights"
                      role="menuitem"
                      onClick={(e) => {
                        e.preventDefault();
                        handleInsightsClick();
                      }}
                      className={`w-full text-left px-4 py-2.5 transition-colors flex items-baseline gap-3 group ${
                        currentPath.startsWith('/insights')
                          ? 'bg-[#EEF4FA] text-[#0F2B4C]'
                          : 'hover:bg-[#F4F7FB]'
                      }`}
                    >
                      <span className="text-xs font-semibold tabular-nums text-[#C8963E] shrink-0">
                        01.
                      </span>
                      <span className="text-sm font-medium text-slate-700 group-hover:text-[#0F2B4C] truncate">
                        Insights &amp; Tax Alerts
                      </span>
                    </a>
                    <a
                      href="/publications"
                      role="menuitem"
                      onClick={(e) => {
                        e.preventDefault();
                        handlePublicationsClick();
                      }}
                      className={`w-full text-left px-4 py-2.5 transition-colors flex items-baseline gap-3 group ${
                        currentPath.startsWith('/publications')
                          ? 'bg-[#EEF4FA] text-[#0F2B4C]'
                          : 'hover:bg-[#F4F7FB]'
                      }`}
                    >
                      <span className="text-xs font-semibold tabular-nums text-[#C8963E] shrink-0">
                        02.
                      </span>
                      <span className="text-sm font-medium text-slate-700 group-hover:text-[#0F2B4C] truncate">
                        Publications &amp; Guides
                      </span>
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Utilities Dropdown */}
          <div className="relative">
            <button
              type="button"
              aria-expanded={openDropdown === 'utilities'}
              aria-haspopup="true"
              onClick={() => setOpenDropdown((prev) => (prev === 'utilities' ? null : 'utilities'))}
              className={`inline-flex items-center gap-1 transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F2B4C] ${
                isUtilitiesRoute
                  ? 'text-[#0F2B4C] font-semibold border-[#C8963E]'
                  : 'border-transparent hover:text-[#0F2B4C] hover:border-[#C8963E]'
              }`}
            >
              <span>Utilities</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-150 ${
                  openDropdown === 'utilities' ? 'rotate-180 text-[#0F2B4C]' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {openDropdown === 'utilities' && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.16, ease: EDITORIAL_EASE }}
                  role="menu"
                  aria-label="Client utilities and calculators"
                  className="absolute left-0 top-full mt-3 w-72 bg-white border border-[#D8E2EE] shadow-lg rounded-md overflow-hidden z-50"
                >
                  <div className="px-4 py-2.5 bg-[#0F2B4C] text-white flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-200">Client Utilities</span>
                    <button
                      type="button"
                      onClick={() => handleUtilitySelect()}
                      className="text-xs font-semibold text-[#E6B865] hover:text-white transition-colors"
                    >
                      Open Hub
                    </button>
                  </div>
                  <div className="py-1 divide-y divide-slate-100">
                    {UTILITY_MENU_ITEMS.map((item) => {
                      const active = currentPath === `/utilities/${item.tool}`;
                      return (
                        <a
                          key={item.tool}
                          href={`/utilities/${item.tool}`}
                          role="menuitem"
                          onClick={(e) => {
                            e.preventDefault();
                            handleUtilitySelect(item.tool);
                          }}
                          className={`w-full text-left px-4 py-2.5 transition-colors flex items-baseline gap-3 group ${
                            active ? 'bg-[#EEF4FA] text-[#0F2B4C]' : 'hover:bg-[#F4F7FB]'
                          }`}
                        >
                          <span className="text-xs font-semibold tabular-nums text-[#C8963E] shrink-0">
                            {item.index}.
                          </span>
                          <span className="text-sm font-medium text-slate-700 group-hover:text-[#0F2B4C] truncate">
                            {item.label}
                          </span>
                        </a>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <a
            href="/#contact"
            onClick={(e) => {
              e.preventDefault();
              handleSectionClick('contact');
            }}
            className="hover:text-[#0F2B4C] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#C8963E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F2B4C]"
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: Primary action (+ mobile menu trigger) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSectionClick('contact')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-white bg-[#0F2B4C] hover:bg-[#1B4D7E] rounded transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2B4C]"
          >
            Book Consultation
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded border border-[#D8E2EE] text-[#0F2B4C] hover:bg-[#EEF4FA] transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
            className="lg:hidden bg-white border-b border-[#D8E2EE] shadow-lg max-h-[82vh] overflow-y-auto"
          >
            <nav aria-label="Mobile navigation" className="px-4 py-4 space-y-1">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  handleSectionClick('home');
                }}
                className="block px-3 py-2.5 text-base font-medium text-[#0F2B4C] hover:bg-[#EEF4FA] rounded transition-colors"
              >
                Home
              </a>

              {/* About Sub-pages */}
              <div className="pt-2 pb-1 px-3">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#1B4D7E]">
                    About
                  </span>
                  <button
                    type="button"
                    onClick={() => handleAboutSelect('/about')}
                    className="text-xs font-semibold text-[#0F2B4C] underline"
                  >
                    Overview
                  </button>
                </div>
                <div className="space-y-1 border-t border-slate-100 pt-2">
                  {ABOUT_MENU_ITEMS.map((item) => (
                    <a
                      key={item.path}
                      href={item.path}
                      onClick={(e) => {
                        e.preventDefault();
                        handleAboutSelect(item.path);
                      }}
                      className="flex items-baseline gap-2.5 px-2 py-2 text-sm text-slate-700 hover:text-[#0F2B4C] hover:bg-[#EEF4FA] rounded transition-colors"
                    >
                      <span className="text-xs font-semibold tabular-nums text-[#C8963E]">
                        {item.index}.
                      </span>
                      <span>{item.label}</span>
                    </a>
                  ))}
                </div>
              </div>

              {/* Services Sub-pages */}
              <div className="pt-2 pb-1 px-3">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#1B4D7E]">
                    Services
                  </span>
                  <button
                    type="button"
                    onClick={handleServicesOverview}
                    className="text-xs font-semibold text-[#0F2B4C] underline"
                  >
                    View All
                  </button>
                </div>
                <div className="space-y-1 border-t border-slate-100 pt-2">
                  {PRACTICE_AREAS.map((area) => (
                    <a
                      key={area.id}
                      href={`/services/${area.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleServiceSelect(area.slug);
                      }}
                      className="flex items-baseline gap-2.5 px-2 py-2 text-sm text-slate-700 hover:text-[#0F2B4C] hover:bg-[#EEF4FA] rounded transition-colors"
                    >
                      <span className="text-xs font-semibold tabular-nums text-[#C8963E]">
                        {area.index}.
                      </span>
                      <span>{area.title}</span>
                    </a>
                  ))}
                </div>
              </div>

              {/* Insights & Publications */}
              <div className="pt-2 pb-1 px-3">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#1B4D7E]">
                    Knowledge Desk
                  </span>
                </div>
                <div className="space-y-1 border-t border-slate-100 pt-2">
                  <a
                    href="/insights"
                    onClick={(e) => {
                      e.preventDefault();
                      handleInsightsClick();
                    }}
                    className="flex items-baseline gap-2.5 px-2 py-2 text-sm text-slate-700 hover:text-[#0F2B4C] hover:bg-[#EEF4FA] rounded transition-colors"
                  >
                    <span className="text-xs font-semibold tabular-nums text-[#C8963E]">01.</span>
                    <span>Insights &amp; Tax Alerts</span>
                  </a>
                  <a
                    href="/publications"
                    onClick={(e) => {
                      e.preventDefault();
                      handlePublicationsClick();
                    }}
                    className="flex items-baseline gap-2.5 px-2 py-2 text-sm text-slate-700 hover:text-[#0F2B4C] hover:bg-[#EEF4FA] rounded transition-colors"
                  >
                    <span className="text-xs font-semibold tabular-nums text-[#C8963E]">02.</span>
                    <span>Publications &amp; Guides</span>
                  </a>
                </div>
              </div>

              {/* Utilities */}
              <div className="pt-2 pb-1 px-3">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#1B4D7E]">
                    Utilities
                  </span>
                  <button
                    type="button"
                    onClick={() => handleUtilitySelect()}
                    className="text-xs font-semibold text-[#0F2B4C] underline"
                  >
                    Open Hub
                  </button>
                </div>
                <div className="space-y-1 border-t border-slate-100 pt-2">
                  {UTILITY_MENU_ITEMS.map((item) => (
                    <a
                      key={item.tool}
                      href={`/utilities/${item.tool}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleUtilitySelect(item.tool);
                      }}
                      className="flex items-baseline gap-2.5 px-2 py-2 text-sm text-slate-700 hover:text-[#0F2B4C] hover:bg-[#EEF4FA] rounded transition-colors"
                    >
                      <span className="text-xs font-semibold tabular-nums text-[#C8963E]">
                        {item.index}.
                      </span>
                      <span>{item.label}</span>
                    </a>
                  ))}
                </div>
              </div>

              <a
                href="/#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleSectionClick('contact');
                }}
                className="block px-3 py-2.5 text-base font-medium text-[#0F2B4C] hover:bg-[#EEF4FA] rounded transition-colors"
              >
                Contact
              </a>

              <div className="pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => handleSectionClick('contact')}
                  className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#0F2B4C] hover:bg-[#1B4D7E] rounded transition-colors min-h-[44px]"
                >
                  Book Consultation
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
