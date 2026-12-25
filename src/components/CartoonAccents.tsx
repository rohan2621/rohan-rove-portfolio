import React from 'react';
import { motion } from 'framer-motion';

/**
 * Cute Rove Beyond-style speckled cartoon hemisphere buddy with blinking googly eyes!
 */
export const CartoonBuddy: React.FC<{
  color?: string;
  accent?: string;
  size?: number;
  tilt?: number;
  className?: string;
}> = ({ color = '#6A00FE', accent = '#FFC308', size = 86, tilt = 0, className = '' }) => (
  <motion.svg
    viewBox="0 0 140 116"
    width={size}
    height={Math.round(size * 0.82)}
    className={`select-none ${className}`}
    initial={{ rotate: tilt }}
    animate={{ y: [0, -6, 0] }}
    transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
    whileHover={{ scale: 1.12, rotate: tilt + 8 }}
    aria-hidden="true"
  >
    {/* Chunky body */}
    <path d="M12,96 A58,58 0 0 1 128,96 Z" fill={color} stroke="#22005B" strokeWidth="6" />
    {/* Flat base rim */}
    <ellipse cx="70" cy="96" rx="58" ry="12" fill={accent} stroke="#22005B" strokeWidth="5" />
    {/* Playful speckles */}
    <circle cx="32" cy="70" r="4" fill="#FFC308" />
    <circle cx="108" cy="64" r="3.5" fill="#53E6D3" />
    <circle cx="90" cy="40" r="3" fill={accent} />
    <circle cx="48" cy="44" r="3" fill="#FDFAE9" />
    {/* Googly Blinking Eyes */}
    <motion.g
      animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
      transition={{ duration: 3.6, repeat: Infinity, times: [0, 0.44, 0.48, 0.52, 1] }}
      style={{ transformOrigin: '70px 68px' }}
    >
      <circle cx="52" cy="68" r="14" fill="#FDFAE9" stroke="#22005B" strokeWidth="4" />
      <circle cx="88" cy="68" r="14" fill="#FDFAE9" stroke="#22005B" strokeWidth="4" />
      <circle cx="55" cy="67" r="6" fill="#22005B" />
      <circle cx="91" cy="67" r="6" fill="#22005B" />
      <circle cx="57" cy="64" r="2.2" fill="#FFFFFF" />
      <circle cx="93" cy="64" r="2.2" fill="#FFFFFF" />
    </motion.g>
    {/* Cute rosy cheeks */}
    <circle cx="36" cy="80" r="5" fill="#FFABFC" opacity="0.7" />
    <circle cx="104" cy="80" r="5" fill="#FFABFC" opacity="0.7" />
    {/* Smile */}
    <path d="M59,82 Q70,91 81,82" fill="none" stroke="#22005B" strokeWidth="4" strokeLinecap="round" />
  </motion.svg>
);

/**
 * Playful chunky cartoon starburst badge.
 */
export const CartoonStar: React.FC<{
  color?: string;
  size?: number;
  className?: string;
}> = ({ color = '#FFC308', size = 56, className = '' }) => (
  <motion.svg
    viewBox="0 0 100 100"
    width={size}
    height={size}
    animate={{ rotate: 360, scale: [1, 1.08, 1] }}
    transition={{
      rotate: { duration: 14, repeat: Infinity, ease: 'linear' },
      scale: { duration: 2.8, repeat: Infinity, ease: 'easeInOut' },
    }}
    className={`pointer-events-none select-none ${className}`}
    aria-hidden="true"
  >
    <polygon
      points="50,4 61,32 92,26 70,50 92,74 61,68 50,96 39,68 8,74 30,50 8,26 39,32"
      fill={color}
      stroke="#22005B"
      strokeWidth="6"
      strokeLinejoin="round"
    />
    <circle cx="43" cy="48" r="4" fill="#22005B" />
    <circle cx="57" cy="48" r="4" fill="#22005B" />
    <path d="M44,58 Q50,64 56,58" fill="none" stroke="#22005B" strokeWidth="3.5" strokeLinecap="round" />
  </motion.svg>
);

/**
 * Cute cartoon puffy cloud floating gently.
 */
export const CartoonCloud: React.FC<{
  color?: string;
  width?: number;
  className?: string;
}> = ({ color = '#FDFAE9', width = 120, className = '' }) => (
  <motion.svg
    viewBox="0 0 180 80"
    width={width}
    animate={{ x: [0, 14, 0] }}
    transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
    className={`pointer-events-none select-none ${className}`}
    aria-hidden="true"
  >
    <path
      d="M36,68 H144 A24,24 0 0 0 140,22 A30,30 0 0 0 88,16 A26,26 0 0 0 42,30 A20,20 0 0 0 36,68 Z"
      fill={color}
      stroke="#22005B"
      strokeWidth="6"
      strokeLinejoin="round"
    />
  </motion.svg>
);
