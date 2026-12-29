import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Bot, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import type { Theme } from '../../types';
import { cn } from '../../utils';

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
  onOpenCommandPalette: () => void;
  butlerEnabled: boolean;
  onToggleButler: () => void;
}

const SECTION_LINKS = [
  { id: 'experience', label: 'EXPERIENCE' },
  { id: 'projects', label: 'PROJECTS' },
  { id: 'skills', label: 'STACK' },
  { id: 'contact', label: 'CONTACT' },
] as const;

export function Navbar({
  theme,
  onToggleTheme,
  onOpenCommandPalette,
  butlerEnabled,
  onToggleButler,
}: NavbarProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';
  const [activeSection, setActiveSection] = useState<string>('');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!isHome) {
      setActiveSection(location.pathname.startsWith('/projects/') ? 'projects' : '');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] },
    );

    const targets = ['experience', 'projects', 'skills', 'contact']
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome, location.pathname]);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const handleSectionClick = (sectionId: string) => {
    setMobileOpen(false);
    if (isHome) {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setActiveSection(sectionId);
      }
    } else {
      navigate(`/#${sectionId}`);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border-main bg-[var(--nav-bg)] backdrop-blur-md">
      <nav
        aria-label="Primary navigation"
        className="container-deck flex h-14 items-center justify-between gap-4"
      >
        {/* Brand */}
        <Link
          to="/"
          onClick={() => {
            if (isHome) window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="group flex items-center gap-3 font-mono text-[13px] font-semibold tracking-[0.08em] text-fg uppercase"
        >
          <span className="flex h-7 w-7 items-center justify-center border border-border-strong bg-surface text-[11px] font-bold text-fg transition-colors group-hover:border-accent group-hover:text-accent">
            &gt;_
          </span>
          <span>
            SAGAR<span className="text-fg-muted transition-colors group-hover:text-accent">.SYS</span>
          </span>
          <span className="hidden items-center gap-1.5 border-l border-border-main pl-3 text-[10px] font-normal tracking-wider text-fg-muted lg:inline-flex">
            <span className="h-1.5 w-1.5 bg-fg-muted" />
            NODE: BOM-01
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden items-center md:flex">
          <div className="flex items-center border-l border-border-main">
            {SECTION_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSectionClick(item.id)}
                  className={cn(
                    'relative cursor-pointer border-r border-border-main px-2.5 py-[18px] font-mono text-[10.5px] tracking-[0.05em] transition-colors lg:px-3 lg:text-[11px]',
                    isActive
                      ? 'bg-accent-soft text-accent'
                      : 'text-fg-secondary hover:bg-surface hover:text-fg',
                  )}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-rail"
                      transition={{ type: 'spring', stiffness: 450, damping: 36 }}
                      className="absolute right-0 bottom-0 left-0 h-[2px] bg-accent"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 border-r border-border-main px-3.5 py-[18px] font-mono text-[11px] tracking-[0.06em] text-fg-secondary transition-colors hover:bg-surface hover:text-accent"
          >
            RÉSUMÉ
            <ArrowUpRight className="h-3 w-3" />
          </a>

          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open command palette (Ctrl+K)"
            title="Command palette (Ctrl+K)"
            className="inline-flex cursor-pointer items-center gap-2 border-r border-border-main px-3.5 py-[18px] font-mono text-[11px] text-fg-secondary transition-colors hover:bg-surface hover:text-accent"
          >
            <Search className="h-3.5 w-3.5" />
            <span>^K</span>
          </button>

          <button
            type="button"
            onClick={onToggleButler}
            aria-label={butlerEnabled ? 'Hide Alfred assistant' : 'Show Alfred assistant'}
            title={butlerEnabled ? 'Alfred active (click to hide)' : 'Enable Alfred assistant'}
            className={cn(
              'inline-flex cursor-pointer items-center gap-1.5 border-r border-border-main px-3 py-[18px] font-mono text-[10.5px] tracking-wider transition-colors hover:bg-surface',
              butlerEnabled ? 'text-accent' : 'text-fg-muted',
            )}
          >
            <Bot className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">ALFRED</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="flex h-14 w-12 cursor-pointer items-center justify-center text-fg-secondary transition-colors hover:bg-surface hover:text-accent"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-1.5 md:hidden">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open command palette"
            className="flex h-8 w-8 cursor-pointer items-center justify-center border border-border-main bg-surface text-fg-secondary"
          >
            <Search className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={onToggleButler}
            aria-label={butlerEnabled ? 'Hide Alfred assistant' : 'Show Alfred assistant'}
            title={butlerEnabled ? 'Alfred active (click to hide)' : 'Enable Alfred assistant'}
            className={cn(
              'inline-flex cursor-pointer items-center gap-1.5 border-r border-border-main px-3 py-[18px] font-mono text-[10.5px] tracking-wider transition-colors hover:bg-surface',
              butlerEnabled ? 'text-accent' : 'text-fg-muted',
            )}
          >
            <Bot className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">ALFRED</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="flex h-8 w-8 cursor-pointer items-center justify-center border border-border-main bg-surface text-fg-secondary"
          >
            {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex h-8 w-8 cursor-pointer items-center justify-center border border-border-main bg-surface text-fg"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            className="overflow-hidden border-t border-border-main bg-bg md:hidden"
          >
            <div className="container-deck flex flex-col divide-y divide-border-subtle py-1 font-mono">
              {SECTION_LINKS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSectionClick(item.id)}
                    className={cn(
                      'flex w-full cursor-pointer items-center justify-between py-3 text-left text-[12px] tracking-wider',
                      isActive ? 'text-accent' : 'text-fg-secondary',
                    )}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="h-1.5 w-1.5 bg-accent" />}
                  </button>
                );
              })}
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-between py-3 text-[12px] tracking-wider text-fg-secondary"
              >
                <span>RÉSUMÉ</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
