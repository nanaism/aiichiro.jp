import React, { useState, useEffect, Suspense } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { ThreeScene } from './components/ThreeScene';
import { SectionTypeB } from './components/SectionTypeB';
import { About } from './components/About';
import { TechStack } from './components/TechStack';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Preloader } from './components/Preloader';
import { SECTION_IDS } from './constants';
import { POLICY_CONTENT, PROFILE_CONTENT } from './data/content';

// Visuals
import { ConstructionScene } from './components/visuals/OrigamiScene';
import { ProfileScene } from './components/visuals/ProfileScene';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = 'hidden';
      window.scrollTo(0, 0);
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isLoading]);

  return (
    <div className="antialiased text-[#111111] bg-[#F5F5F5] w-full min-h-screen selection:bg-[#FFCC00] selection:text-black relative">
      
      <AnimatePresence mode="wait">
        {isLoading && (
          <Preloader onLoadingComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {!isLoading && (
        <>
          <Navigation />
          
          <Suspense fallback={null}>
            <ThreeScene />
          </Suspense>
          
          <main className="relative z-10">
            <Hero />
            
            <About />

            <SectionTypeB
              id="pain-visual"
              title={POLICY_CONTENT.title}
              description={POLICY_CONTENT.description}
              tag={POLICY_CONTENT.tag}
              visualComponent={<ConstructionScene />}
            />

            <TechStack />
            
            <SectionTypeB
              id={SECTION_IDS.PROFILE}
              title={PROFILE_CONTENT.title}
              description={PROFILE_CONTENT.description}
              tag={PROFILE_CONTENT.tag}
              visualComponent={<ProfileScene />}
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