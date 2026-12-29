import { motion, useReducedMotion } from 'framer-motion';
import type { Theme } from '../../types';

interface NoirSkylineProps {
  theme: Theme;
}

const NIGHT_WINDOWS = [
  { x: 46, y: 92, w: 3, h: 4, d: 0.2 },
  { x: 56, y: 92, w: 3, h: 4, d: 1.5 },
  { x: 118, y: 66, w: 3, h: 4, d: 0.8 },
  { x: 126, y: 78, w: 3, h: 4, d: 2.1 },
  { x: 174, y: 88, w: 3, h: 4, d: 0.4 },
  { x: 222, y: 72, w: 3, h: 4, d: 1.2 },
  { x: 232, y: 84, w: 3, h: 4, d: 2.4 },
  { x: 298, y: 54, w: 3, h: 4, d: 0.6 },
  { x: 308, y: 68, w: 3, h: 4, d: 1.8 },
  { x: 318, y: 82, w: 3, h: 4, d: 0.3 },
  { x: 378, y: 90, w: 3, h: 4, d: 1.4 },
  { x: 416, y: 76, w: 3, h: 4, d: 0.9 },
  { x: 426, y: 90, w: 3, h: 4, d: 2.2 },
  { x: 500, y: 58, w: 3, h: 4, d: 0.5 },
  { x: 510, y: 70, w: 3, h: 4, d: 1.6 },
  { x: 540, y: 34, w: 3, h: 4, d: 1.1 },
  { x: 548, y: 48, w: 3, h: 4, d: 2.3 },
  { x: 540, y: 62, w: 3, h: 4, d: 0.7 },
  { x: 608, y: 86, w: 3, h: 4, d: 1.9 },
  { x: 656, y: 68, w: 3, h: 4, d: 0.4 },
  { x: 666, y: 80, w: 3, h: 4, d: 1.3 },
  { x: 724, y: 48, w: 3, h: 4, d: 2.0 },
  { x: 734, y: 62, w: 3, h: 4, d: 0.8 },
  { x: 734, y: 78, w: 3, h: 4, d: 1.7 },
  { x: 814, y: 66, w: 3, h: 4, d: 0.3 },
  { x: 848, y: 46, w: 3, h: 4, d: 1.5 },
  { x: 856, y: 60, w: 3, h: 4, d: 2.1 },
  { x: 912, y: 82, w: 3, h: 4, d: 0.6 },
  { x: 958, y: 70, w: 3, h: 4, d: 1.4 },
  { x: 992, y: 56, w: 3, h: 4, d: 0.9 },
  { x: 1002, y: 72, w: 3, h: 4, d: 2.4 },
  { x: 1044, y: 84, w: 3, h: 4, d: 1.0 },
  { x: 1084, y: 68, w: 3, h: 4, d: 0.5 },
  { x: 1094, y: 82, w: 3, h: 4, d: 1.8 },
  { x: 1146, y: 88, w: 3, h: 4, d: 0.7 },
  { x: 1172, y: 74, w: 3, h: 4, d: 1.2 },
];

/**
 * Full-width architectural skyline resting flush above the footer — echoing the
 * hero room window:
 *   - Dark mode: twilight city silhouettes with twinkling warm amber window lights
 *   - Light mode: soft airy daylight skyline matching the morning window
 */
export function NoirSkyline({ theme }: NoirSkylineProps) {
  const prefersReducedMotion = useReducedMotion();
  const isLight = theme === 'light';
  const animateIdle = !prefersReducedMotion;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative w-full overflow-hidden pt-4"
    >
      <svg
        viewBox="0 0 1200 120"
        preserveAspectRatio="xMidYMax slice"
        className="block h-[72px] w-full sm:h-[96px]"
      >
        <defs>
          <linearGradient id="footer-horizon-glow" x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="0%"
              stopColor={isLight ? '#7EC1EC' : '#3B2E3E'}
              stopOpacity="0"
            />
            <stop
              offset="68%"
              stopColor={isLight ? '#C9DDF0' : '#3B2E3E'}
              stopOpacity={isLight ? 0.22 : 0.2}
            />
            <stop
              offset="100%"
              stopColor={isLight ? '#E6EDF5' : '#6D4433'}
              stopOpacity={isLight ? 0.3 : 0.26}
            />
          </linearGradient>
        </defs>

        {/* Subtle dusk / morning horizon wash matching hero window */}
        <rect width="1200" height="120" fill="url(#footer-horizon-glow)" />

        {/* Far skyline silhouette */}
        <path
          d="M0 120 L0 86 L42 86 L42 68 L74 68 L74 88 L112 88 L112 50 L132 50 L132 38 L142 38 L142 50 L166 50 L166 90 L214 90 L214 62 L254 62 L254 94 L292 94 L292 42 L318 42 L318 28 L330 28 L330 42 L352 42 L352 84 L398 84 L398 66 L440 66 L440 92 L494 92 L494 46 L528 46 L528 24 L544 12 L560 24 L560 46 L590 46 L590 88 L644 88 L644 58 L678 58 L678 74 L718 74 L718 36 L758 36 L758 84 L806 84 L806 54 L842 54 L842 32 L858 32 L858 54 L886 54 L886 90 L934 90 L934 62 L982 62 L982 44 L1022 44 L1022 86 L1068 86 L1068 58 L1116 58 L1116 78 L1162 78 L1162 64 L1200 64 L1200 120 Z"
          fill={isLight ? '#BAC8D6' : '#10141E'}
        />

        {/* Near skyline silhouette */}
        <path
          d="M0 120 L0 98 L82 98 L82 78 L124 78 L124 102 L196 102 L196 74 L238 74 L238 96 L306 96 L306 60 L348 60 L348 100 L422 100 L422 76 L466 76 L466 98 L534 98 L534 66 L582 66 L582 102 L656 102 L656 72 L702 72 L702 96 L782 96 L782 62 L826 62 L826 100 L908 100 L908 74 L956 74 L956 96 L1038 96 L1038 68 L1088 68 L1088 94 L1144 94 L1144 82 L1200 82 L1200 120 Z"
          fill={isLight ? '#9CB0C4' : '#090B11'}
        />

        {/* Twinkling warm amber building window lights at night (matches Hero window!) */}
        {!isLight &&
          NIGHT_WINDOWS.map((win, idx) => (
            <motion.rect
              key={idx}
              x={win.x}
              y={win.y}
              width={win.w}
              height={win.h}
              fill="#F2C06B"
              animate={
                animateIdle
                  ? { opacity: [0.28, 0.92, 0.4] }
                  : { opacity: 0.65 }
              }
              transition={{
                duration: 3.1 + (idx % 4) * 0.85,
                delay: win.d,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}

        {/* Soft sunlit daytime window highlights in Light Mode */}
        {isLight &&
          NIGHT_WINDOWS.filter((_, i) => i % 2 === 0).map((win, idx) => (
            <rect
              key={idx}
              x={win.x}
              y={win.y}
              width={win.w}
              height={win.h}
              fill="#FFFFFF"
              fillOpacity="0.42"
            />
          ))}
      </svg>
    </div>
  );
}
