import React, { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { Project, ProjectCategory } from './data/portfolio';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { Header } from './components/Header';
import { FlashlightMenu } from './components/FlashlightMenu';
import { HeroBentoMorph } from './components/HeroBentoMorph';
import { KineticTicker } from './components/KineticTicker';
import { CapabilitiesStage } from './components/CapabilitiesStage';
import { WorkSection } from './components/WorkSection';
import { CaseStudyModal } from './components/CaseStudyModal';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { StorySequence } from './components/StorySequence';
import { TopScrollProgress } from './components/ScrollChoreo';

export function App() {
  const [introDone, setIntroDone] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [lightSurface, setLightSurface] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  // Apple-grade silky smooth inertial scrolling via Lenis (damped lerp)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      lerp: 0.068,
      wheelMultiplier: 0.88,
      touchMultiplier: 1.4,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!lenisRef.current) return;
    if (menuOpen || selectedProject) lenisRef.current.stop();
    else lenisRef.current.start();
  }, [menuOpen, selectedProject]);

  // Adaptive color-flipping header synced with cream vs dark sections
  useEffect(() => {
    const onScroll = () => {
      const checkY = 64;
      const heroEl = document.getElementById('hero');
      if (heroEl) {
        const r = heroEl.getBoundingClientRect();
        if (r.top <= 0 && r.bottom > checkY) {
          const prog = Math.min(1, Math.max(0, -r.top / (r.height - window.innerHeight)));
          setLightSurface(prog > 0.3);
          return;
        }
      }

      // Check StorySequence (cream)
      const seqEl = document.getElementById('story-seq');
      if (seqEl) {
        const r = seqEl.getBoundingClientRect();
        if (r.top <= checkY && r.bottom > checkY) {
          setLightSurface(true);
          return;
        }
      }

      const capEl = document.getElementById('capabilities');
      if (capEl) {
        const r = capEl.getBoundingClientRect();
        if (r.top <= checkY && r.bottom > checkY) {
          setLightSurface(false);
          return;
        }
      }

      const workEl = document.getElementById('work');
      if (workEl) {
        const r = workEl.getBoundingClientRect();
        if (r.top <= checkY && r.bottom > checkY) {
          setLightSurface(false);
          return;
        }
      }

      setLightSurface(true);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) lenisRef.current.scrollTo(el, { duration: 1.05 });
    else el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleJumpToCategory = (cat: ProjectCategory) => {
    setActiveCategory(cat);
    scrollToSection('work');
  };

  return (
    <div className="min-h-screen bg-[#FDFAE9] text-[#22005B] overflow-x-clip">
      <TopScrollProgress />
      <div className="grain-overlay" aria-hidden="true" />
      <CustomCursor />

      {!introDone && <Preloader onComplete={() => setIntroDone(true)} />}

      <Header
        menuOpen={menuOpen}
        lightSurface={lightSurface}
        onToggleMenu={() => setMenuOpen((o) => !o)}
        onGoHome={() => {
          setMenuOpen(false);
          scrollToSection('hero');
        }}
      />

      <FlashlightMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onNavigate={scrollToSection}
      />

      <main>
        <HeroBentoMorph
          onSelectProject={setSelectedProject}
          onSeeAllWork={() => scrollToSection('work')}
        />
        <StorySequence />
        <KineticTicker />
        <CapabilitiesStage
          onJumpToCategory={handleJumpToCategory}
          onSelectProject={setSelectedProject}
        />
        <WorkSection
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onSelectProject={setSelectedProject}
        />
        <AboutSection />
        <ContactSection />
      </main>

      <Footer onNavigate={scrollToSection} />

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelect={setSelectedProject}
      />
    </div>
  );
}

export default App;
