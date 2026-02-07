import { useState, useEffect, Suspense } from 'react';
import { AnimatePresence } from 'motion/react';
import { Navigation } from './components/layout/Navigation';
import { Hero } from './components/sections/Hero';
import { BackgroundScene } from './components/scenes/BackgroundScene';
import { TwoColumnSection } from './components/layout/TwoColumnSection';
import { About } from './components/sections/About';
import { TechStack } from './components/sections/TechStack';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/layout/Footer';
import { Preloader } from './components/ui/Preloader';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import { SECTION_IDS } from './constants';
import { POLICY_CONTENT, PROFILE_CONTENT } from './data/content';

// Scenes
import { BuildingBlocksScene } from './components/scenes/BuildingBlocksScene';
import { ProfileScene } from './components/scenes/ProfileScene';

const App = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [scenesReady, setScenesReady] = useState(false);

  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = 'hidden';
      window.scrollTo(0, 0);
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isLoading]);

  return (
    <div className="antialiased text-primary bg-surface w-full min-h-screen selection:bg-accent selection:text-black relative">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-[9999] focus:bg-accent focus:text-primary focus:px-4 focus:py-2 focus:text-sm focus:font-bold">
        Skip to main content
      </a>

      <AnimatePresence mode="wait">
        {isLoading && (
          <Preloader scenesReady={scenesReady} onLoadingComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {/* Background 3D scene - always rendered so it loads behind the preloader */}
      <ErrorBoundary onError={() => setScenesReady(true)}>
        <Suspense fallback={null}>
          <BackgroundScene onReady={() => setScenesReady(true)} />
        </Suspense>
      </ErrorBoundary>

      {!isLoading && (
        <>
          <Navigation />

          <main id="main-content" className="relative z-10">
            <Hero />

            <About />

            <TwoColumnSection
              id="pain-visual"
              title={POLICY_CONTENT.title}
              description={POLICY_CONTENT.description}
              tag={POLICY_CONTENT.tag}
              visualComponent={<ErrorBoundary><BuildingBlocksScene /></ErrorBoundary>}
            />

            <TechStack />

            <TwoColumnSection
              id={SECTION_IDS.PROFILE}
              title={PROFILE_CONTENT.title}
              description={PROFILE_CONTENT.description}
              tag={PROFILE_CONTENT.tag}
              visualComponent={<ErrorBoundary><ProfileScene /></ErrorBoundary>}
              reverse={true}
            />

            <Contact id={SECTION_IDS.CONTACT} />
          </main>

          <Footer />
        </>
      )}
    </div>
  );
};

export default App;
