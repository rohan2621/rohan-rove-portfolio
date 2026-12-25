import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PreloaderProps {
  onComplete: () => void;
}

/**
 * Playful Rove-style cartoon flying plane loading screen —
 * Fixed glitch-free exit using Framer Motion's `onExitComplete`, full timeout/rAF
 * cleanup, and GPU-accelerated `translate3d` plane flight (zero snap or flicker!).
 */
export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);
  const rafRef = useRef<number>(0);
  const timerRef = useRef<number | null>(null);
  const skippedRef = useRef(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 1750;

    const tick = (now: number) => {
      if (skippedRef.current) return;
      const elapsed = now - start;
      const raw = Math.min(1, elapsed / duration);
      // Smooth ease-in-out curve
      const eased = raw < 0.5 ? 2 * raw * raw : 1 - Math.pow(-2 * raw + 2, 2) / 2;
      setProgress(eased * 100);

      if (elapsed < duration) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setProgress(100);
        // Brief pause at 100% before lifting curtain smoothly
        timerRef.current = window.setTimeout(() => {
          setVisible(false);
        }, 180);
      }
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafRef.current);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleSkip = () => {
    skippedRef.current = true;
    cancelAnimationFrame(rafRef.current);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setVisible(false);
  };

  // GPU-friendly smooth flight arc synced directly to progress (no lagging CSS transition!)
  const planeX = -8 + progress * 1.18;
  const planeY = Math.sin((progress / 100) * Math.PI * 2) * 20 - progress * 0.14;
  const planeTilt = Math.cos((progress / 100) * Math.PI * 2) * 7 - 4;
  const displayPct = Math.round(progress);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          key="preloader-curtain"
          initial={{ y: '0%' }}
          exit={{ y: '-102%' }}
          transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
          style={{ willChange: 'transform' }}
          className="fixed inset-0 z-[150] flex flex-col items-center justify-center bg-gradient-to-b from-[#22005B] via-[#6A00FE] to-[#4400A3] text-[#FDFAE9] overflow-hidden select-none"
        >
          <div className="pointer-events-none absolute inset-0 dot-grid-violet opacity-45" />

          {/* Glowing Sun */}
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-[14%] right-[14%] h-24 w-24 sm:h-32 sm:w-32 rounded-full bg-[#FFC308] border-[4px] border-[#22005B] shadow-[0_0_80px_rgba(255,195,8,0.45)]"
          />

          {/* Fluffy Drifting Cartoon Clouds */}
          <motion.div
            animate={{ x: [0, -45, 0] }}
            transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-[22%] left-[8%] z-10 opacity-95"
          >
            <svg viewBox="0 0 180 80" className="w-28 sm:w-44">
              <path
                d="M36,68 H144 A24,24 0 0 0 140,22 A30,30 0 0 0 88,16 A26,26 0 0 0 42,30 A20,20 0 0 0 36,68 Z"
                fill="#FDFAE9"
                stroke="#22005B"
                strokeWidth="5"
                strokeLinejoin="round"
              />
            </svg>
          </motion.div>

          <motion.div
            animate={{ x: [0, 42, 0] }}
            transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-[38%] right-[6%] z-10 opacity-90"
          >
            <svg viewBox="0 0 180 80" className="w-24 sm:w-36">
              <path
                d="M36,68 H144 A24,24 0 0 0 140,22 A30,30 0 0 0 88,16 A26,26 0 0 0 42,30 A20,20 0 0 0 36,68 Z"
                fill="#FFABFC"
                stroke="#22005B"
                strokeWidth="5"
                strokeLinejoin="round"
              />
            </svg>
          </motion.div>

          {/* Dashed Flight Path + GPU-smooth Cartoon Propeller Plane */}
          <div className="relative w-full h-44 sm:h-52 flex items-center">
            <svg
              viewBox="0 0 1000 160"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full pointer-events-none z-0"
            >
              <path
                d="M-20,96 Q250,36 500,88 T1020,66"
                fill="none"
                stroke="#FFC308"
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray="12 16"
                strokeOpacity="0.65"
              />
            </svg>

            <div
              className="absolute left-0 top-1/2 pointer-events-none z-20"
              style={{
                willChange: 'transform',
                transform: `translate3d(${planeX}vw, calc(-50% + ${planeY}px), 0) rotate(${planeTilt}deg)`,
              }}
            >
              {/* Smoke puffs */}
              <div className="absolute -left-16 top-1/2 -translate-y-1/2 flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#FDFAE9]/60" />
                <span className="h-4 w-4 rounded-full bg-[#FDFAE9]/80" />
                <span className="h-5 w-5 rounded-full bg-[#FFC308]/90" />
              </div>

              <svg
                viewBox="0 0 180 110"
                className="w-28 sm:w-40 drop-shadow-[6px_8px_0_rgba(34,0,91,0.55)]"
              >
                <path
                  d="M16,52 L4,22 L34,26 L44,50 Z"
                  fill="#FFABFC"
                  stroke="#22005B"
                  strokeWidth="5"
                  strokeLinejoin="round"
                />
                <path
                  d="M66,68 L48,96 L96,94 L106,68 Z"
                  fill="#53E6D3"
                  stroke="#22005B"
                  strokeWidth="5"
                  strokeLinejoin="round"
                />
                <path
                  d="M18,56 C18,38 56,30 116,32 C142,33 158,44 158,56 C158,68 142,76 112,76 C58,76 18,70 18,56 Z"
                  fill="#FFC308"
                  stroke="#22005B"
                  strokeWidth="5"
                />
                <path d="M26,58 Q90,62 150,55" fill="none" stroke="#6A00FE" strokeWidth="6" />
                <path
                  d="M90,34 C104,16 126,18 134,36 Z"
                  fill="#53E6D3"
                  stroke="#22005B"
                  strokeWidth="5"
                  strokeLinejoin="round"
                />
                <path
                  d="M104,28 Q112,24 120,30"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <circle cx="62" cy="48" r="5" fill="#FDFAE9" stroke="#22005B" strokeWidth="3" />
                <circle cx="78" cy="48" r="5" fill="#FDFAE9" stroke="#22005B" strokeWidth="3" />
                <ellipse cx="160" cy="56" rx="7" ry="12" fill="#FFABFC" stroke="#22005B" strokeWidth="4" />
                <motion.g
                  animate={{ scaleY: [1, 0.2, 1, 0.2, 1] }}
                  transition={{ duration: 0.22, repeat: Infinity, ease: 'linear' }}
                  style={{ transformOrigin: '169px 56px' }}
                >
                  <rect
                    x="166"
                    y="18"
                    width="7"
                    height="76"
                    rx="4"
                    fill="#FDFAE9"
                    stroke="#22005B"
                    strokeWidth="3.5"
                  />
                </motion.g>
              </svg>
            </div>
          </div>

          {/* Center Title + Smooth Progress Bar */}
          <div className="relative z-10 text-center px-6 -mt-2">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#22005B] px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFC308] border-2 border-[#FFC308]/40 mb-4">
              <span>Cleared for Takeoff · KTM</span>
            </div>
            <h1 className="font-display text-5xl sm:text-7xl font-black uppercase tracking-tight leading-none">
              Rohan <span className="text-[#FFC308]">Timalsina</span>
            </h1>

            <div className="mt-6 mx-auto w-64 sm:w-80">
              <div className="h-4 w-full rounded-full bg-[#22005B] p-[3px] overflow-hidden border-2 border-[#22005B]">
                <div
                  className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#53E6D3] via-[#FFC308] to-[#FFABFC]"
                  style={{
                    transform: `scaleX(${progress / 100})`,
                    willChange: 'transform',
                  }}
                />
              </div>
              <div className="mt-2.5 flex justify-between font-mono text-xs font-bold uppercase tracking-widest text-[#FDFAE9]/90">
                <span>Loading Portfolio</span>
                <span className="text-[#FFC308]">{displayPct}%</span>
              </div>
            </div>
          </div>

          {/* Stylized Himalayan Mountain Horizon */}
          <svg
            viewBox="0 0 1440 140"
            preserveAspectRatio="none"
            className="pointer-events-none absolute bottom-0 left-0 right-0 w-full h-24 sm:h-32"
          >
            <polygon points="-20,140 160,42 360,140" fill="#2B0B73" />
            <polygon points="160,42 198,78 170,68 148,80 124,68" fill="#FDFAE9" />
            <polygon points="240,140 480,22 720,140" fill="#22005B" />
            <polygon points="480,22 528,70 492,58 468,72 436,58" fill="#FDFAE9" />
            <polygon points="620,140 900,36 1180,140" fill="#2B0B73" />
            <polygon points="900,36 942,74 912,64 886,76 858,64" fill="#FDFAE9" />
            <polygon points="1020,140 1280,28 1500,140" fill="#22005B" />
            <polygon points="1280,28 1324,70 1292,58 1264,72 1236,58" fill="#FDFAE9" />
          </svg>

          <button
            type="button"
            onClick={handleSkip}
            className="absolute bottom-5 right-6 z-20 rounded-full bg-[#22005B]/70 hover:bg-[#FFC308] hover:text-[#22005B] px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-white/85 transition-colors"
          >
            Skip →
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
