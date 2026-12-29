import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Copy,
  FileText,
  FolderGit2,
  Github,
  Home,
  Mail,
  Moon,
  Search,
  Sun,
  Terminal,
  User,
} from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { PROJECTS } from '../../data/projects';
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard';
import type { Theme } from '../../types';
import { cn } from '../../utils';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  theme: Theme;
  onToggleTheme: () => void;
}

interface CommandItem {
  id: string;
  group: 'NAVIGATION' | 'SYSTEMS' | 'ACTIONS';
  label: string;
  subtitle?: string;
  keywords: string;
  icon: React.ReactNode;
  onSelect: () => void;
}

export function CommandPalette({ open, onClose, theme, onToggleTheme }: CommandPaletteProps) {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const { copied, copy } = useCopyToClipboard();

  const goToSection = (sectionId: string) => {
    onClose();
    if (window.location.pathname === '/') {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      navigate(`/#${sectionId}`);
    }
  };

  const items = useMemo<CommandItem[]>(() => {
    const navItems: CommandItem[] = [
      {
        id: 'nav-home',
        group: 'NAVIGATION',
        label: 'Home Console',
        subtitle: '/',
        keywords: 'home top hero overview terminal',
        icon: <Home className="h-4 w-4" />,
        onSelect: () => {
          onClose();
          navigate('/');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        },
      },
      {
        id: 'nav-about',
        group: 'NAVIGATION',
        label: 'About',
        subtitle: '#about',
        keywords: 'about bio education vesit ai data science',
        icon: <User className="h-4 w-4" />,
        onSelect: () => goToSection('about'),
      },
      {
        id: 'nav-experience',
        group: 'NAVIGATION',
        label: 'Experience',
        subtitle: '#experience',
        keywords: 'experience internship capgemini small fare indus guru vesit certifications',
        icon: <Terminal className="h-4 w-4" />,
        onSelect: () => goToSection('experience'),
      },
      {
        id: 'nav-projects',
        group: 'NAVIGATION',
        label: 'Selected Projects',
        subtitle: '#projects',
        keywords: 'work projects portfolio case studies',
        icon: <FolderGit2 className="h-4 w-4" />,
        onSelect: () => goToSection('projects'),
      },
      {
        id: 'nav-skills',
        group: 'NAVIGATION',
        label: 'Tech Stack',
        subtitle: '#skills',
        keywords: 'skills tech stack languages backend cloud devops databases tools',
        icon: <Terminal className="h-4 w-4" />,
        onSelect: () => goToSection('skills'),
      },
      {
        id: 'nav-github',
        group: 'NAVIGATION',
        label: 'GitHub Activity',
        subtitle: '#github',
        keywords: 'github commits contributions repos telemetry',
        icon: <Github className="h-4 w-4" />,
        onSelect: () => goToSection('github'),
      },
      {
        id: 'nav-contact',
        group: 'NAVIGATION',
        label: 'Contact',
        subtitle: '#contact',
        keywords: 'contact email hire reach out coffee',
        icon: <Mail className="h-4 w-4" />,
        onSelect: () => goToSection('contact'),
      },
    ];

    const projectItems: CommandItem[] = PROJECTS.map((p) => ({
      id: `proj-${p.slug}`,
      group: 'SYSTEMS',
      label: p.title,
      subtitle: `[${p.number}] ${p.status.toUpperCase()}`,
      keywords: `${p.title} ${p.shortDescription} ${p.technologies.join(' ')}`,
      icon: <ArrowRight className="h-4 w-4" />,
      onSelect: () => {
        onClose();
        navigate(`/projects/${p.slug}`);
      },
    }));

    const actionItems: CommandItem[] = [
      {
        id: 'act-copy-email',
        group: 'ACTIONS',
        label: copied ? 'Email Copied' : 'Copy Email Address',
        subtitle: PROFILE.email,
        keywords: 'copy email mail contact clipboard',
        icon: copied ? <Check className="h-4 w-4 text-accent" /> : <Copy className="h-4 w-4" />,
        onSelect: () => {
          void copy(PROFILE.email);
        },
      },
      {
        id: 'act-resume',
        group: 'ACTIONS',
        label: 'Open Résumé PDF',
        subtitle: 'external',
        keywords: 'resume cv pdf download',
        icon: <FileText className="h-4 w-4" />,
        onSelect: () => {
          onClose();
          window.open(PROFILE.resumeUrl, '_blank', 'noopener,noreferrer');
        },
      },
      {
        id: 'act-github',
        group: 'ACTIONS',
        label: 'Open GitHub Profile',
        subtitle: `@${PROFILE.githubUsername}`,
        keywords: 'github code repos profile',
        icon: <Github className="h-4 w-4" />,
        onSelect: () => {
          onClose();
          window.open(PROFILE.githubUrl, '_blank', 'noopener,noreferrer');
        },
      },
      {
        id: 'act-theme',
        group: 'ACTIONS',
        label: `Switch to ${theme === 'dark' ? 'Light Blueprint' : 'Dark Kernel'} Mode`,
        subtitle: theme.toUpperCase(),
        keywords: 'theme dark light mode toggle appearance',
        icon: theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />,
        onSelect: () => {
          onToggleTheme();
          onClose();
        },
      },
    ];

    return [...navItems, ...projectItems, ...actionItems];
  }, [copied, copy, navigate, onClose, onToggleTheme, theme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        i.keywords.toLowerCase().includes(q) ||
        (i.subtitle?.toLowerCase().includes(q) ?? false),
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const id = window.setTimeout(() => inputRef.current?.focus(), 20);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0,
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].onSelect();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(id);
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, filtered, activeIndex, onClose]);

  const groups: Array<CommandItem['group']> = ['NAVIGATION', 'SYSTEMS', 'ACTIONS'];

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh] sm:pt-[15vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14 }}
            onClick={onClose}
            className="fixed inset-0 bg-[var(--overlay-bg)] backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="hud-corners relative z-10 w-full max-w-lg border border-border-strong bg-surface-elevated shadow-2xl shadow-black/60"
          >
            <div className="flex items-center gap-3 border-b border-border-main px-4 py-3 font-mono">
              <Search className="h-4 w-4 shrink-0 text-accent" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="EXECUTE COMMAND OR JUMP..."
                className="w-full bg-transparent text-[13px] text-fg placeholder:text-fg-muted focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer border border-border-main px-1.5 py-0.5 text-[10px] text-fg-muted hover:border-accent hover:text-accent"
              >
                ESC
              </button>
            </div>

            <div className="max-h-[340px] overflow-y-auto p-1.5 font-mono">
              {filtered.length === 0 ? (
                <p className="px-3 py-8 text-center text-[12px] text-fg-muted">
                  NO MATCH FOR &ldquo;{query}&rdquo;
                </p>
              ) : (
                groups.map((group) => {
                  const groupItems = filtered.filter((item) => item.group === group);
                  if (groupItems.length === 0) return null;
                  return (
                    <div key={group} className="mb-2 last:mb-0">
                      <div className="px-3 py-1.5 text-[10px] font-medium tracking-[0.12em] text-fg-muted">
                        // {group}
                      </div>
                      {groupItems.map((item) => {
                        const globalIdx = filtered.indexOf(item);
                        const isActive = globalIdx === activeIndex;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onMouseEnter={() => setActiveIndex(globalIdx)}
                            onClick={item.onSelect}
                            className={cn(
                              'flex w-full cursor-pointer items-center justify-between gap-3 border border-transparent px-3 py-2 text-left transition-colors',
                              isActive
                                ? 'border-accent/40 bg-accent-soft text-fg'
                                : 'text-fg-secondary hover:bg-surface',
                            )}
                          >
                            <span className="flex min-w-0 items-center gap-3">
                              <span
                                className={cn(
                                  'shrink-0',
                                  isActive ? 'text-accent' : 'text-fg-muted',
                                )}
                              >
                                {item.icon}
                              </span>
                              <span className="truncate font-sans text-[13.5px] font-medium">
                                {item.label}
                              </span>
                            </span>
                            {item.subtitle && (
                              <span className="shrink-0 text-[10.5px] text-fg-muted">
                                {item.subtitle}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-border-main bg-bg/70 px-4 py-2 font-mono text-[10px] text-fg-muted">
              <div className="flex items-center gap-3">
                <span>[↑↓] MOVE</span>
                <span>[↵] EXEC</span>
                <span>[ESC] ABORT</span>
              </div>
              <span className="text-accent">CTRL+K</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
