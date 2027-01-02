import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import type { Theme } from '../../types';
import { cn } from '../../utils';

interface PullChainToggleProps {
  theme: Theme;
  onToggle: (origin?: { x: number; y: number }) => void;
  /** Hides cleanly when mobile menu drawer is expanded */
  hidden?: boolean;
}

/**
 * Butter-smooth GPU-composited swinging pull-chain theme switch hanging from
 * the bottom-right edge of the navbar.
 *
 * Uses pure CSS transform keyframes (`translate3d` / `rotate`) over a static
 * cached SVG layer instead of JS-driven Framer Motion SVG animations so it
 * stays locked at 60–120 FPS even while scrolling or moving Alfred.
 */
export function PullChainToggle({
  theme,
  onToggle,
  hidden = false,
}: PullChainToggleProps) {
  const prefersReducedMotion = useReducedMotion();
  const isDark = theme === 'dark';
  const [hovered, setHovered] = useState(false);
  const [pullTick, setPullTick] = useState(0);
  const toggleTimerRef = useRef<number | null>(null);
  const bobRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    return () => {
      if (toggleTimerRef.current) window.clearTimeout(toggleTimerRef.current);
    };
  }, []);

  const handlePull = () => {
    const getOrigin = () => {
      const rect = bobRef.current?.getBoundingClientRect();
      if (!rect) return undefined;
      return {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height * 0.82,
      };
    };

    if (prefersReducedMotion) {
      onToggle(getOrigin());
      return;
    }

    // Re-trigger pure CSS yank & recoil cleanly even on rapid pulls
    if (toggleTimerRef.current) window.clearTimeout(toggleTimerRef.current);

    setPullTick((n) => n + 1);

    // Click flips theme right as the plummet hits full extension (~120ms)
    toggleTimerRef.current = window.setTimeout(() => {
      onToggle(getOrigin());
    }, 120);
  };

  if (hidden) return null;

  // Theme-native monochrome metallic tones + moonlight accent (matches index.css)
  const cordColor = isDark ? '#707B8C' : '#647082';
  const beadFill = isDark ? '#C7CFD9' : '#3B4554';
  const beadStroke = isDark ? '#3B424F' : '#94A0B0';
  const bodyL = isDark ? '#F0F3F7' : '#3A4556';
  const bodyM = isDark ? '#B9C2CE' : '#1A212C';
  const bodyR = isDark ? '#5F6877' : '#090C12';
  const capFill = isDark ? '#2A303A' : '#434F61';
  const knurlColor = isDark ? 'rgba(12, 14, 18, 0.34)' : 'rgba(255, 255, 255, 0.22)';
  const accentColor = isDark ? '#8FB4D9' : '#1D4E89';
  const strokeDefault = isDark ? '#414957' : '#141922';

  return (
    <div className="pointer-events-none absolute top-full right-3 z-50 flex flex-col items-center sm:right-6 md:right-8">
      {/* Sharp architectural mount bracket flush against navbar bottom border */}
      <div
        aria-hidden="true"
        className="relative z-10 flex h-[8px] w-[18px] items-center justify-center border-x border-b border-border-strong bg-surface-elevated"
      >
        <span
          className="h-[3px] w-[6px]"
          style={{ backgroundColor: isDark ? '#5F6877' : '#647082' }}
        />
      </div>

      {/* Clipped viewport keeps the extra upper cord tucked neatly under the bracket */}
      <div className="relative overflow-x-visible">
        {/* Outer idle sway wrapper (never remounts — zero angle jump!) */}
        <div
          className={cn(
            'relative flex flex-col items-center',
            !prefersReducedMotion && 'chain-swing-idle',
          )}
        >
          {/* Inner damped kick wrapper triggered on pull */}
          <div
            key={pullTick > 0 ? `kick-${pullTick}` : 'rest-kick'}
            style={{ transformOrigin: '50% 0%' }}
            className={cn(
              'relative flex flex-col items-center',
              !prefersReducedMotion && pullTick > 0 && 'chain-swing-kick',
            )}
          >
            <button
              type="button"
              onClick={handlePull}
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
              onFocus={() => setHovered(true)}
              onBlur={() => setHovered(false)}
              aria-label={`Pull chain to switch to ${isDark ? 'light' : 'dark'} mode`}
              title={`Pull for ${isDark ? 'light' : 'dark'} mode`}
              className="group pointer-events-auto relative flex cursor-grab flex-col items-center px-3 pb-3 focus-visible:outline-none active:cursor-grabbing"
            >
            {/* Pulled vertical wrapper (pure GPU translate3d) */}
            <div
              key={pullTick > 0 ? `pull-${pullTick}` : 'rest'}
              className={cn(
                'flex flex-col items-center',
                !prefersReducedMotion && pullTick > 0 && 'chain-pull-active',
              )}
            >
              {/* Static SVG texture cached once on GPU for silky 60–120 FPS transforms */}
              <svg
                ref={bobRef}
                width="34"
                height="118"
                viewBox="0 0 34 118"
                className="-mt-[2px] block overflow-visible"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="plummet-metal-grad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor={bodyM} />
                    <stop offset="28%" stopColor={bodyL} />
                    <stop offset="68%" stopColor={bodyM} />
                    <stop offset="100%" stopColor={bodyR} />
                  </linearGradient>
                  <radialGradient id="plummet-moon-glow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor={accentColor} stopOpacity="0.3" />
                    <stop offset="100%" stopColor={accentColor} stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Extra upper cord keeps chain seamlessly attached during pull */}
                <line
                  x1="17"
                  y1="-26"
                  x2="17"
                  y2="72"
                  stroke={cordColor}
                  strokeWidth="1.8"
                />

                {/* Machined metallic chain beads */}
                {[6, 15, 24, 33, 42, 51, 60, 69].map((by) => (
                  <circle
                    key={by}
                    cx="17"
                    cy={by}
                    r="2.1"
                    fill={beadFill}
                    stroke={beadStroke}
                    strokeWidth="0.6"
                  />
                ))}

                {/* Soft static moonlight halo in dark mode (composited with the SVG layer) */}
                {isDark && (
                  <ellipse
                    cx="17"
                    cy="92"
                    rx="16"
                    ry="20"
                    fill="url(#plummet-moon-glow)"
                    opacity={hovered ? 0.95 : 0.6}
                  />
                )}

                {/* Collar ferrule joining chain to weight */}
                <rect
                  x="13.2"
                  y="70.5"
                  width="7.6"
                  height="4.5"
                  fill={capFill}
                  stroke={hovered ? accentColor : strokeDefault}
                  strokeWidth="0.9"
                />

                {/* Tapered beveled machined plummet weight */}
                <polygon
                  points="12,75 22,75 25,80.5 25,103.5 17,111.5 9,103.5 9,80.5"
                  fill="url(#plummet-metal-grad)"
                  stroke={hovered ? accentColor : strokeDefault}
                  strokeWidth={hovered ? '1.3' : '1.05'}
                  strokeLinejoin="miter"
                />

                {/* Fine horizontal knurl grip lines */}
                <line x1="9.6" y1="84" x2="24.4" y2="84" stroke={knurlColor} strokeWidth="0.9" />
                <line x1="9.6" y1="87.5" x2="24.4" y2="87.5" stroke={knurlColor} strokeWidth="0.9" />
                <line x1="9.6" y1="91" x2="24.4" y2="91" stroke={knurlColor} strokeWidth="0.9" />
                <line x1="9.6" y1="94.5" x2="24.4" y2="94.5" stroke={knurlColor} strokeWidth="0.9" />
                <line x1="9.6" y1="98" x2="24.4" y2="98" stroke={knurlColor} strokeWidth="0.9" />

                {/* Subtle vertical edge chamfer highlight */}
                <line
                  x1="12.6"
                  y1="76.5"
                  x2="12.6"
                  y2="103"
                  stroke="#FFFFFF"
                  strokeOpacity={isDark ? '0.42' : '0.2'}
                  strokeWidth="1.1"
                />

                {/* Moonlight LED status slit near base of plummet */}
                <rect
                  x="13.5"
                  y="101.5"
                  width="7"
                  height="2.4"
                  fill={accentColor}
                  className={cn(!prefersReducedMotion && !hovered && 'chain-slit-glow')}
                />
              </svg>
            </div>

            {/* Compact left-side architectural tooltip on hover/focus */}
            <span
              className={cn(
                'pointer-events-none absolute top-[82px] right-full mr-1.5 whitespace-nowrap border border-border-main bg-surface/95 px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-fg-secondary uppercase shadow-sm backdrop-blur-sm transition-all duration-150',
                hovered ? 'translate-x-0 opacity-100' : 'translate-x-1 opacity-0',
                'group-focus-visible:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:border-accent group-focus-visible:text-accent',
              )}
            >
              {isDark ? 'PULL · LIGHT' : 'PULL · DARK'}
            </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
