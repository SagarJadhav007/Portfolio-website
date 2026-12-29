import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight, MessageSquare, Send, X } from 'lucide-react';
import { SECTION_PROMPTS } from '../../data/butlerKnowledge';
import { queryButler, type ButlerResponse } from '../../services/butlerRag';
import { AlfredFigure } from './AlfredFigure';
import { cn } from '../../utils';

interface ChatMessage {
  id: number;
  role: 'butler' | 'user';
  text: string;
  sources?: ButlerResponse['sources'];
  mode?: ButlerResponse['mode'];
}

interface AlfredButlerProps {
  enabled: boolean;
}

type DockMode = 'follow' | 'section' | 'jenkins' | 'contact';

interface DockState {
  mode: DockMode;
  id: string;
  x: number;
  y: number;
}

/**
 * Evaluates where Alfred should currently be:
 * 1. If `#contact` is prominently in view -> Alfred glides straight into the
 *    Contact coffee spot and hands off to the 10-frame pouring animation!
 * 2. If `#skills` is prominently in view & the Jenkins tile is visible -> Alfred
 *    glides straight into `[data-alfred-jenkins-slot]` and STAYS as the Jenkins icon!
 * 3. If another section's top is in the perch band -> docks cleanly at top-right
 *    with the contextual dialogue bubble opening to the left.
 * 4. Otherwise -> smoothly follows the user's cursor!
 */
function evaluateTarget(pathname: string): DockState | null {
  const vw = window.innerWidth;
  const vh = window.innerHeight;

  if (pathname.startsWith('/projects/')) {
    const slug = pathname.replace('/projects/', '').split('/')[0];
    const key = `project:${slug}`;
    const header = document.querySelector('main header');
    if (header && SECTION_PROMPTS[key]) {
      const rect = header.getBoundingClientRect();
      if (rect.top >= -38 && rect.top <= 240) {
        return {
          mode: 'section',
          id: key,
          x: Math.max(16, Math.min(rect.right, vw - 16) - 58),
          y: Math.max(68, rect.top + 8),
        };
      }
    }
    return null;
  }

  // 1. Contact coffee hand-off: Alfred goes there to pour coffee!
  const contactEl = document.getElementById('contact');
  if (contactEl) {
    const cRect = contactEl.getBoundingClientRect();
    if (cRect.top < vh * 0.62 && cRect.bottom > 120) {
      const slot = contactEl.querySelector('[data-alfred-coffee-slot="true"]');
      const sRect = slot?.getBoundingClientRect();
      return {
        mode: 'contact',
        id: 'contact',
        x: sRect ? sRect.left + sRect.width / 2 - 26 : vw * 0.22,
        y: sRect ? sRect.top + sRect.height / 2 - 34 : vh * 0.6,
      };
    }
  }

  // 2. Tech Stack: Alfred stays RIGHT INSIDE the Jenkins tile ONLY when it's visible!
  const skillsEl = document.getElementById('skills');
  if (skillsEl) {
    const sRect = skillsEl.getBoundingClientRect();
    if (sRect.top < vh * 0.5 && sRect.bottom > vh * 0.35) {
      const jenkinsSlot = skillsEl.querySelector('[data-alfred-jenkins-slot="true"]');
      if (jenkinsSlot) {
        const jRect = jenkinsSlot.getBoundingClientRect();
        if (jRect.width > 0 && jRect.height > 0 && jRect.top > 48 && jRect.bottom < vh - 24) {
          return {
            mode: 'jenkins',
            id: 'skills',
            x: jRect.left + jRect.width / 2 - 14,
            y: jRect.top + jRect.height / 2 - 18,
          };
        }
      }
      // Jenkins tile is filtered out in the current tab — return null so Alfred smoothly follows cursor!
      return null;
    }
  }

  // 3. Normal section-top perch
  const sections = Array.from(document.querySelectorAll('section[id]'));
  let best: { id: string; x: number; y: number; dist: number } | null = null;
  for (const sec of sections) {
    const id = sec.getAttribute('id') ?? '';
    if (!id || id === 'contact' || id === 'skills' || !SECTION_PROMPTS[id]) continue;
    const rect = sec.getBoundingClientRect();
    if (rect.top >= 42 && rect.top <= 240) {
      const inner = sec.querySelector('.container-deck') ?? sec;
      const innerRect = inner.getBoundingClientRect();
      const dist = Math.abs(rect.top - 110);
      if (!best || dist < best.dist) {
        best = {
          id,
          x: Math.max(16, Math.min(innerRect.right - 56, vw - 68)),
          y: Math.max(68, rect.top + 46),
          dist,
        };
      }
    }
  }

  return best ? { mode: 'section', id: best.id, x: best.x, y: best.y } : null;
}

export function AlfredButler({ enabled }: AlfredButlerProps) {
  const location = useLocation();
  const navigate = useNavigate();

  const [isTouch, setIsTouch] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [dock, setDock] = useState<DockState | null>(null);
  const [coffeeArrived, setCoffeeArrived] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [dismissedBubbleFor, setDismissedBubbleFor] = useState<string | null>(null);

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState('');
  const [loading, setLoading] = useState(false);
  const [engineMode, setEngineMode] = useState<'local-kb' | 'rag-api'>(
    import.meta.env.VITE_BUTLER_API_URL ? 'rag-api' : 'local-kb',
  );

  const msgIdRef = useRef(1);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const lastPointerRef = useRef<{ x: number; y: number } | null>(null);
  const dockRef = useRef<DockState | null>(null);
  const arriveTimerRef = useRef<number | null>(null);

  const targetX = useMotionValue(typeof window !== 'undefined' ? window.innerWidth - 96 : 800);
  const targetY = useMotionValue(typeof window !== 'undefined' ? window.innerHeight - 96 : 500);
  const springX = useSpring(targetX, { stiffness: 155, damping: 24, mass: 0.65 });
  const springY = useSpring(targetY, { stiffness: 155, damping: 24, mass: 0.65 });

  useEffect(() => {
    const mq = window.matchMedia('(pointer: coarse)');
    const update = () => setIsTouch(mq.matches || window.innerWidth < 768);
    update();
    mq.addEventListener?.('change', update);
    window.addEventListener('resize', update);
    return () => {
      mq.removeEventListener?.('change', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  // Broadcast whether Alfred currently occupies the Jenkins tile slot
  useEffect(() => {
    const occupied = Boolean(enabled && !isTouch && !chatOpen && dock?.mode === 'jenkins');
    window.dispatchEvent(
      new CustomEvent('alfred-jenkins-occupied', { detail: { occupied } }),
    );
  }, [enabled, isTouch, chatOpen, dock]);

  // Broadcast arrival/departure to the Contact coffee pour scene
  useEffect(() => {
    if (arriveTimerRef.current) {
      window.clearTimeout(arriveTimerRef.current);
      arriveTimerRef.current = null;
    }

    if (!enabled) {
      setCoffeeArrived(false);
      window.dispatchEvent(new CustomEvent('alfred-coffee-arrived', { detail: { arrived: false } }));
      return;
    }

    if (isTouch) {
      // On touch/mobile, show Alfred right inside Contact immediately
      setCoffeeArrived(true);
      window.dispatchEvent(new CustomEvent('alfred-coffee-arrived', { detail: { arrived: true } }));
      return;
    }

    if (dock?.mode === 'contact') {
      // Let Alfred visibly glide over to the Contact spot, THEN switch to the pouring animation!
      arriveTimerRef.current = window.setTimeout(() => {
        setCoffeeArrived(true);
        window.dispatchEvent(new CustomEvent('alfred-coffee-arrived', { detail: { arrived: true } }));
      }, 360);
    } else {
      setCoffeeArrived(false);
      window.dispatchEvent(new CustomEvent('alfred-coffee-arrived', { detail: { arrived: false } }));
    }

    return () => {
      if (arriveTimerRef.current) window.clearTimeout(arriveTimerRef.current);
    };
  }, [dock?.mode, enabled, isTouch]);

  // Allow Contact Alfred click to open the chat drawer
  const openChatRef = useRef<(() => void) | null>(null);
  useEffect(() => {
    const handler = () => openChatRef.current?.();
    window.addEventListener('open-alfred-chat', handler);
    return () => window.removeEventListener('open-alfred-chat', handler);
  }, []);

  const syncDock = useCallback(() => {
    if (isTouch) {
      dockRef.current = null;
      setDock(null);
      return;
    }
    if (chatOpen || !enabled) return;

    const next = evaluateTarget(location.pathname);
    dockRef.current = next;
    setDock(next);

    if (next) {
      setActiveSection(next.id);
      setHasInteracted(true);
      targetX.set(next.x);
      targetY.set(next.y);
    } else if (lastPointerRef.current) {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      targetX.set(Math.min(Math.max(16, lastPointerRef.current.x + 24), vw - 68));
      targetY.set(Math.min(Math.max(68, lastPointerRef.current.y + 18), vh - 76));
    }
  }, [chatOpen, enabled, isTouch, location.pathname, targetX, targetY]);

  useEffect(() => {
    setDismissedBubbleFor(null);
    if (location.pathname.startsWith('/projects/')) {
      const slug = location.pathname.replace('/projects/', '').split('/')[0];
      const key = `project:${slug}`;
      if (SECTION_PROMPTS[key]) setActiveSection(key);
    } else {
      setActiveSection('hero');
    }
  }, [location.pathname]);

  useEffect(() => {
    if (chatOpen) return;
    const t = window.setTimeout(syncDock, 120);
    return () => window.clearTimeout(t);
  }, [location.pathname, chatOpen, syncDock]);

  useEffect(() => {
    if (!enabled || isTouch || chatOpen) return;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      lastPointerRef.current = { x: e.clientX, y: e.clientY };
      setHasInteracted(true);

      if (dockRef.current) return;

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      targetX.set(Math.min(Math.max(16, e.clientX + 24), vw - 68));
      targetY.set(Math.min(Math.max(68, e.clientY + 18), vh - 76));
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', syncDock, { passive: true });
    window.addEventListener('resize', syncDock);
    window.addEventListener('alfred-resync-dock', syncDock);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', syncDock);
      window.removeEventListener('resize', syncDock);
      window.removeEventListener('alfred-resync-dock', syncDock);
    };
  }, [enabled, isTouch, chatOpen, syncDock, targetX, targetY]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading, chatOpen]);

  useEffect(() => {
    if (!chatOpen) return;
    const id = window.setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 80);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setChatOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener('keydown', onKey);
    };
  }, [chatOpen]);

  const currentPrompt = SECTION_PROMPTS[activeSection] ?? SECTION_PROMPTS.hero;

  const openChat = useCallback(() => {
    setChatOpen(true);
    setMessages((prev) => {
      if (prev.length > 0) return prev;
      return [
        {
          id: msgIdRef.current++,
          role: 'butler',
          text: `${currentPrompt.dialogue} Ask anything about Mr. Jadhav’s projects, architecture decisions, or stack.`,
          mode: engineMode,
        },
      ];
    });
  }, [currentPrompt.dialogue, engineMode]);

  useEffect(() => {
    openChatRef.current = openChat;
  }, [openChat]);

  const sendMessage = useCallback(
    async (text: string) => {
      const cleaned = text.trim();
      if (!cleaned || loading) return;

      setMessages((prev) => [
        ...prev,
        { id: msgIdRef.current++, role: 'user', text: cleaned },
      ]);
      setDraft('');
      setLoading(true);

      const res = await queryButler({ query: cleaned, activeSection });
      setEngineMode(res.mode);
      setMessages((prev) => [
        ...prev,
        {
          id: msgIdRef.current++,
          role: 'butler',
          text: res.reply,
          sources: res.sources,
          mode: res.mode,
        },
      ]);
      setLoading(false);
    },
    [activeSection, loading],
  );

  if (!enabled) return null;

  const hideFloatingForCoffee = dock?.mode === 'contact' && coffeeArrived;
  const isJenkinsMode = dock?.mode === 'jenkins';
  const showBubble =
    !isTouch &&
    !chatOpen &&
    dock !== null &&
    dock.mode === 'section' &&
    dismissedBubbleFor !== dock.id;

  return (
    <>
      {/* Desktop Circle-Free Jenkins Butler */}
      <AnimatePresence>
        {!isTouch &&
          !chatOpen &&
          !hideFloatingForCoffee &&
          (hasInteracted || dock !== null) && (
            <motion.div
              key="floating-alfred"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.16 }}
              style={{ x: springX, y: springY }}
              className="pointer-events-none fixed top-0 left-0 z-40"
            >
              <div className="relative">
                <motion.button
                  type="button"
                  onClick={openChat}
                  aria-label="Open Alfred AI butler chat"
                  title={
                    isJenkinsMode
                      ? 'Alfred serving as Jenkins — Click to chat about the stack'
                      : dock
                        ? `Alfred — Click to ask about ${currentPrompt.label}`
                        : 'Alfred — Click to chat'
                  }
                  animate={{ scale: isJenkinsMode ? 0.56 : 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                  className={cn(
                    'pointer-events-auto group flex origin-top-left cursor-pointer items-center justify-center bg-transparent focus:outline-none',
                    !dock && 'animate-butler-float',
                  )}
                  style={{
                    filter: 'drop-shadow(0 8px 14px rgba(0, 0, 0, 0.72))',
                  }}
                >
                  <AlfredFigure className="h-[60px] w-auto" pose="idle" />
                </motion.button>

                {/* Section-Top Dialogue Bubble (opens cleanly to the LEFT) */}
                <AnimatePresence>
                  {showBubble && (
                    <motion.div
                      key={dock.id}
                      initial={{ opacity: 0, x: 8, scale: 0.96 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      exit={{ opacity: 0, x: 6, scale: 0.96 }}
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="hud-corners pointer-events-auto absolute top-0 right-[58px] w-[262px] border border-border-strong bg-surface-elevated/95 p-3 backdrop-blur-md shadow-[0_14px_34px_rgba(0,0,0,0.75)]"
                    >
                      <div className="mb-1.5 flex items-center justify-between gap-2 font-mono text-[9.5px] tracking-[0.12em] uppercase">
                        <span className="text-accent">ALFRED // {currentPrompt.label}</span>
                        <button
                          type="button"
                          aria-label="Dismiss dialogue"
                          onClick={(e) => {
                            e.stopPropagation();
                            setDismissedBubbleFor(dock.id);
                          }}
                          className="cursor-pointer text-fg-muted hover:text-fg"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                      <p className="text-[12.5px] leading-snug text-fg">
                        {currentPrompt.dialogue}
                      </p>
                      <button
                        type="button"
                        onClick={openChat}
                        className="mt-2.5 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 border border-accent/45 bg-accent-soft px-2.5 py-1.5 font-mono text-[10.5px] font-medium tracking-wider text-accent uppercase transition-colors hover:bg-[var(--cta-bg)] hover:text-[var(--cta-fg)]"
                      >
                        <MessageSquare className="h-3 w-3" />
                        <span>Ask Alfred</span>
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}
      </AnimatePresence>

      {/* Docked Mobile / Fallback Trigger */}
      {(isTouch || (!hasInteracted && dock === null)) && !chatOpen && (
        <button
          type="button"
          onClick={openChat}
          aria-label="Open Alfred AI butler"
          className="hud-corners fixed right-5 bottom-5 z-40 flex cursor-pointer items-center gap-2 border border-border-strong bg-surface-elevated/95 px-3 py-1.5 font-mono text-[11px] tracking-wider text-fg uppercase backdrop-blur-md shadow-[0_12px_28px_rgba(0,0,0,0.6)] transition-colors hover:border-accent hover:text-accent"
        >
          <AlfredFigure className="h-9 w-auto" pose="idle" />
          <span>ALFRED</span>
        </button>
      )}

      {/* Tactical Comms Chat Drawer */}
      <AnimatePresence>
        {chatOpen && (
          <motion.aside
            role="dialog"
            aria-label="Alfred AI Butler Chat"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="hud-corners fixed right-4 bottom-4 z-50 flex h-[min(520px,calc(100vh-5rem))] w-[min(400px,calc(100vw-2rem))] max-w-[calc(100vw-2rem)] flex-col border border-border-strong bg-surface-elevated shadow-[0_24px_60px_rgba(0,0,0,0.85)]"
          >
            <div className="flex items-center justify-between border-b border-border-main bg-bg px-4 py-2.5">
              <div className="flex items-center gap-2.5">
                <AlfredFigure className="h-10 w-auto" pose="idle" />
                <div>
                  <div className="flex items-center gap-2 font-mono text-[11.5px] font-semibold tracking-wider text-fg uppercase">
                    <span>Alfred</span>
                    <span className="border border-[var(--teal-border)] bg-status-soft px-1.5 py-0.5 text-[9px] font-normal text-status">
                      {engineMode === 'rag-api' ? 'RAG_LIVE' : 'LOCAL_KB'}
                    </span>
                  </div>
                  <p className="font-mono text-[10px] tracking-wider text-fg-muted uppercase">
                    CTX: {currentPrompt.label}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                aria-label="Close Alfred chat"
                className="flex h-7 w-7 cursor-pointer items-center justify-center border border-border-main bg-surface text-fg-secondary transition-colors hover:border-accent hover:text-fg"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div
              ref={scrollRef}
              className="terminal-scanlines flex-1 space-y-3 overflow-y-auto p-4 text-[13px] leading-relaxed"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={cn(
                    'flex flex-col',
                    msg.role === 'user' ? 'items-end' : 'items-start',
                  )}
                >
                  <span className="mb-1 font-mono text-[9.5px] tracking-widest text-fg-muted uppercase">
                    {msg.role === 'user' ? 'VISITOR' : 'ALFRED'}
                  </span>
                  <div
                    className={cn(
                      'max-w-[90%] whitespace-pre-wrap border px-3 py-2',
                      msg.role === 'user'
                        ? 'border-accent/40 bg-accent-soft text-fg'
                        : 'border-border-main bg-bg text-fg-secondary',
                    )}
                  >
                    <p>{msg.text}</p>
                    {msg.sources && msg.sources.length > 0 && (
                      <div className="mt-2.5 flex flex-wrap gap-1.5 border-t border-border-subtle pt-2">
                        {msg.sources.map((src, i) =>
                          src.link ? (
                            <button
                              key={`${src.title}-${i}`}
                              type="button"
                              onClick={() => {
                                setChatOpen(false);
                                navigate(src.link!.to);
                                window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
                              }}
                              className="inline-flex cursor-pointer items-center gap-1 border border-border-main bg-surface px-2 py-0.5 font-mono text-[10px] text-accent hover:border-accent"
                            >
                              <span>{src.link.label}</span>
                              <ArrowUpRight className="h-2.5 w-2.5" />
                            </button>
                          ) : src.external ? (
                            <a
                              key={`${src.title}-${i}`}
                              href={src.external.href}
                              target={src.external.href.startsWith('http') ? '_blank' : undefined}
                              rel={
                                src.external.href.startsWith('http')
                                  ? 'noopener noreferrer'
                                  : undefined
                              }
                              className="inline-flex items-center gap-1 border border-border-main bg-surface px-2 py-0.5 font-mono text-[10px] text-accent hover:border-accent"
                            >
                              <span>{src.external.label}</span>
                              <ArrowUpRight className="h-2.5 w-2.5" />
                            </a>
                          ) : null,
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex flex-col items-start">
                  <span className="mb-1 font-mono text-[9.5px] tracking-widest text-fg-muted uppercase">
                    ALFRED
                  </span>
                  <div className="border border-border-main bg-bg px-3 py-2 font-mono text-[11px] text-fg-muted">
                    retrieving context...
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-1.5 border-t border-border-subtle bg-bg/60 px-3 py-2.5">
              {currentPrompt.suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => void sendMessage(suggestion)}
                  className="cursor-pointer border border-border-main bg-surface px-2.5 py-1 text-left font-mono text-[10px] text-fg-secondary transition-colors hover:border-accent hover:text-accent"
                >
                  {suggestion}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                void sendMessage(draft);
              }}
              className="flex items-center gap-2 border-t border-border-main bg-bg px-3 py-2.5"
            >
              <input
                ref={inputRef}
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Ask about skills, FitX, SystemIQ..."
                className="w-full bg-transparent font-mono text-[12px] text-fg placeholder:text-fg-muted focus:outline-none"
              />
              <button
                type="submit"
                disabled={!draft.trim() || loading}
                aria-label="Send message to Alfred"
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center bg-[var(--cta-bg)] text-[var(--cta-fg)] transition-opacity hover:bg-[var(--cta-hover)] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
