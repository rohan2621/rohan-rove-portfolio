import React from 'react';
import { PROFILE } from '../data/portfolio';
import { ScrollFadeItem } from './ScrollChoreo';
import { CartoonBuddy, CartoonStar } from './CartoonAccents';

interface FooterProps {
  onNavigate: (id: string) => void;
}

const SlotLink: React.FC<{
  text: string;
  href?: string;
  onClick?: () => void;
  external?: boolean;
}> = ({ text, href, onClick, external }) => {
  const chars = text.split('').map((ch, i) => (
    <span
      key={i}
      className="slot-char"
      data-char={ch === ' ' ? '\u00A0' : ch}
      style={{ '--i': i } as React.CSSProperties}
    >
      {ch === ' ' ? '\u00A0' : ch}
    </span>
  ));

  if (href) {
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noreferrer' : undefined}
        className="slot-link"
      >
        {chars}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className="slot-link">
      {chars}
    </button>
  );
};

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <div className="bg-[#FDFAE9] px-4 sm:px-8 pb-6">
      <ScrollFadeItem yOffset={40}>
      <footer className="relative mx-auto max-w-[1400px] rounded-3xl sm:rounded-[36px] bg-[#0A0028] text-[#FDFAE9] px-6 sm:px-14 pt-16 pb-10 overflow-hidden shadow-[0_24px_70px_rgba(34,0,91,0.3)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -left-16 h-[460px] w-[460px] rounded-full bg-[#6A00FE]/45 blur-[120px]"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 pb-12 border-b border-white/10">
          <div className="lg:col-span-6">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#A78BFA] mb-3">
              {PROFILE.location} · {PROFILE.coords}
            </div>
            <h2 className="font-display text-5xl sm:text-7xl font-semibold tracking-tight leading-none">
              {PROFILE.name}
            </h2>
            <p className="mt-4 text-sm text-white/60 max-w-md">
              Computer Science student, founder of NeoPaila, full-stack &amp; AI/ML builder, and
              aspiring pentester focused on cybersecurity.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <CartoonBuddy color="#FFC308" accent="#FFABFC" size={62} tilt={-6} />
              <CartoonStar color="#53E6D3" size={42} />
              <span className="rounded-full bg-white/10 border border-white/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#FFC308]">
                Built with chiya in KTM
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-8 lg:justify-items-end">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40 mb-4">
                Navigation
              </div>
              <ul className="space-y-2 font-display text-xl font-medium">
                <li><SlotLink text="Home" onClick={() => onNavigate('hero')} /></li>
                <li><SlotLink text="Capabilities" onClick={() => onNavigate('capabilities')} /></li>
                <li><SlotLink text="Selected Work" onClick={() => onNavigate('work')} /></li>
                <li><SlotLink text="Experience" onClick={() => onNavigate('about')} /></li>
                <li><SlotLink text="Contact" onClick={() => onNavigate('contact')} /></li>
              </ul>
            </div>

            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40 mb-4">
                Connect
              </div>
              <ul className="space-y-2 font-display text-xl font-medium">
                <li><SlotLink text="GitHub" href={PROFILE.github} external /></li>
                <li><SlotLink text="LinkedIn" href={PROFILE.linkedin} external /></li>
                <li><SlotLink text="DoraHacks" href={PROFILE.dorahacks} external /></li>
                <li><SlotLink text="NeoPaila" href={PROFILE.neopailaLive} external /></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="relative z-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-[11px] text-white/45">
          <span>© 2026 {PROFILE.name}. All rights reserved.</span>
          <a href={`mailto:${PROFILE.email}`} className="hover:text-white transition-colors">
            {PROFILE.email}
          </a>
        </div>
      </footer>
      </ScrollFadeItem>
    </div>
  );
};
