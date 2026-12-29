import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { InteractiveTerminal } from './InteractiveTerminal';

interface TerminalModalProps {
  open: boolean;
  onClose: () => void;
  onToggleTheme?: () => void;
}

/**
 * Accessible modal overlay hosting the existing InteractiveTerminal with all
 * current commands preserved. Triggered by the Laptop hotspot in the hero room.
 */
export function TerminalModal({ open, onClose, onToggleTheme }: TerminalModalProps) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Interactive kernel terminal"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="fixed inset-0 bg-[var(--overlay-bg)] backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-[min(520px,calc(100vh-4rem))] w-full max-w-2xl flex-col"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close terminal modal"
              className="absolute -top-9 right-0 inline-flex cursor-pointer items-center gap-1.5 border border-border-strong bg-surface-elevated px-2.5 py-1 font-mono text-[10.5px] tracking-wider text-fg-secondary uppercase transition-colors hover:border-accent hover:text-fg"
            >
              <span>CLOSE [ESC]</span>
              <X className="h-3.5 w-3.5" />
            </button>
            <InteractiveTerminal onToggleTheme={onToggleTheme} />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
