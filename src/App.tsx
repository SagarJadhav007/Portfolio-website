import { lazy, Suspense, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { useTheme } from './hooks/useTheme';
import { useCardSpotlight } from './hooks/useCardSpotlight';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { ScrollProgress } from './components/layout/ScrollProgress';
import { CommandPalette } from './components/layout/CommandPalette';
import { AlfredButler } from './components/ui/AlfredButler';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';

const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'));

function RouteLoadingFallback() {
  return (
    <main className="container-editorial min-h-[60vh] py-16">
      <div className="space-y-4">
        <div className="h-4 w-32 animate-pulse rounded bg-surface" />
        <div className="h-10 w-64 animate-pulse rounded bg-surface" />
        <div className="h-24 w-full animate-pulse rounded-xl bg-surface" />
      </div>
    </main>
  );
}

function AppShell() {
  const { theme, toggleTheme } = useTheme();
  useCardSpotlight();
  const [commandOpen, setCommandOpen] = useState(false);
  const [butlerEnabled, setButlerEnabled] = useState(true);
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-bg text-fg">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-accent focus:px-3 focus:py-1.5 focus:text-[13px] focus:font-medium focus:text-[#090909]"
      >
        Skip to content
      </a>

      <ScrollProgress />

      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenCommandPalette={() => setCommandOpen(true)}
        butlerEnabled={butlerEnabled}
        onToggleButler={() => setButlerEnabled((prev) => !prev)}
      />

      <div id="main-content" className="flex-1">
        <AnimatePresence mode="wait">
          <Suspense fallback={<RouteLoadingFallback />}>
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<HomePage theme={theme} onToggleTheme={toggleTheme} />} />
              <Route path="/projects/:slug" element={<ProjectDetailPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </AnimatePresence>
      </div>

      <Footer theme={theme} />

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <AlfredButler enabled={butlerEnabled} />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </MotionConfig>
  );
}
