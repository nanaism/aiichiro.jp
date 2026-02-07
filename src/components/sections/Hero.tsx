import { useEffect, useRef, useState } from 'react';
import { SECTION_IDS } from '../../constants';
import { motion } from 'motion/react';
import { HERO_CONTENT } from '../../data/content';

export const Hero = () => {
  const varaContainerRef = useRef<HTMLDivElement>(null);
  const [showMainContent, setShowMainContent] = useState(false);

  useEffect(() => {
    const startWritingDelay = 1000;

    const timer = setTimeout(() => {
        if (window.Vara && varaContainerRef.current) {
            varaContainerRef.current.innerHTML = '';
            try {
                new window.Vara(
                    "#vara-container",
                    "https://cdn.jsdelivr.net/npm/vara@1.4.0/fonts/Satisfy/SatisfySL.json",
                    [
                    {
                        text: "aiichiro.jp",
                        fontSize: 48,
                        strokeWidth: 1.5,
                        color: "#111",
                        id: "logo_text",
                        duration: 2000,
                        textAlign: "left",
                        x: 10,
                        y: 5,
                        fromCurrentPosition: { y: false },
                        autoAnimation: true
                    }
                    ]
                );
            } catch (e) {
                console.error("Vara initialization failed", e);
            }
        }
    }, startWritingDelay);

    const contentTimer = setTimeout(() => {
        setShowMainContent(true);
    }, startWritingDelay + 2200);

    return () => {
        clearTimeout(timer);
        clearTimeout(contentTimer);
        if (varaContainerRef.current) {
            varaContainerRef.current.innerHTML = '';
        }
    };
  }, []);

  return (
    <section id={SECTION_IDS.HERO} className="relative w-full h-screen flex flex-col pt-24 pb-12 overflow-hidden bg-transparent">

      {/* Editorial Grid Lines */}
      <div className="absolute top-0 left-6 md:left-12 bottom-0 w-[1px] bg-gray-200 z-0"></div>
      <div className="absolute top-0 right-6 md:right-12 bottom-0 w-[1px] bg-gray-200 z-0"></div>
      <div className="absolute top-32 left-0 right-0 h-[1px] bg-gray-200 z-0"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 h-full flex flex-col justify-between">

        {/* Header Area */}
        <div className="flex justify-between items-start pt-4 pl-4 md:pl-8 min-h-[40px]">
            <motion.div
                initial={{ opacity: 0 }}
                animate={showMainContent ? { opacity: 1 } : {}}
                transition={{ duration: 0.8 }}
                className="text-xs font-bold tracking-[0.2em] uppercase bg-black text-white px-3 py-1"
            >
                {HERO_CONTENT.headerTicker.label}
            </motion.div>
            <motion.div
                initial={{ opacity: 0 }}
                animate={showMainContent ? { opacity: 1 } : {}}
                transition={{ duration: 0.8 }}
                className="text-xs font-mono text-gray-500 text-right hidden md:block"
            >
                {HERO_CONTENT.headerTicker.volume}<br/>
                {HERO_CONTENT.headerTicker.issue}
            </motion.div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-12 gap-6 pl-4 md:pl-8">
            <div className="col-span-12 lg:col-span-10">
                {/* Handwritten Logo */}
                <div className="h-20 w-full max-w-sm mb-6" id="vara-container" ref={varaContainerRef}></div>

                {/* Main Headline */}
                <motion.h1
                    className="text-5xl md:text-7xl lg:text-8xl font-black font-serif leading-[0.9] tracking-tighter text-primary mb-12 whitespace-pre-line"
                    initial={{ y: 50, opacity: 0 }}
                    animate={showMainContent ? { y: 0, opacity: 1 } : {}}
                    transition={{ duration: 1, ease: "easeOut" }}
                >
                    {HERO_CONTENT.mainHeading}
                </motion.h1>

                {/* Glass Card */}
                <motion.div
                   className="relative overflow-hidden p-8 md:p-10 mt-4 w-full border border-white/30 bg-white/[0.02] max-w-xl"
                   style={{
                       backdropFilter: 'blur(3px)',
                       WebkitBackdropFilter: 'blur(3px)',
                       boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.05)',
                   }}
                   initial={{ opacity: 0, y: 20 }}
                   animate={showMainContent ? { opacity: 1, y: 0 } : {}}
                   transition={{ delay: 0.3, duration: 1.0, ease: "easeOut" }}
                >
                    <div className="absolute top-0 left-0 bottom-0 w-[4px] bg-accent"></div>
                    <div className="absolute top-0 left-0 right-0 h-[40%] bg-gradient-to-b from-white/20 to-transparent pointer-events-none" />
                    <div className="absolute top-0 right-10 w-[1px] h-full bg-white/20 transform rotate-12 opacity-50 pointer-events-none"></div>

                    <div className="relative z-10 w-full flex flex-col gap-10">
                        <div className="flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-8 justify-start md:justify-center">
                            <div className="flex-1 text-left">
                                <p className="text-4xl md:text-4xl font-serif font-black text-primary mb-2 drop-shadow-sm tracking-tight leading-tight whitespace-nowrap">
                                  {HERO_CONTENT.profile.name}
                                </p>
                                <span className="text-base md:text-lg font-mono text-gray-500 tracking-widest block uppercase mt-2">
                                  {HERO_CONTENT.profile.nameEn}
                                </span>
                            </div>

                            <div className="hidden md:block w-[1px] bg-black/20 self-stretch min-h-[5rem]"></div>

                            <div className="flex-1 text-left">
                                <p className="text-sm md:text-base font-medium leading-loose text-gray-800 whitespace-pre-line">
                                    {HERO_CONTENT.profile.description}
                                </p>
                            </div>
                        </div>

                        <div className="w-full">
                            <a
                                href={HERO_CONTENT.profile.twitterUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group relative flex items-center justify-center w-full px-8 py-3 border border-primary bg-surface text-primary overflow-hidden"
                            >
                                <div className="absolute top-0 bottom-0 -left-[20%] w-[140%] bg-primary transform -translate-x-full skew-x-[20deg] group-hover:translate-x-0 transition-transform duration-700 ease-out z-0"></div>
                                <div className="relative z-10 flex items-center gap-3 transition-colors duration-300 group-hover:text-white">
                                    <span className="text-base md:text-lg font-bold uppercase tracking-widest">Lets Connect on</span>
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                                    </svg>
                                    <span className="text-2xl ml-1 group-hover:translate-x-1 transition-transform">→</span>
                                </div>
                            </a>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>

        {/* Footer Ticker */}
        <div className="w-full border-t border-gray-200 pt-4 flex justify-between items-end pl-4 md:pl-8 min-h-[60px]">
            <motion.div
                className="flex gap-8 text-[10px] font-bold tracking-widest uppercase text-gray-400"
                initial={{ opacity: 0 }}
                animate={showMainContent ? { opacity: 1 } : {}}
                transition={{ delay: 0.5, duration: 0.8 }}
            >
                {HERO_CONTENT.footerTicker.map((text, i) => (
                    <span key={i}>{text}</span>
                ))}
            </motion.div>

            <motion.a
                href={`#${SECTION_IDS.ABOUT}`}
                className="flex flex-col items-center gap-2 cursor-pointer group"
                initial={{ opacity: 0 }}
                animate={showMainContent ? { opacity: 1 } : {}}
                transition={{ delay: 1.0, duration: 0.8 }}
            >
                <motion.span
                    className="text-[10px] font-bold tracking-[0.3em] uppercase text-primary group-hover:text-primary transition-colors duration-300"
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                >
                    Scroll
                </motion.span>
                <div className="relative h-12 w-[1px]">
                    <div className="absolute inset-0 bg-primary" />
                    <motion.div
                        className="absolute top-0 left-0 w-full bg-primary origin-top"
                        animate={{ scaleY: [0, 1], opacity: [1, 0] }}
                        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                        style={{ height: '100%' }}
                    />
                </div>
                <motion.div
                    animate={{ y: [0, 4, 0] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                >
                    <svg width="12" height="8" viewBox="0 0 12 8" fill="none" className="text-primary group-hover:text-primary transition-colors duration-300">
                        <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </motion.div>
            </motion.a>
        </div>
      </div>
    </section>
  );
};
