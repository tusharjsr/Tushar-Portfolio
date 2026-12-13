import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { NAV_SECTIONS, ProjectItem } from './data/resumeData';
import { IntroCurtain } from './components/IntroCurtain';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { PracticeProjectsSection } from './components/PracticeProjectsSection';
import { EducationSection } from './components/EducationSection';
import { ContactFooter } from './components/ContactFooter';
import { ProjectDrawer } from './components/ProjectDrawer';
import { ResumeModal } from './components/ResumeModal';

export function App() {
  const [introDone, setIntroDone] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('tushar-portfolio-palette-v2');
      if (saved === 'light' || saved === 'dark') return saved;
    }
    return 'light';
  });

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [drawerTab, setDrawerTab] = useState<'study' | 'demo'>('study');
  const [resumeOpen, setResumeOpen] = useState(false);

  // Apply warm beige (light) or deep espresso (dark) architectural theme class
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('dark', 'light');
    root.classList.add(theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#1A1410' : '#EFE7DB');
    }
    try {
      window.localStorage.setItem('tushar-portfolio-palette-v2', theme);
    } catch {
      // Ignore storage errors in sandboxed iframes
    }
  }, [theme]);

  // Track active viewport section accurately on scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollMarker = window.scrollY + window.innerHeight * 0.36;
      let current = 'hero';

      for (const sec of NAV_SECTIONS) {
        const el = document.getElementById(sec.id);
        if (!el) continue;
        if (el.offsetTop <= scrollMarker) {
          current = sec.id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleSelectProject = useCallback(
    (project: ProjectItem, initialTab: 'study' | 'demo' = 'study') => {
      setDrawerTab(initialTab);
      setSelectedProject(project);
    },
    []
  );

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="relative min-h-screen overflow-x-clip">
        {/* Subtle fine film grain overlay */}
        <div aria-hidden="true" className="noise-overlay no-print" />

        {/* Architectural Opening Curtain */}
        <IntroCurtain onComplete={handleIntroComplete} />

        {/* Desktop Spring Pointer Ring */}
        <CustomCursor />

        {/* Fixed Navigation & Right Vertical Progress Rail */}
        <Navbar
          activeSection={activeSection}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onOpenResume={() => setResumeOpen(true)}
        />

        {/* Primary Scroll Choreography Stage */}
        <main className="relative">
          <HeroSection
            ready={introDone}
            theme={theme}
            onOpenResume={() => setResumeOpen(true)}
          />
          <AboutSection />
          <SkillsSection />
          <ExperienceSection />
          <ProjectsSection onSelectProject={handleSelectProject} />
          <PracticeProjectsSection />
          <EducationSection />
        </main>

        <ContactFooter onOpenResume={() => setResumeOpen(true)} />

        {/* Slide-Over Project Case Study & Interactive Live UI Demo Drawer */}
        <ProjectDrawer
          project={selectedProject}
          initialTab={drawerTab}
          onClose={() => setSelectedProject(null)}
          onSwitchProject={(next) => setSelectedProject(next)}
        />

        {/* Printable Executive Resume Modal */}
        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      </div>
    </MotionConfig>
  );
}

export default App;
