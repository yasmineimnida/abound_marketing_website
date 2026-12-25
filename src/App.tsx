import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import ScrollProgress from './components/ui/ScrollProgress';
import Hero from './components/Hero';
import BeforeAfter from './components/BeforeAfter';
import FeatureShowcase from './components/FeatureShowcase';
import InteractivePdfPreview from './components/InteractivePdfPreview';
import HowItWorks from './components/HowItWorks';
import RoleBenefits from './components/RoleBenefits';
import SecurityStrip from './components/SecurityStrip';
import FaqSection from './components/FaqSection';
import DemoSection from './components/DemoSection';
import Footer from './components/Footer';
import LegalPage from './components/LegalPage';
import TestimonialSlot from './components/TestimonialSlot';

type Route = 'home' | 'privacy' | 'terms';

const routeFromHash = (hash: string): Route => {
  if (hash === '#/privacy') return 'privacy';
  if (hash === '#/terms') return 'terms';
  return 'home';
};

export default function App() {
  const [route, setRoute] = useState<Route>(() => routeFromHash(window.location.hash));

  useEffect(() => {
    const onHash = () => {
      const next = routeFromHash(window.location.hash);
      setRoute((prev) => {
        if (prev !== next && next !== 'home') window.scrollTo({ top: 0 });
        return next;
      });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-brand-400 focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-midnight focus:shadow-lg"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <Navbar onHome={route === 'home'} />
      <main id="main">
        {route === 'home' ? (
          <>
            <Hero />
            <BeforeAfter />
            <FeatureShowcase />
            <InteractivePdfPreview />
            <HowItWorks />
            <RoleBenefits />
            <TestimonialSlot />
            <SecurityStrip />
            <FaqSection />
            <DemoSection />
          </>
        ) : (
          <LegalPage kind={route} />
        )}
      </main>
      <Footer />
    </>
  );
}
