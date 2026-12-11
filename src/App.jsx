import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import About from './components/About';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Education from './components/Education';
import Experience from './components/Experience';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Toast from './components/Toast';
import { navSections } from './data/portfolioData';

export default function App() {
  const [isDark, setIsDark] = useState(() => {
    try {
      return localStorage.getItem('portfolio-theme') !== 'light';
    } catch {
      return true;
    }
  });
  const [activeSection, setActiveSection] = useState('');
  const [toasts, setToasts] = useState([]);

  // Sync Tailwind dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [isDark]);

  // Track active section in viewport for sticky navbar indicator
  useEffect(() => {
    const sectionIds = navSections.map((s) => s.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 160) {
          setActiveSection('');
          return;
        }
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    const handleScrollBounds = () => {
      if (window.scrollY < 160) {
        setActiveSection('');
      } else if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 48
      ) {
        setActiveSection(sectionIds[sectionIds.length - 1]);
      }
    };

    elements.forEach((el) => observer.observe(el));
    window.addEventListener('scroll', handleScrollBounds, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollBounds);
    };
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const notify = useCallback(
    ({ message, subtext, variant = 'success' }) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { id, message, subtext, variant }]);
      setTimeout(() => {
        dismissToast(id);
      }, 3600);
    },
    [dismissToast]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#0B0F19] dark:text-slate-100 transition-colors duration-300">
        <Navbar
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          activeSection={activeSection}
        />

        <main>
          <Hero isDark={isDark} onNotify={notify} />
          <About />
          <Skills />
          <Projects onNotify={notify} />
          <Experience />
          <Certifications onNotify={notify} />
          <Education />
          <Contact onNotify={notify} />
        </main>

        <Footer />
        <Toast toasts={toasts} onDismiss={dismissToast} />
      </div>
    </MotionConfig>
  );
}
