import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState('');
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, { stiffness: 560, damping: 38, mass: 0.35 });
  const springY = useSpring(mouseY, { stiffness: 560, damping: 38, mass: 0.35 });

  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canHover || reduce) return;

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = (e.target as HTMLElement | null)?.closest('[data-cursor]') as HTMLElement | null;
      setLabel(target?.dataset.cursor || '');
    };

    const handleLeave = () => setVisible(false);
    const handleReset = () => setLabel('');

    window.addEventListener('mousemove', handleMove);
    window.addEventListener('scroll', handleReset, { passive: true });
    window.addEventListener('click', handleReset);
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('scroll', handleReset);
      window.removeEventListener('click', handleReset);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [mouseX, mouseY]);

  if (!enabled || !visible) return null;

  const isExpanded = Boolean(label);

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[200] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full"
      style={{ x: springX, y: springY }}
    >
      <motion.div
        animate={{
          width: isExpanded ? 74 : 12,
          height: isExpanded ? 74 : 12,
          backgroundColor: isExpanded ? '#5B21FF' : '#FFFFFF',
          mixBlendMode: isExpanded ? 'normal' : 'difference',
        }}
        transition={{ type: 'spring', stiffness: 460, damping: 28 }}
        className="flex items-center justify-center rounded-full shadow-lg"
      >
        {isExpanded && (
          <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-white">
            {label}
          </span>
        )}
      </motion.div>
    </motion.div>
  );
};
