import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface FlashlightMenuProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (sectionId: string) => void;
}

const LINKS = [
  { id: 'hero', label: 'Home', meta: 'Overview & Featured', accent: '#8B5CF6', y: 20 },
  { id: 'capabilities', label: 'Capabilities', meta: 'AI · Full-Stack · Cybersecurity', accent: '#F5B700', y: 36 },
  { id: 'work', label: 'Selected Work', meta: '8 Shipped Projects', accent: '#2DD4BF', y: 52 },
  { id: 'about', label: 'Experience', meta: 'Story, Wins & Stack', accent: '#A78BFA', y: 68 },
  { id: 'contact', label: 'Contact', meta: 'Let’s Build Together', accent: '#F5B700', y: 84 },
];

/**
 * Refined Rove-inspired Ambient Spotlight Menu:
 * Soft luminous violet spotlight sweeps cleanly behind whichever editorial link
 * you hover — zero cartoon flashlights, 100% sleek motion polish!
 */
export const FlashlightMenu: React.FC<FlashlightMenuProps> = ({
  open,
  onClose,
  onNavigate,
}) => {
  const [activeIdx, setActiveIdx] = useState(1);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const active = LINKS[activeIdx] ?? LINKS[0];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Navigation Menu"
          initial={{ opacity: 0, clipPath: 'circle(0% at 94% 6%)' }}
          animate={{ opacity: 1, clipPath: 'circle(155% at 94% 6%)' }}
          exit={{ opacity: 0, clipPath: 'circle(0% at 94% 6%)' }}
          transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          data-lenis-prevent
          className="fixed inset-0 z-[110] h-[100dvh] w-screen bg-[#16003A] text-[#FDFAE9] overflow-hidden"
        >
          {/* Moving luminous ambient spotlight */}
          <motion.div
            aria-hidden="true"
            animate={{
              top: `${active.y}%`,
              backgroundColor: active.accent,
            }}
            transition={{ type: 'spring', stiffness: 120, damping: 24 }}
            className="pointer-events-none absolute right-[-8%] h-[520px] w-[520px] -translate-y-1/2 rounded-full opacity-25 blur-[120px]"
          />

          <div className="relative z-10 mx-auto max-w-[1400px] h-full overflow-y-auto overscroll-contain px-6 sm:px-12 pt-28 pb-10 flex flex-col justify-between">
            <nav className="my-auto">
              <ul className="divide-y divide-white/10">
                {LINKS.map((item, idx) => {
                  const isActive = activeIdx === idx;
                  return (
                    <motion.li
                      key={item.id}
                      initial={{ y: 24, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.08 + idx * 0.05, duration: 0.4 }}
                    >
                      <button
                        type="button"
                        onMouseEnter={() => setActiveIdx(idx)}
                        onFocus={() => setActiveIdx(idx)}
                        onClick={() => {
                          onClose();
                          onNavigate(item.id);
                        }}
                        data-cursor="OPEN"
                        className="group w-full flex items-center justify-between py-4 sm:py-5 text-left"
                      >
                        <div className="flex items-baseline gap-5">
                          <span className="font-mono text-xs text-white/40">0{idx + 1}</span>
                          <span
                            className={`font-display text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight transition-all duration-300 ${
                              isActive
                                ? 'text-white translate-x-3'
                                : 'text-white/45 group-hover:text-white'
                            }`}
                          >
                            {item.label}
                          </span>
                        </div>
                        <span
                          className={`hidden sm:inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest transition-opacity duration-300 ${
                            isActive ? 'opacity-100 text-[#A78BFA]' : 'opacity-0'
                          }`}
                        >
                          {item.meta}
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </button>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 font-mono text-xs uppercase tracking-wider text-white/60">
              <div className="flex flex-wrap gap-6">
                <a href={PROFILE.github} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                  GitHub ↗
                </a>
                <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                  LinkedIn ↗
                </a>
                <a href={PROFILE.dorahacks} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                  DoraHacks ↗
                </a>
              </div>
              <a href={`mailto:${PROFILE.email}`} className="hover:text-[#F5B700] transition-colors">
                {PROFILE.email}
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
