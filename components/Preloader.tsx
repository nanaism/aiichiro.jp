import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface Props {
  onLoadingComplete: () => void;
}

export const Preloader: React.FC<Props> = ({ onLoadingComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isPageLoaded, setIsPageLoaded] = useState(false);

  // Monitor page load status with safety fallback
  useEffect(() => {
    const handleLoad = async () => {
      // Safe check for font loading API
      if (document.fonts && document.fonts.ready) {
        try {
          await document.fonts.ready;
        } catch (e) {
          console.warn("Font loading check failed", e);
        }
      }
      setIsPageLoaded(true);
    };

    if (document.readyState === 'complete') {
      handleLoad();
    } else {
      window.addEventListener('load', handleLoad);
    }

    // Safety fallback: Force load state after 3 seconds even if assets hang
    const safetyTimer = setTimeout(() => {
      setIsPageLoaded(true);
    }, 3000);

    return () => {
      window.removeEventListener('load', handleLoad);
      clearTimeout(safetyTimer);
    };
  }, []);

  // Progress animation loop
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        // If already finished, do nothing
        if (prev >= 100) return 100;

        // If page is not loaded yet, stall at 85
        if (!isPageLoaded && prev >= 85) {
            return prev < 85.5 ? prev + 0.1 : prev;
        }
        
        // If loaded, accelerate to 100
        if (isPageLoaded) {
            const increment = Math.max(2, (100 - prev) / 4);
            return prev + increment >= 99.5 ? 100 : prev + increment;
        }

        // Normal loading
        return prev + 1.5;
      });
    }, 20);

    return () => clearInterval(interval);
  }, [isPageLoaded]);

  // Check for completion
  useEffect(() => {
    if (progress >= 100) {
      const timer = setTimeout(() => {
        onLoadingComplete();
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [progress, onLoadingComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[9999] bg-[#050505] text-white flex flex-col justify-center items-center overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{ 
          opacity: 0,
          transition: { duration: 0.8, ease: "easeInOut" } 
      }}
    >
        {/* CSS 3D Styles */}
        <style>{`
            .scene-3d {
                perspective: 1000px;
                width: 120px;
                height: 120px;
                display: flex;
                justify-content: center;
                align-items: center;
            }
            .cube-container {
                width: 60px;
                height: 60px;
                position: relative;
                transform-style: preserve-3d;
                animation: spin-cube 3s infinite linear;
            }
            .cube-face {
                position: absolute;
                width: 60px;
                height: 60px;
                border: 1px solid #444;
                background: rgba(20, 20, 20, 0.4);
                box-shadow: 0 0 15px rgba(0,0,0,0.5) inset;
            }
            /* Glowing edges for active state */
            .cube-face.glow {
                border-color: #FFCC00;
                box-shadow: 0 0 8px rgba(255, 204, 0, 0.3);
            }

            .face-front  { transform: rotateY(0deg) translateZ(30px); }
            .face-back   { transform: rotateY(180deg) translateZ(30px); }
            .face-right  { transform: rotateY(90deg) translateZ(30px); }
            .face-left   { transform: rotateY(-90deg) translateZ(30px); }
            .face-top    { transform: rotateX(90deg) translateZ(30px); }
            .face-bottom { transform: rotateX(-90deg) translateZ(30px); }

            /* Inner Core */
            .core-container {
                position: absolute;
                width: 20px;
                height: 20px;
                top: 20px;
                left: 20px;
                transform-style: preserve-3d;
                animation: spin-core 2s infinite linear reverse;
            }
            .core-face {
                position: absolute;
                width: 20px;
                height: 20px;
                background: #FFCC00;
                opacity: 0.8;
            }
            .cf-front  { transform: rotateY(0deg) translateZ(10px); }
            .cf-back   { transform: rotateY(180deg) translateZ(10px); }
            .cf-right  { transform: rotateY(90deg) translateZ(10px); }
            .cf-left   { transform: rotateY(-90deg) translateZ(10px); }
            .cf-top    { transform: rotateX(90deg) translateZ(10px); }
            .cf-bottom { transform: rotateX(-90deg) translateZ(10px); }

            @keyframes spin-cube {
                0% { transform: rotateX(0deg) rotateY(0deg) rotateZ(0deg); }
                100% { transform: rotateX(360deg) rotateY(360deg) rotateZ(360deg); }
            }
            @keyframes spin-core {
                0% { transform: rotateX(0deg) rotateY(0deg); }
                100% { transform: rotateX(-360deg) rotateY(-360deg); }
            }
        `}</style>

        <div className="scene-3d mb-12">
            <div className="cube-container">
                {/* Outer Cube */}
                <div className="cube-face face-front glow"></div>
                <div className="cube-face face-back"></div>
                <div className="cube-face face-right glow"></div>
                <div className="cube-face face-left"></div>
                <div className="cube-face face-top glow"></div>
                <div className="cube-face face-bottom"></div>

                {/* Inner Core */}
                <div className="core-container">
                    <div className="core-face cf-front"></div>
                    <div className="core-face cf-back"></div>
                    <div className="core-face cf-right"></div>
                    <div className="core-face cf-left"></div>
                    <div className="core-face cf-top"></div>
                    <div className="core-face cf-bottom"></div>
                </div>
            </div>
        </div>

        {/* Text Stats */}
        <div className="text-center z-10">
            <div className="flex items-end justify-center gap-2 mb-2">
                <span className="text-6xl font-bold font-sans tracking-tighter leading-none">
                    {Math.floor(progress)}
                </span>
                <span className="text-sm font-bold text-[#FFCC00] mb-2">%</span>
            </div>
            
            <div className="h-[2px] w-32 bg-gray-800 mx-auto overflow-hidden relative">
                 <motion.div 
                    className="absolute top-0 left-0 h-full bg-[#FFCC00]"
                    style={{ width: `${progress}%` }}
                 />
            </div>

            <p className="mt-4 text-[10px] tracking-[0.3em] uppercase text-gray-500 font-medium">
                Initializing Environment
            </p>
        </div>
        
        {/* Background Grid */}
        <div 
            className="absolute inset-0 pointer-events-none opacity-10"
            style={{ 
               backgroundImage: 'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)', 
               backgroundSize: '40px 40px' 
            }}
        />
    </motion.div>
  );
};