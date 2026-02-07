import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import '../../styles/preloader.css';

interface Props {
  onLoadingComplete: () => void;
  scenesReady?: boolean;
}

export const Preloader = ({ onLoadingComplete, scenesReady = false }: Props) => {
  const [progress, setProgress] = useState(0);
  const [isPageLoaded, setIsPageLoaded] = useState(false);
  const [forceReady, setForceReady] = useState(false);

  const allReady = (isPageLoaded && scenesReady) || forceReady;

  // ページの読み込み状態を監視する
  useEffect(() => {
    const handleLoad = async () => {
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

    // 安全策: 3Dシーンが応答しなくても8秒後に強制的に完了させる
    const safetyTimer = setTimeout(() => {
      setForceReady(true);
    }, 8000);

    return () => {
      window.removeEventListener('load', handleLoad);
      clearTimeout(safetyTimer);
    };
  }, []);

  // プログレスバーのアニメーションループ
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        // すでに完了していれば何もしない
        if (prev >= 100) return 100;

        // まだ準備が整っていなければ85%付近で待機する
        if (!allReady && prev >= 85) {
            return prev < 85.5 ? prev + 0.1 : prev;
        }

        // すべて準備完了なら100%まで一気に加速する
        if (allReady) {
            const increment = Math.max(2, (100 - prev) / 4);
            return prev + increment >= 99.5 ? 100 : prev + increment;
        }

        // 通常の読み込み進行
        return prev + 1.5;
      });
    }, 20);

    return () => clearInterval(interval);
  }, [allReady]);

  // 完了判定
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
        <div className="scene-3d mb-12">
            <div className="cube-container">
                {/* 外枠キューブ */}
                <div className="cube-face face-front glow"></div>
                <div className="cube-face face-back"></div>
                <div className="cube-face face-right glow"></div>
                <div className="cube-face face-left"></div>
                <div className="cube-face face-top glow"></div>
                <div className="cube-face face-bottom"></div>

                {/* 内部コア */}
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

        {/* テキスト表示エリア */}
        <div className="text-center z-10">
            <div className="flex items-end justify-center gap-2 mb-2">
                <span className="text-6xl font-bold font-sans tracking-tighter leading-none">
                    {Math.floor(progress)}
                </span>
                <span className="text-sm font-bold text-accent mb-2">%</span>
            </div>

            <div className="h-[2px] w-32 bg-gray-800 mx-auto overflow-hidden relative">
                 <motion.div
                    className="absolute top-0 left-0 h-full bg-accent"
                    style={{ width: `${progress}%` }}
                 />
            </div>

            <p className="mt-4 text-[10px] tracking-[0.3em] uppercase text-gray-500 font-medium">
                {allReady ? 'Ready' : isPageLoaded ? 'Rendering 3D Scene' : 'Initializing Environment'}
            </p>
        </div>

        {/* 背景グリッド */}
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
