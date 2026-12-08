import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { FIRM_CONFIG, PRACTICE_AREAS } from '../data/firmData';
import { EDITORIAL_EASE } from './MotionPrimitives';

interface NavbarProps {
  currentPath: string;
  onNavigateServiceSlug: (slug: string) => void;
  onNavigateServicesIndex: () => void;
  onNavigateSection: (sectionId: string) => void;
}

export function Navbar({
  currentPath,
  onNavigateServiceSlug,
  onNavigateServicesIndex,
  onNavigateSection,
}: NavbarProps) {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isServicesRoute = currentPath.startsWith('/services');

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setServicesOpen(false);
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

  const handleSectionClick = (sectionId: string) => {
    setServicesOpen(false);
    setMobileMenuOpen(false);
    onNavigateSection(sectionId);
  };

  const handleServiceSelect = (slug: string) => {
    setServicesOpen(false);
    setMobileMenuOpen(false);
    onNavigateServiceSlug(slug);
  };

  const handleServicesOverview = () => {
    setServicesOpen(false);
    setMobileMenuOpen(false);
    onNavigateServicesIndex();
  };

  return (
    <header className="sticky top-0 z-40 h-16 bg-white/95 backdrop-blur-sm border-b border-[#D8E2EE]">
      <div className="max-w-[1200px] mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleSectionClick('home');
          }}
          className="font-display text-lg font-bold tracking-tight text-[#0F2B4C] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F2B4C]"
        >
          {FIRM_CONFIG.firmName}
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
          <a
            href="/#home"
            onClick={(e) => {
              e.preventDefault();
              handleSectionClick('home');
            }}
            className="hover:text-[#0F2B4C] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#C8963E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F2B4C]"
          >
            Home
          </a>
          <a
            href="/#about"
            onClick={(e) => {
              e.preventDefault();
              handleSectionClick('about');
            }}
            className="hover:text-[#0F2B4C] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#C8963E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F2B4C]"
          >
            About
          </a>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              onClick={() => setServicesOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1 transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F2B4C] ${
                isServicesRoute
                  ? 'text-[#0F2B4C] font-semibold border-[#C8963E]'
                  : 'border-transparent hover:text-[#0F2B4C] hover:border-[#C8963E]'
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-150 ${
                  servicesOpen ? 'rotate-180 text-[#0F2B4C]' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {servicesOpen && (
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

          <a
            href="/#insights"
            onClick={(e) => {
              e.preventDefault();
              handleSectionClick('insights');
            }}
            className="hover:text-[#0F2B4C] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#C8963E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F2B4C]"
          >
            Insights
          </a>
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

        {/* Zone 3: Single primary action (+ mobile menu trigger) */}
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
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded border border-[#D8E2EE] text-[#0F2B4C] hover:bg-[#EEF4FA] transition-colors"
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
            className="md:hidden bg-white border-b border-[#D8E2EE] shadow-lg max-h-[82vh] overflow-y-auto"
          >
            <nav aria-label="Mobile navigation" className="px-4 py-4 space-y-1">
              {[
                { id: 'home', label: 'Home' },
                { id: 'about', label: 'About' },
              ].map((item) => (
                <a
                  key={item.id}
                  href={`/#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleSectionClick(item.id);
                  }}
                  className="block px-3 py-2.5 text-base font-medium text-[#0F2B4C] hover:bg-[#EEF4FA] rounded transition-colors"
                >
                  {item.label}
                </a>
              ))}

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

              {[
                { id: 'footprint', label: 'Offices & Coverage' },
                { id: 'insights', label: 'Insights' },
                { id: 'contact', label: 'Contact' },
              ].map((item) => (
                <a
                  key={item.id}
                  href={`/#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleSectionClick(item.id);
                  }}
                  className="block px-3 py-2.5 text-base font-medium text-[#0F2B4C] hover:bg-[#EEF4FA] rounded transition-colors"
                >
                  {item.label}
                </a>
              ))}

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
