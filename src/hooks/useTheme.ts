import { useEffect, useState, useCallback, useRef } from 'react';
import { flushSync } from 'react-dom';
import type { Theme } from '../types';

const STORAGE_KEY = 'sagar-portfolio-theme';

export interface ThemeTransitionOrigin {
  x: number;
  y: number;
}

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'dark';
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'light' || stored === 'dark') return stored;
  } catch {
    // Ignore storage access errors
  }
  return 'dark';
}

function applyThemeToDom(theme: Theme) {
  const root = document.documentElement;
  root.classList.toggle('dark', theme === 'dark');
  root.classList.toggle('light', theme === 'light');
  root.style.colorScheme = theme;

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', theme === 'dark' ? '#050608' : '#F2F4F8');
  }

  try {
    window.localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Ignore storage write errors
  }
}

type DocumentWithViewTransition = Document & {
  startViewTransition?: (updateCallback: () => void) => {
    ready: Promise<void>;
    finished: Promise<void>;
  };
};

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const themeRef = useRef<Theme>(theme);
  themeRef.current = theme;

  useEffect(() => {
    applyThemeToDom(theme);
  }, [theme]);

  const toggleTheme = useCallback((origin?: ThemeTransitionOrigin) => {
    const next: Theme = themeRef.current === 'dark' ? 'light' : 'dark';
    const doc = document as DocumentWithViewTransition;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!doc.startViewTransition || prefersReduced) {
      applyThemeToDom(next);
      setTheme(next);
      return;
    }

    // Radiate circular light/dusk reveal directly from pull-chain plummet
    const x = origin?.x ?? window.innerWidth - 48;
    const y = origin?.y ?? 148;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    const transition = doc.startViewTransition(() => {
      flushSync(() => {
        applyThemeToDom(next);
        setTheme(next);
      });
    });

    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 540,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)',
          },
        );
      })
      .catch(() => {
        // Silently ignore interrupted transitions (e.g., rapid double-pulls)
      });
  }, []);

  return { theme, setTheme, toggleTheme };
}
