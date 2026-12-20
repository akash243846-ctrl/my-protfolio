import { useCallback, useEffect, useState } from 'react';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { PullCord } from './components/PullCord';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { InteractiveDoorsSection } from './components/InteractiveDoorsSection';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { JourneySection } from './components/JourneySection';
import { AbilityCardModal, AbilityCardSection } from './components/AbilityCardSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export function App() {
  const [loaded, setLoaded] = useState(false);
  const [contactMessage, setContactMessage] = useState('');
  const [abilityModalOpen, setAbilityModalOpen] = useState(false);
  const [mode, setMode] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark';
    try {
      const saved = localStorage.getItem('akash-theme-mode');
      return saved === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    document.documentElement.dataset.mode = mode;
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    metaTheme?.setAttribute('content', mode === 'dark' ? '#141316' : '#e8e4e0');
    try {
      localStorage.setItem('akash-theme-mode', mode);
    } catch {
      // ignore storage failure
    }
  }, [mode]);

  const handleToggleMode = useCallback(() => {
    const next = mode === 'dark' ? 'light' : 'dark';
    const docWithVT = document as Document & {
      startViewTransition?: (cb: () => void) => void;
    };

    if (
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
      typeof docWithVT.startViewTransition === 'function'
    ) {
      docWithVT.startViewTransition(() => {
        setMode(next);
      });
    } else {
      setMode(next);
    }
  }, [mode]);

  const handlePreloaderComplete = useCallback(() => {
    setLoaded(true);
  }, []);

  const handleRequestProjectInfo = useCallback((projectTitle: string) => {
    setContactMessage(
      `Hi Akash, I would like to connect regarding your "${projectTitle}" project and learn more about the code/implementation.`
    );
  }, []);

  return (
    <div className="relative min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      {/* Subtle Film Grain */}
      <div aria-hidden="true" className="film-grain pointer-events-none fixed inset-0 z-[70]" />

      {/* Desktop Custom Cursor */}
      <CustomCursor />

      {/* Stacked Discipline-Pill Preloader */}
      {!loaded && <Preloader onComplete={handlePreloaderComplete} />}

      {/* Fixed Navigation + Interactive Physics Pull Cord Switch */}
      <Navbar />
      <PullCord mode={mode} onToggleMode={handleToggleMode} />

      {/* Main Semantic HTML5 Content */}
      <main>
        <HeroSection ready={loaded} onOpenAbilityCard={() => setAbilityModalOpen(true)} />
        <InteractiveDoorsSection />
        <AboutSection />
        <ProjectsSection onRequestProjectInfo={handleRequestProjectInfo} />
        <SkillsSection />
        <JourneySection />
        <AbilityCardSection />
        <ContactSection message={contactMessage} onMessageChange={setContactMessage} />
      </main>

      <Footer />

      {/* Fullscreen 3D Holographic Ability Card Modal */}
      <AbilityCardModal open={abilityModalOpen} onClose={() => setAbilityModalOpen(false)} />
    </div>
  );
}

export default App;
