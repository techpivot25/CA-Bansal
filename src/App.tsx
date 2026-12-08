import { useState, useCallback, useEffect } from 'react';
import { MotionConfig, AnimatePresence, motion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesGrid } from './components/ServicesGrid';
import { LeadershipSection } from './components/LeadershipSection';
import { RegionalPresence } from './components/RegionalPresence';
import { InsightsSection } from './components/InsightsSection';
import { ContactForm } from './components/ContactForm';
import { Footer } from './components/Footer';
import { ServicesIndexPage } from './components/ServicesIndexPage';
import { ServiceDetailPage } from './components/ServiceDetailPage';
import { InsightModal } from './components/InsightModal';
import { EDITORIAL_EASE } from './components/MotionPrimitives';
import { PRACTICE_AREAS, InsightArticle } from './data/firmData';

function getInitialPath() {
  return window.location.pathname || '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(getInitialPath);
  const [selectedArticle, setSelectedArticle] = useState<InsightArticle | null>(null);
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);
  const [preselectedHub, setPreselectedHub] = useState<string | undefined>(undefined);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateToPath = useCallback((path: string) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleNavigateSection = useCallback((sectionId: string) => {
    const scrollToTarget = () => {
      if (sectionId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', `/#${sectionId}`);
      setCurrentPath('/');
      setTimeout(scrollToTarget, 120);
    } else {
      scrollToTarget();
    }
  }, []);

  const handleNavigateServicesIndex = useCallback(() => {
    navigateToPath('/services');
  }, [navigateToPath]);

  const handleNavigateServiceSlug = useCallback(
    (slug: string) => {
      navigateToPath(`/services/${slug}`);
    },
    [navigateToPath]
  );

  const handleInquireFromService = useCallback(
    (practiceTitle: string) => {
      setPreselectedService(practiceTitle);
      handleNavigateSection('contact');
    },
    [handleNavigateSection]
  );

  const handleInquireFromInsight = useCallback(
    (category: string) => {
      setSelectedArticle(null);
      const mappedService =
        category === 'Income Tax'
          ? 'Direct Tax & Assessment Support'
          : category === 'GST'
            ? 'GST & Indirect Taxes'
            : 'Regulatory & Secretarial Support';
      setPreselectedService(mappedService);
      handleNavigateSection('contact');
    },
    [handleNavigateSection]
  );

  const handleSelectHubForConsultation = useCallback(
    (city: string) => {
      setPreselectedHub(city);
      handleNavigateSection('contact');
    },
    [handleNavigateSection]
  );

  // Resolve active route under /services
  const matchedServiceSlug = currentPath.startsWith('/services/')
    ? currentPath.replace('/services/', '').replace(/\/+$/, '')
    : null;

  const matchedPractice = matchedServiceSlug
    ? PRACTICE_AREAS.find((area) => area.slug === matchedServiceSlug) ?? null
    : null;

  const isServicesIndex = currentPath === '/services' || currentPath === '/services/';

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-[#16263A]">
        <Navbar
          currentPath={currentPath}
          onNavigateServiceSlug={handleNavigateServiceSlug}
          onNavigateServicesIndex={handleNavigateServicesIndex}
          onNavigateSection={handleNavigateSection}
        />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            {matchedPractice ? (
              <ServiceDetailPage
                key={`service-${matchedPractice.slug}`}
                practice={matchedPractice}
                onNavigateHome={() => handleNavigateSection('home')}
                onNavigateServicesIndex={handleNavigateServicesIndex}
                onNavigateService={handleNavigateServiceSlug}
                onInquire={handleInquireFromService}
              />
            ) : isServicesIndex ? (
              <ServicesIndexPage
                key="services-index"
                onNavigateService={handleNavigateServiceSlug}
                onNavigateHome={() => handleNavigateSection('home')}
                onBookConsultation={() => handleNavigateSection('contact')}
              />
            ) : (
              <motion.div
                key="home-view"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
              >
                <Hero
                  onSelectServiceSlug={handleNavigateServiceSlug}
                  onNavigateServicesIndex={handleNavigateServicesIndex}
                  onNavigateSection={handleNavigateSection}
                />

                <ServicesGrid
                  onSelectServiceSlug={handleNavigateServiceSlug}
                  onNavigateServicesIndex={handleNavigateServicesIndex}
                />

                <LeadershipSection />

                <RegionalPresence onSelectHubForConsultation={handleSelectHubForConsultation} />

                <InsightsSection onSelectArticle={setSelectedArticle} />

                <ContactForm
                  preselectedService={preselectedService}
                  preselectedHub={preselectedHub}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <Footer
          onSelectServiceSlug={handleNavigateServiceSlug}
          onNavigateServicesIndex={handleNavigateServicesIndex}
          onNavigateSection={handleNavigateSection}
        />

        <InsightModal
          article={selectedArticle}
          onClose={() => setSelectedArticle(null)}
          onInquire={handleInquireFromInsight}
        />
      </div>
    </MotionConfig>
  );
}
