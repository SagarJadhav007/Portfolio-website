import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Terminal as TerminalIcon } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { PROJECTS } from '../../data/projects';
import { SKILLS } from '../../data/skills';
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard';

interface TerminalLine {
  id: number;
  kind: 'boot' | 'cmd' | 'out' | 'accent' | 'status' | 'error' | 'muted' | 'link';
  text: string;
  href?: string;
  route?: string;
  external?: boolean;
}

interface InteractiveTerminalProps {
  onToggleTheme?: () => void;
}

const KNOWN_COMMANDS = [
  'help',
  'whoami',
  'about',
  'projects',
  'ls',
  'stack',
  'skills',
  'cat systemiq',
  'cat fitx',
  'cat pa-sabine',
  'cat docs-rca',
  'open systemiq',
  'open fitx',
  'open pa-sabine',
  'open docs-rca',
  'contact',
  'resume',
  'github',
  'uname -a',
  'theme',
  'clear',
];

const QUICK_CHIPS = ['whoami', 'projects', 'cat fitx', 'stack', 'contact'];

export function InteractiveTerminal({ onToggleTheme }: InteractiveTerminalProps) {
  const navigate = useNavigate();
  const { copy } = useCopyToClipboard();
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const nextIdRef = useRef(100);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const [lines, setLines] = useState<TerminalLine[]>([
    { id: 1, kind: 'muted', text: 'KERNEL_SHELL v2.4.0 :: node=bom-01 :: arch=x86_64' },
    { id: 2, kind: 'status', text: '[OK] mounting /home/sagar — 4 systems indexed' },
    { id: 3, kind: 'muted', text: "Type 'help' or click a chip below to explore." },
  ]);

  const append = (entries: Omit<TerminalLine, 'id'>[]) => {
    setLines((prev) => [
      ...prev.slice(-80),
      ...entries.map((entry) => {
        nextIdRef.current += 1;
        return { ...entry, id: nextIdRef.current };
      }),
    ]);
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  const execute = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    setHistory((prev) => [...prev.slice(-30), trimmed]);
    setHistoryIndex(-1);

    const lower = trimmed.toLowerCase();
    const parts = lower.split(/\s+/);
    const cmd = parts[0];
    const arg = parts.slice(1).join(' ');

    if (cmd === 'clear' || cmd === 'cls') {
      setLines([
        { id: ++nextIdRef.current, kind: 'muted', text: 'screen cleared :: type help for commands' },
      ]);
      return;
    }

    const header: Omit<TerminalLine, 'id'> = {
      kind: 'cmd',
      text: `sagar@bom-01:~$ ${trimmed}`,
    };

    if (cmd === 'help') {
      append([
        header,
        { kind: 'accent', text: 'AVAILABLE COMMANDS:' },
        { kind: 'out', text: '  whoami              identity & engineering focus' },
        { kind: 'out', text: '  about               background & education' },
        { kind: 'out', text: '  ls | projects       list deployed & active systems' },
        { kind: 'out', text: '  cat <slug>          inspect project (systemiq, fitx, pa-sabine, docs-rca)' },
        { kind: 'out', text: '  open <slug>         launch full case study page' },
        { kind: 'out', text: '  stack | skills      grouped technical registry' },
        { kind: 'out', text: '  contact             email (auto-copy) & social links' },
        { kind: 'out', text: '  github | resume     open external profile / PDF' },
        { kind: 'out', text: '  theme               toggle dark / light console mode' },
        { kind: 'out', text: '  clear               clear terminal buffer' },
      ]);
      return;
    }

    if (cmd === 'whoami') {
      append([
        header,
        { kind: 'accent', text: `${PROFILE.name} // ${PROFILE.location}` },
        { kind: 'out', text: PROFILE.education },
        { kind: 'out', text: `Focus: ${PROFILE.focusAreas.join(' · ')}` },
        { kind: 'muted', text: 'Philosophy: build from scratch, break it, inspect the logs.' },
      ]);
      return;
    }

    if (cmd === 'about') {
      append([
        header,
        ...PROFILE.aboutParagraphs.map((p) => ({ kind: 'out' as const, text: p })),
      ]);
      return;
    }

    if (cmd === 'ls' || cmd === 'projects') {
      append([
        header,
        { kind: 'muted', text: 'INDEX   SLUG        STATUS           STACK' },
        ...PROJECTS.map((p) => ({
          kind: 'link' as const,
          text: `#${p.number}    ${p.slug.padEnd(11)} ${p.status.padEnd(16)} ${p.cardTech.slice(0, 3).join(', ')}`,
          route: `/projects/${p.slug}`,
        })),
        { kind: 'muted', text: "Tip: click any row above, or run 'cat fitx' / 'open systemiq'." },
      ]);
      return;
    }

    if (cmd === 'cat' && arg) {
      const slug = arg.replace(/\.md$/i, '').replace(/^\.\//, '');
      const project = PROJECTS.find((p) => p.slug === slug);
      if (!project) {
        append([
          header,
          { kind: 'error', text: `cat: ${arg}: No such project. Try: systemiq, fitx, pa-sabine, docs-rca` },
        ]);
        return;
      }
      append([
        header,
        { kind: 'accent', text: `[${project.number}] ${project.title} — ${project.status.toUpperCase()}` },
        { kind: 'out', text: project.shortDescription },
        { kind: 'muted', text: `Stack: ${project.technologies.join(' · ')}` },
        {
          kind: 'link',
          text: `-> open /projects/${project.slug} (full architecture & decisions)`,
          route: `/projects/${project.slug}`,
        },
        ...(project.githubUrl
          ? [{ kind: 'link' as const, text: `-> repo: ${project.githubUrl}`, href: project.githubUrl, external: true }]
          : [{ kind: 'muted' as const, text: '-> repo: private / pending public release' }]),
      ]);
      return;
    }

    if (cmd === 'open' && arg) {
      const slug = arg.replace(/^\.\//, '');
      const project = PROJECTS.find((p) => p.slug === slug);
      if (!project) {
        append([
          header,
          { kind: 'error', text: `open: unknown target '${arg}'. Valid: systemiq, fitx, pa-sabine, docs-rca` },
        ]);
        return;
      }
      append([header, { kind: 'accent', text: `[OK] launching /projects/${project.slug}...` }]);
      window.setTimeout(() => navigate(`/projects/${project.slug}`), 220);
      return;
    }

    if (cmd === 'stack' || cmd === 'skills') {
      const groups = new Map<string, string[]>();
      SKILLS.forEach((s) => {
        const list = groups.get(s.category) ?? [];
        list.push(s.name);
        groups.set(s.category, list);
      });
      append([
        header,
        ...Array.from(groups.entries()).map(([cat, list]) => ({
          kind: 'out' as const,
          text: `${cat.toUpperCase().padEnd(24)} :: ${list.join(', ')}`,
        })),
      ]);
      return;
    }

    if (cmd === 'contact') {
      void copy(PROFILE.email);
      append([
        header,
        { kind: 'accent', text: `[COPIED] ${PROFILE.email}` },
        { kind: 'link', text: `-> GitHub: ${PROFILE.githubUrl}`, href: PROFILE.githubUrl, external: true },
        { kind: 'link', text: '-> Résumé: Open PDF', href: PROFILE.resumeUrl, external: true },
      ]);
      return;
    }

    if (cmd === 'github') {
      append([
        header,
        { kind: 'accent', text: `opening ${PROFILE.githubUrl}` },
      ]);
      window.open(PROFILE.githubUrl, '_blank', 'noopener,noreferrer');
      return;
    }

    if (cmd === 'resume') {
      append([
        header,
        { kind: 'accent', text: 'opening résumé PDF in new tab...' },
      ]);
      window.open(PROFILE.resumeUrl, '_blank', 'noopener,noreferrer');
      return;
    }

    if (cmd === 'theme') {
      if (onToggleTheme) onToggleTheme();
      append([
        header,
        { kind: 'accent', text: '[OK] display palette toggled' },
      ]);
      return;
    }

    if (cmd === 'uname') {
      append([
        header,
        { kind: 'out', text: 'SagarOS 1.0-mumbai x86_64 Backend/Cloud/DevOps GNU/Portfolio' },
      ]);
      return;
    }

    if (cmd === 'pwd') {
      append([header, { kind: 'out', text: '/home/sagar/portfolio' }]);
      return;
    }

    if (cmd === 'date') {
      append([header, { kind: 'out', text: new Date().toString() }]);
      return;
    }

    if (lower === 'sudo hire sagar' || cmd === 'sudo') {
      void copy(PROFILE.email);
      append([
        header,
        { kind: 'accent', text: '[GRANTED] Email copied to clipboard.' },
        { kind: 'out', text: `Reach out directly: ${PROFILE.email}` },
      ]);
      return;
    }

    if (cmd === 'exit') {
      append([
        header,
        { kind: 'muted', text: 'Nice try — shell stays online. Scroll down or press Ctrl+K.' },
      ]);
      return;
    }

    append([
      header,
      { kind: 'error', text: `sh: command not found: ${cmd}. Try 'help'.` },
    ]);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      execute(input);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx = historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIdx);
      setInput(history[nextIdx] ?? '');
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex === -1) return;
      const nextIdx = historyIndex + 1;
      if (nextIdx >= history.length) {
        setHistoryIndex(-1);
        setInput('');
      } else {
        setHistoryIndex(nextIdx);
        setInput(history[nextIdx] ?? '');
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const q = input.trim().toLowerCase();
      if (!q) return;
      const match = KNOWN_COMMANDS.find((c) => c.startsWith(q));
      if (match) setInput(match);
    }
  };

  return (
    <div
      onClick={() => inputRef.current?.focus()}
      className="hud-corners flex h-full min-h-[360px] flex-col border border-border-main bg-surface font-mono sm:min-h-[410px]"
    >
      {/* Window chrome */}
      <div className="flex items-center justify-between border-b border-border-main bg-surface-elevated px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <TerminalIcon className="h-3.5 w-3.5 text-accent" />
          <span className="text-[11px] font-medium tracking-wider text-fg uppercase">
            sagar@bom-01:~
          </span>
        </div>
        <div className="flex items-center gap-2 text-[10px] text-status">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 bg-status" />
            TTY/0
          </span>
        </div>
      </div>

      {/* Output buffer */}
      <div
        ref={scrollRef}
        className="terminal-scanlines flex-1 space-y-1.5 overflow-y-auto px-4 py-3.5 text-[12px] leading-[1.6]"
      >
        {lines.map((line) => {
          if (line.kind === 'link' && line.route) {
            return (
              <button
                key={line.id}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(line.route!);
                }}
                className="block w-full cursor-pointer whitespace-pre-wrap text-left text-accent transition-opacity hover:underline"
              >
                {line.text}
              </button>
            );
          }
          if (line.kind === 'link' && line.href) {
            return (
              <a
                key={line.id}
                href={line.href}
                target={line.external ? '_blank' : undefined}
                rel={line.external ? 'noopener noreferrer' : undefined}
                onClick={(e) => e.stopPropagation()}
                className="block whitespace-pre-wrap text-accent hover:underline"
              >
                {line.text}
              </a>
            );
          }
          const tone =
            line.kind === 'cmd'
              ? 'text-fg font-medium'
              : line.kind === 'status'
                ? 'text-status'
                : line.kind === 'accent'
                  ? 'text-accent'
                  : line.kind === 'error'
                    ? 'text-rose-400 light:text-rose-700'
                    : line.kind === 'muted'
                      ? 'text-fg-muted'
                      : 'text-fg-secondary';
          return (
            <p key={line.id} className={`whitespace-pre-wrap break-words ${tone}`}>
              {line.text}
            </p>
          );
        })}

        {/* Active prompt */}
        <div className="flex items-center gap-2 pt-1">
          <span className="shrink-0 font-semibold text-accent">$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            spellCheck={false}
            autoComplete="off"
            autoCapitalize="none"
            aria-label="Interactive terminal input"
            placeholder="type command (try: help, projects, cat fitx)"
            className="w-full bg-transparent text-[12px] text-fg caret-accent placeholder:text-fg-muted/60 focus:outline-none"
          />
        </div>
      </div>

      {/* Quick command chips */}
      <div className="flex flex-wrap items-center gap-1.5 border-t border-border-main bg-bg/70 px-3 py-2.5">
        <span className="mr-1 text-[10px] tracking-wider text-fg-muted uppercase">
          RUN:
        </span>
        {QUICK_CHIPS.map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              execute(chip);
              inputRef.current?.focus();
            }}
            className="cursor-pointer border border-border-main bg-surface px-2 py-0.5 text-[10.5px] text-fg-secondary transition-colors hover:border-accent hover:bg-accent-soft hover:text-accent"
          >
            {chip}
          </button>
        ))}
      </div>
    </div>
  );
}
