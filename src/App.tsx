import { useState, useCallback, useEffect } from 'react';
import { MotionConfig, AnimatePresence, motion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesGrid } from './components/ServicesGrid';
import { RegionalPresence } from './components/RegionalPresence';
import { InsightsSection } from './components/InsightsSection';
import { ContactForm } from './components/ContactForm';
import { Footer } from './components/Footer';
import { ServicesIndexPage } from './components/ServicesIndexPage';
import { ServiceDetailPage } from './components/ServiceDetailPage';
import { InsightsPage, InsightDetailPage } from './components/InsightsPage';
import { PublicationsPage } from './components/PublicationsPage';
import { PublicationDetailPage } from './components/PublicationDetailPage';
import { UtilitiesPage, UtilityToolId } from './components/UtilitiesPage';
import { ChatWidget } from './components/ChatWidget';
import {
  AboutOverviewPage,
  FirmsValuesPage,
  FirmExperiencePage,
  LeadershipPage,
  AboutSubRoute,
} from './components/AboutPages';
import { EDITORIAL_EASE } from './components/MotionPrimitives';
import { INSIGHTS_ARTICLES, PRACTICE_AREAS, PUBLICATIONS } from './data/firmData';

const VALID_UTILITY_TOOLS: UtilityToolId[] = [
  'tax-calculator',
  'emi-calculator',
  'gst-calculator',
  'due-dates',
  'important-links',
];

function getInitialPath() {
  return window.location.pathname || '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(getInitialPath);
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
      window.history.pushState({}, '', sectionId === 'home' ? '/' : `/#${sectionId}`);
      setCurrentPath('/');
      setTimeout(scrollToTarget, 120);
    } else {
      scrollToTarget();
    }
  }, []);

  const handleNavigateAbout = useCallback(
    (path: AboutSubRoute) => {
      navigateToPath(path);
    },
    [navigateToPath]
  );

  const handleNavigateServicesIndex = useCallback(() => {
    navigateToPath('/services');
  }, [navigateToPath]);

  const handleNavigateServiceSlug = useCallback(
    (slug: string) => {
      navigateToPath(`/services/${slug}`);
    },
    [navigateToPath]
  );

  const handleNavigateInsights = useCallback(() => {
    navigateToPath('/insights');
  }, [navigateToPath]);

  const handleNavigateInsightSlug = useCallback(
    (slug: string) => {
      navigateToPath(`/insights/${slug}`);
    },
    [navigateToPath]
  );

  const handleNavigatePublications = useCallback(() => {
    navigateToPath('/publications');
  }, [navigateToPath]);

  const handleNavigatePublicationSlug = useCallback(
    (slug: string) => {
      navigateToPath(`/publications/${slug}`);
    },
    [navigateToPath]
  );

  const handleNavigateUtilities = useCallback(
    (tool?: UtilityToolId) => {
      navigateToPath(tool ? `/utilities/${tool}` : '/utilities');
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

  const handleInquireFromKnowledge = useCallback(
    (category: string) => {
      const mappedService =
        category === 'Income Tax' || category === 'Tax Alerts' || category === 'Ready Reckoners'
          ? 'Direct Tax & Assessment Support'
          : category === 'GST' || category === 'GST & Indirect Tax'
            ? 'GST & Indirect Taxes'
            : category === 'Compliance' || category === 'Compliance Guides' || category === 'Corporate & MCA'
              ? 'Regulatory & Secretarial Support'
              : category === 'Audit & Assurance'
                ? 'Audit & Assurance'
                : 'Direct Tax & Assessment Support';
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

  const normalizedPath = currentPath.replace(/\/+$/, '') || '/';

  // Services route matching
  const matchedServiceSlug = normalizedPath.startsWith('/services/')
    ? normalizedPath.replace('/services/', '')
    : null;
  const matchedPractice = matchedServiceSlug
    ? PRACTICE_AREAS.find((area) => area.slug === matchedServiceSlug) ?? null
    : null;
  const isServicesIndex = normalizedPath === '/services';

  // Insights route matching
  const matchedInsightSlug = normalizedPath.startsWith('/insights/')
    ? normalizedPath.replace('/insights/', '')
    : null;
  const matchedInsight = matchedInsightSlug
    ? INSIGHTS_ARTICLES.find((article) => article.slug === matchedInsightSlug) ?? null
    : null;
  const isInsightsIndex = normalizedPath === '/insights';

  // Publications route matching
  const matchedPublicationSlug = normalizedPath.startsWith('/publications/')
    ? normalizedPath.replace('/publications/', '')
    : null;
  const matchedPublication = matchedPublicationSlug
    ? PUBLICATIONS.find((pub) => pub.slug === matchedPublicationSlug) ?? null
    : null;
  const isPublicationsIndex = normalizedPath === '/publications';

  // Utilities route matching
  const isUtilitiesRoute = normalizedPath === '/utilities' || normalizedPath.startsWith('/utilities/');
  const rawUtilityTool = normalizedPath.startsWith('/utilities/')
    ? normalizedPath.replace('/utilities/', '')
    : null;
  const activeUtilityTool: UtilityToolId =
    rawUtilityTool && VALID_UTILITY_TOOLS.includes(rawUtilityTool as UtilityToolId)
      ? (rawUtilityTool as UtilityToolId)
      : 'tax-calculator';

  const sharedAboutProps = {
    onNavigateHome: () => handleNavigateSection('home'),
    onNavigateAbout: handleNavigateAbout,
    onBookConsultation: () => handleNavigateSection('contact'),
    onNavigateServicesIndex: handleNavigateServicesIndex,
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-[#16263A]">
        <Navbar
          currentPath={normalizedPath}
          onNavigateAbout={handleNavigateAbout}
          onNavigateServiceSlug={handleNavigateServiceSlug}
          onNavigateServicesIndex={handleNavigateServicesIndex}
          onNavigateInsights={handleNavigateInsights}
          onNavigatePublications={handleNavigatePublications}
          onNavigateUtilities={handleNavigateUtilities}
          onNavigateSection={handleNavigateSection}
        />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            {normalizedPath === '/about/firms-values' ? (
              <FirmsValuesPage key="about-values" {...sharedAboutProps} />
            ) : normalizedPath === '/about/our-experience' ? (
              <FirmExperiencePage key="about-experience" {...sharedAboutProps} />
            ) : normalizedPath === '/about/leadership' ? (
              <LeadershipPage key="about-leadership" {...sharedAboutProps} />
            ) : normalizedPath === '/about' ? (
              <AboutOverviewPage key="about-overview" {...sharedAboutProps} />
            ) : matchedPractice ? (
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
            ) : matchedInsight ? (
              <InsightDetailPage
                key={`insight-${matchedInsight.slug}`}
                article={matchedInsight}
                onNavigateHome={() => handleNavigateSection('home')}
                onNavigateInsights={handleNavigateInsights}
                onSelectInsightSlug={handleNavigateInsightSlug}
                onInquire={handleInquireFromKnowledge}
              />
            ) : isInsightsIndex ? (
              <InsightsPage
                key="insights-index"
                onNavigateHome={() => handleNavigateSection('home')}
                onSelectInsightSlug={handleNavigateInsightSlug}
                onNavigatePublications={handleNavigatePublications}
                onBookConsultation={() => handleNavigateSection('contact')}
              />
            ) : matchedPublication ? (
              <PublicationDetailPage
                key={`publication-${matchedPublication.slug}`}
                publication={matchedPublication}
                onNavigateHome={() => handleNavigateSection('home')}
                onNavigatePublications={handleNavigatePublications}
                onSelectPublicationSlug={handleNavigatePublicationSlug}
                onInquire={handleInquireFromKnowledge}
              />
            ) : isPublicationsIndex ? (
              <PublicationsPage
                key="publications-index"
                onNavigateHome={() => handleNavigateSection('home')}
                onSelectPublicationSlug={handleNavigatePublicationSlug}
                onBookConsultation={() => handleNavigateSection('contact')}
              />
            ) : isUtilitiesRoute ? (
              <UtilitiesPage
                key="utilities-hub"
                activeTool={activeUtilityTool}
                onSelectTool={handleNavigateUtilities}
                onNavigateHome={() => handleNavigateSection('home')}
                onBookConsultation={(service) => {
                  if (service) setPreselectedService(service);
                  handleNavigateSection('contact');
                }}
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

                <RegionalPresence onSelectHubForConsultation={handleSelectHubForConsultation} />

                <InsightsSection
                  onSelectInsightSlug={handleNavigateInsightSlug}
                  onNavigateInsights={handleNavigateInsights}
                  onNavigatePublications={handleNavigatePublications}
                />

                <ContactForm
                  preselectedService={preselectedService}
                  preselectedHub={preselectedHub}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <Footer
          onNavigateAbout={handleNavigateAbout}
          onSelectServiceSlug={handleNavigateServiceSlug}
          onNavigateServicesIndex={handleNavigateServicesIndex}
          onNavigateInsights={handleNavigateInsights}
          onNavigatePublications={handleNavigatePublications}
          onNavigateUtilities={handleNavigateUtilities}
          onNavigateSection={handleNavigateSection}
        />

        <ChatWidget />
      </div>
    </MotionConfig>
  );
}
