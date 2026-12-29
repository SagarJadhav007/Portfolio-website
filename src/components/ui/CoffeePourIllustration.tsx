import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import frame01 from '../../assets/pour-frames/frame-01.png';
import frame02 from '../../assets/pour-frames/frame-02.png';
import frame03 from '../../assets/pour-frames/frame-03.png';
import frame04 from '../../assets/pour-frames/frame-04.png';
import frame05 from '../../assets/pour-frames/frame-05.png';
import frame06 from '../../assets/pour-frames/frame-06.png';
import frame07 from '../../assets/pour-frames/frame-07.png';
import frame08 from '../../assets/pour-frames/frame-08.png';
import frame09 from '../../assets/pour-frames/frame-09.png';
import frame10 from '../../assets/pour-frames/frame-10.png';

const FRAMES = [
  frame01,
  frame02,
  frame03,
  frame04,
  frame05,
  frame06,
  frame07,
  frame08,
  frame09,
  frame10,
];

interface CoffeePourIllustrationProps {
  /** 0 to 100 fill level driven by message progress */
  fillPercent: number;
  /** True while actively typing / pouring */
  isPouring: boolean;
  /** True right after submitting a message */
  sent: boolean;
  /** Optional click handler so visitors can click Alfred right here to chat */
  onAlfredClick?: () => void;
}

/**
 * Boxless, transparent frame-by-frame animated butler pouring coffee (sliced from
 * the user's 12-frame sprite sheet — zero white box, zero MP4 overhead!).
 *
 * Alfred does NOT sit here permanently before you arrive: when `#contact` enters
 * view, the floating Alfred glides straight to the `[data-alfred-coffee-slot]`
 * anchor and hands off seamlessly into the pouring animation.
 */
export function CoffeePourIllustration({
  fillPercent,
  isPouring,
  sent,
  onAlfredClick,
}: CoffeePourIllustrationProps) {
  const clamped = Math.max(0, Math.min(100, fillPercent));
  const [frameIdx, setFrameIdx] = useState(0); // 0-indexed (0 = frame-01, 9 = frame-10)
  const [alfredPresent, setAlfredPresent] = useState(false);
  const timerRef = useRef<number | null>(null);

  // Listen for Alfred's arrival/departure hand-off from AlfredButler
  useEffect(() => {
    const onPresence = (e: Event) => {
      const detail = (e as CustomEvent<{ arrived: boolean }>).detail;
      setAlfredPresent(Boolean(detail?.arrived));
    };
    window.addEventListener('alfred-coffee-arrived', onPresence);
    return () => window.removeEventListener('alfred-coffee-arrived', onPresence);
  }, []);

  // Preload all 10 transparent PNGs once so frame switches have zero flicker
  useEffect(() => {
    FRAMES.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  // Frame-by-frame pouring state machine synced to typing
  useEffect(() => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }

    if (sent) {
      setFrameIdx(9); // Proudly offering the hot steaming coffee cup (frame-10)
      return;
    }

    if (isPouring) {
      // Smoothly lift & pour across frames 02 -> 08, then loop 03 -> 08 while typing
      setFrameIdx((prev) => (prev < 1 || prev > 7 ? 1 : prev));
      timerRef.current = window.setInterval(() => {
        setFrameIdx((prev) => {
          if (prev < 1) return 1;
          if (prev >= 7) return 2; // Loop active pouring frames 03..08
          return prev + 1;
        });
      }, 130);
    } else if (clamped >= 88) {
      setFrameIdx(9); // Full cup offered proudly (frame-10)
    } else if (clamped > 5) {
      setFrameIdx(8); // Pour paused with steaming cup (frame-09)
    } else {
      setFrameIdx(0); // Ready with carafe & empty cup (frame-01)
    }

    return () => {
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [isPouring, sent, clamped]);

  const statusLabel = !alfredPresent
    ? 'SUMMONING_ALFRED'
    : sent
      ? 'COFFEE_SERVED'
      : isPouring
        ? 'POURING'
        : clamped >= 88
          ? 'CUP_FULL'
          : clamped > 5
            ? `POURED ${Math.round(clamped)}%`
            : 'READY_TO_POUR';

  return (
    <div className="mx-auto flex flex-col items-center gap-2">
      {/* Open, boxless landing pad & compact centered frame-by-frame pouring stage */}
      <div
        data-alfred-coffee-slot="true"
        className="relative flex h-[168px] w-[132px] items-end justify-center select-none sm:h-[180px] sm:w-[142px]"
      >
        {/* Subtle ground shadow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-5 bottom-1 left-5 h-2.5 rounded-full bg-black/45 blur-[5px]"
        />

        {/* Waiting silhouette spot shown briefly ONLY while Alfred glides over */}
        {!alfredPresent && (
          <div className="mb-10 flex flex-col items-center gap-1.5 font-mono text-[9.5px] tracking-widest text-fg-muted uppercase">
            <span className="h-1.5 w-1.5 animate-pulse bg-[#D99559]" />
            <span>awaiting butler</span>
          </div>
        )}

        {/* Transparent sprite-frame Alfred (fades in seamlessly when Alfred arrives!) */}
        <motion.button
          type="button"
          onClick={onAlfredClick}
          title="Alfred — Click to ask a question"
          initial={{ opacity: 0 }}
          animate={{ opacity: alfredPresent ? 1 : 0, scale: alfredPresent ? 1 : 0.92 }}
          transition={{ duration: 0.2 }}
          className="relative z-10 block h-full w-full cursor-pointer bg-transparent focus:outline-none"
          style={{ filter: 'drop-shadow(0 10px 18px rgba(0, 0, 0, 0.7))' }}
        >
          {FRAMES.map((src, i) => (
            <img
              key={i}
              src={src}
              alt={i === frameIdx ? 'Alfred pouring coffee into a cup' : ''}
              aria-hidden={i !== frameIdx}
              draggable={false}
              className="pointer-events-none absolute inset-0 h-full w-full object-contain object-bottom"
              style={{ opacity: i === frameIdx ? 1 : 0 }}
            />
          ))}
        </motion.button>
      </div>

      {/* Compact minimal progress line directly underneath (no outer box) */}
      <div className="w-[152px] font-mono sm:w-[164px]">
        <div className="mb-1 flex items-center justify-between text-[10px] tracking-wider">
          <span className={isPouring || sent ? 'text-[#D99559]' : 'text-fg-secondary'}>
            {statusLabel}
          </span>
          <span className="text-fg-muted tabular-nums">{Math.round(clamped)}%</span>
        </div>
        <div className="h-[3px] w-full bg-border-main">
          <motion.div
            className="h-full bg-gradient-to-r from-[#5A2D14] via-[#B46B35] to-[#E8B17D]"
            animate={{ width: `${clamped}%` }}
            transition={{ type: 'spring', stiffness: 100, damping: 20 }}
          />
        </div>
      </div>
    </div>
  );
}
