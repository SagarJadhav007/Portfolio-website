import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface BootLoaderProps {
  onStartReveal: () => void;
  onComplete: () => void;
}

const BOOT_DURATION_MS = 1050;
const HOLD_AT_COMPLETE_MS = 140;

function getStatusLine(progress: number): string {
  if (progress < 28) return 'initializing runtime...';
  if (progress < 60) return 'mounting deployed_systems...';
  if (progress < 88) return 'syncing telemetry & modules...';
  return 'system ready';
}

export function BootLoader({ onStartReveal, onComplete }: BootLoaderProps) {
  const prefersReducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const completedRef = useRef(false);

  const finish = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    setProgress(100);
    onStartReveal();
    onComplete();
  }, [onComplete, onStartReveal]);

  useEffect(() => {
    if (prefersReducedMotion) {
      finish();
      return;
    }

    let rafId = 0;
    let holdTimer = 0;
    const startTime = performance.now();

    const frame = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / BOOT_DURATION_MS);
      // Smooth mechanical ease with crisp final settle
      const eased = 1 - Math.pow(1 - t, 2.4);
      const next = Math.round(eased * 100);
      setProgress(next);

      if (t < 1) {
        rafId = window.requestAnimationFrame(frame);
      } else {
        holdTimer = window.setTimeout(finish, HOLD_AT_COMPLETE_MS);
      }
    };

    rafId = window.requestAnimationFrame(frame);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        finish();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(holdTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [finish, prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  const formattedPct = String(progress).padStart(2, '0');

  return (
    <motion.div
      role="status"
      aria-live="polite"
      aria-label={`Loading portfolio ${progress}%`}
      onClick={finish}
      initial={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: '-3%' }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[100] flex cursor-pointer flex-col justify-between bg-bg px-6 py-6 select-none sm:px-10 sm:py-8"
      style={{
        backgroundImage:
          'linear-gradient(to right, var(--grid-line-major) 1px, transparent 1px), linear-gradient(to bottom, var(--grid-line-major) 1px, transparent 1px), linear-gradient(to right, var(--grid-line) 1px, transparent 1px), linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px)',
        backgroundSize: '192px 192px, 192px 192px, 48px 48px, 48px 48px',
        backgroundPosition: '-1px -1px',
      }}
    >
      {/* Top status bar */}
      <div className="flex items-center justify-between font-mono text-[10.5px] tracking-[0.14em] text-fg-muted uppercase">
        <span className="inline-flex items-center gap-2">
          <span className="h-1.5 w-1.5 bg-accent" />
          <span className="text-fg-secondary">SAGAR.SYS</span>
          <span className="hidden text-border-strong sm:inline">//</span>
          <span className="hidden sm:inline">NODE: BOM-01</span>
        </span>
        <span className="tabular-nums text-fg-secondary">
          {formattedPct}%
        </span>
      </div>

      {/* Center boot card */}
      <div className="mx-auto flex w-full max-w-[440px] flex-col items-start">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="hud-corners w-full border border-border-main bg-surface p-6 sm:p-7"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center border border-border-strong bg-bg font-mono text-[13px] font-bold text-fg">
              &gt;_
            </span>
            <div className="min-w-0">
              <p className="metallic-title text-[22px] leading-none font-bold tracking-[-0.03em] uppercase sm:text-[26px]">
                Sagar Jadhav
              </p>
              <p className="mt-1.5 font-mono text-[10px] tracking-[0.12em] text-fg-muted uppercase">
                Backend · Cloud · DevOps
              </p>
            </div>
          </div>

          {/* Progress rail */}
          <div className="mt-7 h-[2px] w-full overflow-hidden bg-border-subtle">
            <div
              className="relative h-full transition-[width] duration-75 ease-out"
              style={{
                width: `${progress}%`,
                backgroundImage:
                  'linear-gradient(90deg, var(--border-strong) 0%, var(--text-primary) 75%, var(--accent) 100%)',
              }}
            />
          </div>

          <div className="mt-3 flex items-center justify-between gap-4 font-mono text-[10.5px]">
            <span className="inline-flex items-center gap-2 text-fg-secondary">
              <span className="text-accent">&gt;</span>
              <span>{getStatusLine(progress)}</span>
            </span>
            <span className="shrink-0 tabular-nums text-fg-muted">
              [{progress === 100 ? 'OK' : `${formattedPct}/100`}]
            </span>
          </div>
        </motion.div>
      </div>

      {/* Bottom hint */}
      <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.12em] text-fg-muted uppercase">
        <span>MUMBAI, IN</span>
        <span>CLICK OR ESC TO SKIP</span>
      </div>
    </motion.div>
  );
}
