import React from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface HeaderProps {
  menuOpen: boolean;
  lightSurface: boolean;
  onToggleMenu: () => void;
  onGoHome: () => void;
}

/**
 * Clean, adaptive header: flips seamlessly between white-on-obsidian/violet
 * and ink-on-cream as you scroll through color bands.
 */
export const Header: React.FC<HeaderProps> = ({
  menuOpen,
  lightSurface,
  onToggleMenu,
  onGoHome,
}) => {
  const isLight = lightSurface && !menuOpen;

  return (
    <header className="fixed top-0 left-0 right-0 z-[120] px-5 sm:px-10 pt-5 sm:pt-6 pointer-events-none">
      <div className="mx-auto max-w-[1400px] flex items-center justify-between">
        <button
          type="button"
          onClick={onGoHome}
          data-cursor="HOME"
          className={`pointer-events-auto flex items-center gap-2.5 transition-colors duration-300 ${
            isLight ? 'text-[#0E0B16]' : 'text-white'
          }`}
        >
          <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 shrink-0 rounded-full bg-[#6A00FE] ring-4 ring-[#FFC308]/50" />
          <span className="font-display text-xl sm:text-2xl md:text-3xl font-black uppercase tracking-wider whitespace-nowrap">
            {PROFILE.name}
          </span>
        </button>

        <div className="pointer-events-auto flex items-center gap-3">
          <a
            href={`mailto:${PROFILE.email}`}
            className={`hidden md:inline-flex items-center rounded-full px-4 py-2 font-sans text-xs font-medium transition-all duration-300 border ${
              isLight
                ? 'border-[#0E0B16]/15 text-[#0E0B16]/80 hover:border-[#5B21FF] hover:text-[#5B21FF]'
                : 'border-white/15 text-white/80 hover:border-white/40 hover:text-white'
            }`}
          >
            Available for collabs
          </a>

          <motion.button
            type="button"
            onClick={onToggleMenu}
            data-cursor={menuOpen ? 'CLOSE' : 'MENU'}
            whileTap={{ scale: 0.94 }}
            className={`inline-flex items-center gap-1.5 sm:gap-2 rounded-full px-4 sm:px-5 py-2 sm:py-2.5 font-display text-sm sm:text-base font-black uppercase tracking-wider transition-all duration-300 ${
              menuOpen
                ? 'bg-[#FFC308] text-[#22005B]'
                : isLight
                  ? 'bg-[#6A00FE] text-[#FDFAE9] hover:bg-[#22005B]'
                  : 'bg-[#FDFAE9] text-[#6A00FE] hover:bg-[#FFC308] hover:text-[#22005B]'
            }`}
          >
            {menuOpen ? (
              <>
                <X className="h-3.5 w-3.5" />
                <span>Close</span>
              </>
            ) : (
              <span>Menu</span>
            )}
          </motion.button>
        </div>
      </div>
    </header>
  );
};
