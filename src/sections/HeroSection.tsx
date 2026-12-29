import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Terminal } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { useCopyToClipboard } from '../hooks/useCopyToClipboard';
import type { Theme } from '../types';
import { IllustratedRoom } from '../components/ui/IllustratedRoom';
import { TerminalModal } from '../components/ui/TerminalModal';

interface HeroSectionProps {
  theme: Theme;
  onToggleTheme?: () => void;
}

function formatMumbaiTime(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: PROFILE.timezone,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '';
  }
}

export function HeroSection({ theme, onToggleTheme }: HeroSectionProps) {
  const [time, setTime] = useState(formatMumbaiTime);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const { copied, copy } = useCopyToClipboard();

  useEffect(() => {
    const id = window.setInterval(() => setTime(formatMumbaiTime()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const openAlfred = () => {
    window.dispatchEvent(new Event('open-alfred-chat'));
  };

  return (
    <section
      aria-label="Introduction"
      className="relative flex min-h-[calc(100svh-56px)] items-center border-b border-border-main py-8 lg:py-10"
    >
      <div className="container-deck">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left side kept exactly as before */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              {/* Status Line (teal = status) */}
              <div className="mb-6 inline-flex items-center gap-2.5 border border-[var(--teal-border)] bg-status-soft px-3 py-1.5 font-mono text-[11px] tracking-[0.1em] uppercase">
                <span className="h-1.5 w-1.5 bg-status" />
                <span className="font-medium text-status">SYS_ONLINE</span>
                <span className="text-border-strong">|</span>
                <span className="text-accent">BACKEND · CLOUD · DEVOPS</span>
              </div>

              {/* Display Name */}
              <h1 className="text-[46px] leading-[0.95] font-bold tracking-[-0.04em] text-fg uppercase sm:text-[62px] lg:text-[68px]">
                Sagar
                <br />
                <span className="silver-text">Jadhav</span>
                <span
                  aria-hidden="true"
                  className="animate-caret ml-2 inline-block h-[0.72em] w-[0.22em] translate-y-[0.04em] bg-accent"
                />
              </h1>

              {/* Short intro */}
              <p className="mt-6 max-w-[46ch] text-[16px] leading-[1.65] text-fg-secondary sm:text-[17px]">
                {PROFILE.heroIntro}
              </p>

              {/* Action Row */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollToSection('projects')}
                  className="inline-flex cursor-pointer items-center gap-2 bg-[var(--cta-bg)] px-5 py-3 font-mono text-[12px] font-semibold tracking-[0.06em] text-[var(--cta-fg)] uppercase transition-colors hover:bg-[var(--cta-hover)]"
                >
                  <Terminal className="h-3.5 w-3.5" />
                  <span>./view_systems</span>
                </button>

                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-border-strong bg-surface px-4 py-3 font-mono text-[12px] font-medium tracking-[0.06em] text-fg uppercase transition-colors hover:border-accent hover:text-accent"
                >
                  <span>Résumé</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                <div className="flex items-center border border-border-main bg-surface">
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile"
                    title="GitHub"
                    className="flex h-[42px] w-[42px] items-center justify-center border-r border-border-main text-fg-secondary transition-colors hover:bg-accent-soft hover:text-accent"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                  {PROFILE.linkedinUrl && (
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn profile"
                      title="LinkedIn"
                      className="flex h-[42px] w-[42px] items-center justify-center border-r border-border-main text-fg-secondary transition-colors hover:bg-accent-soft hover:text-accent"
                    >
                      <Linkedin className="h-4 w-4" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => void copy(PROFILE.email)}
                    aria-label={copied ? 'Email copied' : `Copy ${PROFILE.email}`}
                    title={copied ? 'Copied!' : `Copy ${PROFILE.email}`}
                    className="inline-flex h-[42px] cursor-pointer items-center gap-1.5 px-3 font-mono text-[11px] text-fg-secondary transition-colors hover:bg-accent-soft hover:text-accent"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-accent" />
                        <span className="text-accent">COPIED</span>
                      </>
                    ) : (
                      <>
                        <Mail className="h-4 w-4" />
                        <Copy className="h-3 w-3 opacity-60" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom Telemetry Strip */}
            <div className="mt-10 grid grid-cols-3 border border-border-main bg-surface font-mono">
              <div className="border-r border-border-main px-3 py-2.5">
                <p className="text-[9.5px] tracking-widest text-fg-muted uppercase">LOC</p>
                <p className="mt-0.5 truncate text-[11.5px] font-medium text-fg">MUMBAI, IN</p>
              </div>
              <div className="border-r border-border-main px-3 py-2.5">
                <p className="text-[9.5px] tracking-widest text-fg-muted uppercase">CLOCK_IST</p>
                <p className="mt-0.5 text-[11.5px] font-medium text-accent tabular-nums">
                  {time || '--:--:--'}
                </p>
              </div>
              <div className="px-3 py-2.5">
                <p className="text-[9.5px] tracking-widest text-fg-muted uppercase">TRACK</p>
                <p className="mt-0.5 text-[11px] font-medium text-fg sm:text-[11.5px]">
                  <span className="sm:hidden">VESIT · AI/DS</span>
                  <span className="hidden sm:inline">AI &amp; DS · VESIT</span>
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: Interactive Illustrated Room (drops below name on mobile) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <IllustratedRoom
              theme={theme}
              onOpenTerminal={() => setTerminalOpen(true)}
              onOpenAlfred={openAlfred}
              onScrollToProjects={() => scrollToSection('projects')}
              onScrollToBookshelf={() => scrollToSection('skills')}
            />
          </motion.div>
        </div>
      </div>

      {/* Laptop Hotspot opens the existing InteractiveTerminal with all current commands */}
      <TerminalModal
        open={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        onToggleTheme={onToggleTheme}
      />
    </section>
  );
}
