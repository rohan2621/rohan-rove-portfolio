import React, { useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Copy, Check, Mail, Phone, Github, Linkedin, ArrowUpRight, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { SeqSlot, SeqProgressBar } from './AboutSequences';
import { CartoonBuddy, CartoonStar } from './CartoonAccents';

/**
 * Sticky "Blank Cream Canvas -> Contact Assembling One By One" scene:
 * Heading -> Email card -> Social links -> Contact form glide in sequentially
 * from left & right as you scroll, hold cleanly, then gently fade out into the Footer!
 */
export const ContactSection: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 110, damping: 26, mass: 0.4 });

  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) return;
    setSent(true);
    setFormState({ name: '', email: '', message: '' });
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    "Let's collaborate — Portfolio inquiry"
  )}`;

  return (
    <section
      id="contact"
      ref={ref}
      style={{ position: 'relative' }}
      className="relative py-20 lg:py-0 lg:h-[225vh] bg-[#FDFAE9] text-[#22005B] dot-grid-cream"
    >
      <div className="lg:sticky lg:top-0 lg:h-screen flex flex-col justify-center lg:pt-20 lg:pb-6 px-5 sm:px-10 overflow-hidden">
        <div className="mx-auto max-w-[1400px] w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-4">
            <SeqSlot progress={smooth} range={[0.04, 0.16]} fromY={22}>
              <span className="inline-block rounded-full bg-[#6A00FE] px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#FDFAE9] border-2 border-[#22005B]">
                Contact
              </span>
            </SeqSlot>

            <SeqSlot progress={smooth} range={[0.12, 0.28]} fromX={-60}>
              <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tight leading-[0.86] text-[#22005B]">
                Let’s build something{' '}
                <span className="text-[#6A00FE]">meaningful.</span>
              </h2>
            </SeqSlot>

            <SeqSlot progress={smooth} range={[0.26, 0.42]} fromX={-54} rotate={-1.5}>
              <div className="rounded-3xl border-[4px] border-[#22005B] bg-[#FFC308] p-5 shadow-chunky-sm text-[#22005B]">
                <div className="font-mono text-[10px] font-extrabold uppercase tracking-wider">
                  Direct Email
                </div>
                <div className="mt-1 font-display text-2xl font-black break-all leading-tight">
                  {PROFILE.email}
                </div>
                <div className="mt-3.5 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#22005B] hover:bg-[#6A00FE] text-[#FFC308] hover:text-white px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-wider transition-colors"
                  >
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    {copied ? 'Copied!' : 'Copy Email'}
                  </button>
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#FDFAE9] border-2 border-[#22005B] hover:bg-[#FFABFC] px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-wider transition-colors"
                  >
                    <Mail className="h-3.5 w-3.5" /> Open Mail
                  </a>
                </div>
              </div>
            </SeqSlot>

            <SeqSlot progress={smooth} range={[0.4, 0.56]} fromY={36}>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="OPEN"
                  className="flex items-center justify-between rounded-2xl border-[3px] border-[#22005B] bg-[#6A00FE] text-[#FDFAE9] px-4 py-3 shadow-chunky-sm hover:-translate-y-0.5 transition-transform"
                >
                  <span className="flex items-center gap-2 font-display text-lg font-black uppercase">
                    <Github className="h-4 w-4 text-[#FFC308]" /> GitHub
                  </span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="OPEN"
                  className="flex items-center justify-between rounded-2xl border-[3px] border-[#22005B] bg-[#53E6D3] text-[#22005B] px-4 py-3 shadow-chunky-sm hover:-translate-y-0.5 transition-transform"
                >
                  <span className="flex items-center gap-2 font-display text-lg font-black uppercase">
                    <Linkedin className="h-4 w-4" /> LinkedIn
                  </span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
              <div className="mt-3 flex items-center gap-2.5 rounded-2xl border-[3px] border-[#22005B] bg-white px-4 py-2.5 text-sm">
                <Phone className="h-4 w-4 text-[#6A00FE]" />
                <span className="font-mono text-xs font-bold">{PROFILE.phone}</span>
                <span className="ml-auto font-mono text-[10px] uppercase font-bold text-[#6A00FE]">
                  Kathmandu, NP
                </span>
              </div>
            </SeqSlot>
          </div>

          {/* Right Form Card glides in from right */}
          <div className="lg:col-span-7">
            <SeqSlot progress={smooth} range={[0.48, 0.72]} fromX={72} rotate={2}>
              <div className="relative rounded-[30px] border-[4px] border-[#22005B] bg-white p-6 sm:p-8 shadow-chunky">
                <CartoonBuddy color="#6A00FE" accent="#FFC308" size={72} tilt={8} className="hidden sm:block absolute -top-12 right-8 z-20" />
                <CartoonStar color="#FFABFC" size={44} className="hidden sm:block absolute -bottom-5 -left-5 z-20" />
                <h3 className="font-display text-3xl font-black uppercase text-[#22005B]">
                  Send a message
                </h3>
                <p className="mt-1 text-sm text-[#22005B]/70 mb-5">
                  Hackathon invite, cybersecurity collab, or project inquiry.
                </p>

                {sent ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border-[3px] border-[#22005B] bg-[#53E6D3] p-6 text-center text-[#22005B]"
                  >
                    <div className="font-display text-3xl font-black uppercase">Message queued!</div>
                    <p className="mt-2 text-sm font-medium">
                      For instant reply, email{' '}
                      <a href={mailtoHref} className="underline font-bold">
                        {PROFILE.email}
                      </a>
                      .
                    </p>
                    <button
                      type="button"
                      onClick={() => setSent(false)}
                      className="mt-4 rounded-full bg-[#22005B] text-[#FFC308] px-5 py-2 font-mono text-xs font-bold uppercase"
                    >
                      Write another
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#22005B] mb-1.5"
                        >
                          Name
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          autoComplete="name"
                          required
                          value={formState.name}
                          onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                          placeholder="Your name"
                          className="w-full rounded-xl border-[3px] border-[#22005B] bg-[#FDFAE9] px-4 py-2.5 text-sm font-medium focus:bg-white"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#22005B] mb-1.5"
                        >
                          Email
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          required
                          value={formState.email}
                          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                          placeholder="you@example.com"
                          className="w-full rounded-xl border-[3px] border-[#22005B] bg-[#FDFAE9] px-4 py-2.5 text-sm font-medium focus:bg-white"
                        />
                      </div>
                    </div>
                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#22005B] mb-1.5"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        required
                        value={formState.message}
                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                        placeholder="Tell me about your project or idea..."
                        className="w-full rounded-xl border-[3px] border-[#22005B] bg-[#FDFAE9] px-4 py-2.5 text-sm font-medium focus:bg-white resize-none"
                      />
                    </div>
                    <button
                      type="submit"
                      data-cursor="SEND"
                      className="inline-flex items-center gap-2 rounded-full bg-[#6A00FE] hover:bg-[#22005B] text-[#FDFAE9] px-7 py-3 font-display text-xl font-black uppercase tracking-wider border-[3px] border-[#22005B] shadow-chunky-sm transition-colors"
                    >
                      <Send className="h-4 w-4" /> Send Message
                    </button>
                  </form>
                )}
              </div>
            </SeqSlot>
          </div>
        </div>

        <SeqProgressBar progress={smooth} />
      </div>
    </section>
  );
};
