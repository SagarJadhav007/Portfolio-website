import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, BookOpen, GitFork, Github, Star } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { SectionHeader } from '../components/ui/SectionHeader';
import type {
  ContributionDay,
  ContributionResponse,
  GitHubRepoSummary,
  GitHubUserSummary,
} from '../types';
import { formatRelativeDate } from '../utils';

interface ComputedStats {
  total: number;
  activeDays: number;
  longestStreak: number;
  currentStreak: number;
}

const MONTH_LABELS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function computeStats(days: ContributionDay[]): ComputedStats {
  let total = 0;
  let activeDays = 0;
  let longestStreak = 0;
  let running = 0;

  for (const d of days) {
    total += d.count;
    if (d.count > 0) {
      activeDays += 1;
      running += 1;
      if (running > longestStreak) longestStreak = running;
    } else {
      running = 0;
    }
  }

  let currentStreak = 0;
  for (let i = days.length - 1; i >= 0; i -= 1) {
    if (days[i].count > 0) {
      currentStreak += 1;
    } else if (i < days.length - 1) {
      break;
    }
  }

  return { total, activeDays, longestStreak, currentStreak };
}

function buildWeeks(days: ContributionDay[]) {
  if (!days.length) return { weeks: [] as Array<Array<ContributionDay | null>>, monthHeaders: [] as Array<{ label: string; col: number }> };

  const firstDay = new Date(`${days[0].date}T00:00:00`);
  const leadingBlanks = firstDay.getDay();
  const padded: Array<ContributionDay | null> = [
    ...Array.from({ length: leadingBlanks }, () => null),
    ...days,
  ];

  const weeks: Array<Array<ContributionDay | null>> = [];
  for (let i = 0; i < padded.length; i += 7) {
    weeks.push(padded.slice(i, i + 7));
  }

  const monthHeaders: Array<{ label: string; col: number }> = [];
  let lastMonth = -1;
  weeks.forEach((week, col) => {
    const firstValid = week.find(Boolean);
    if (!firstValid) return;
    const month = new Date(`${firstValid.date}T00:00:00`).getMonth();
    if (month !== lastMonth) {
      const prev = monthHeaders[monthHeaders.length - 1];
      if (!prev) {
        monthHeaders.push({ label: MONTH_LABELS[month], col });
      } else if (prev.col === 0 && col <= 2) {
        monthHeaders[monthHeaders.length - 1] = { label: MONTH_LABELS[month], col };
      } else if (col - prev.col >= 3) {
        monthHeaders.push({ label: MONTH_LABELS[month], col });
      }
      lastMonth = month;
    }
  });

  return { weeks, monthHeaders };
}

const LEVEL_COLORS: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: 'var(--contrib-0)',
  1: 'var(--contrib-1)',
  2: 'var(--contrib-2)',
  3: 'var(--contrib-3)',
  4: 'var(--contrib-4)',
};

export function GitHubActivitySection() {
  const [contributions, setContributions] = useState<ContributionDay[]>([]);
  const [contribError, setContribError] = useState(false);
  const [contribLoading, setContribLoading] = useState(true);

  const [user, setUser] = useState<GitHubUserSummary | null>(null);
  const [repos, setRepos] = useState<GitHubRepoSummary[]>([]);
  const [repoError, setRepoError] = useState(false);

  const [hovered, setHovered] = useState<ContributionDay | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const username = PROFILE.githubUsername;

    async function loadContributions() {
      try {
        setContribLoading(true);
        const res = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`,
          { signal: controller.signal },
        );
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = (await res.json()) as ContributionResponse;
        if (!Array.isArray(data.contributions)) throw new Error('Malformed response');
        setContributions(data.contributions);
        setContribError(false);
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          setContribError(true);
        }
      } finally {
        setContribLoading(false);
      }
    }

    async function loadGitHubProfile() {
      try {
        const [uRes, rRes] = await Promise.all([
          fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
            signal: controller.signal,
          }),
          fetch(
            `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`,
            { signal: controller.signal },
          ),
        ]);
        if (uRes.ok) {
          setUser((await uRes.json()) as GitHubUserSummary);
        }
        if (rRes.ok) {
          const allRepos = (await rRes.json()) as GitHubRepoSummary[];
          const curated = allRepos
            .filter((r) => !r.fork && r.name.toLowerCase() !== username.toLowerCase())
            .slice(0, 4);
          setRepos(curated);
        } else {
          setRepoError(true);
        }
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          setRepoError(true);
        }
      }
    }

    void loadContributions();
    void loadGitHubProfile();

    return () => controller.abort();
  }, []);

  const stats = useMemo(() => computeStats(contributions), [contributions]);
  const { weeks, monthHeaders } = useMemo(() => buildWeeks(contributions), [contributions]);

  return (
    <section
      id="github"
      className="flex min-h-[calc(100svh-56px)] scroll-mt-14 items-center border-b border-border-main py-8 sm:py-10"
    >
      <div className="container-deck">
        <SectionHeader
          command="05 // COMMIT_TELEMETRY"
          title="GitHub Activity"
          rightSlot={
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-border-main bg-surface px-3 py-1.5 font-mono text-[11px] text-fg-secondary transition-colors hover:border-accent hover:text-accent"
            >
              <Github className="h-3.5 w-3.5" />
              <span>@{PROFILE.githubUsername}</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
          }
        />

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="hud-corners border border-border-main bg-surface"
        >
          {/* Top Header Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-main bg-surface-elevated px-4 py-2.5 font-mono text-[11px]">
            <span className="text-fg-secondary">
              {hovered
                ? `EVENT: ${hovered.count} commit${hovered.count === 1 ? '' : 's'} // ${hovered.date}`
                : 'STREAM: LAST_12_MONTHS // PUBLIC_CONTRIBUTIONS'}
            </span>
            <div className="flex items-center gap-1 text-[10px] text-fg-muted">
              <span>LOW</span>
              {([0, 1, 2, 3, 4] as const).map((lvl) => (
                <span
                  key={lvl}
                  className="h-2.5 w-2.5"
                  style={{ backgroundColor: LEVEL_COLORS[lvl] }}
                />
              ))}
              <span>HIGH</span>
            </div>
          </div>

          <div className="p-3.5 sm:p-4">
            {contribLoading ? (
              <div className="space-y-2 py-4" aria-label="Loading GitHub contribution graph">
                <div className="h-[112px] w-full animate-pulse bg-surface-elevated" />
              </div>
            ) : contribError || weeks.length === 0 ? (
              <div className="border border-dashed border-border-main bg-bg/50 px-4 py-8 text-center font-mono">
                <p className="text-[12.5px] text-fg-secondary">
                  LIVE CONTRIBUTION TELEMETRY UNAVAILABLE.
                </p>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 text-[11.5px] text-accent hover:underline"
                >
                  OPEN GITHUB PROFILE
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            ) : (
              <div className="no-scrollbar overflow-x-auto pb-1">
                <div className="min-w-[700px]">
                  <div className="relative mb-1.5 ml-8 h-3.5">
                    {monthHeaders.map((m) => (
                      <span
                        key={`${m.label}-${m.col}`}
                        style={{ left: `${(m.col / weeks.length) * 100}%` }}
                        className="absolute font-mono text-[10px] text-fg-muted uppercase"
                      >
                        {m.label}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    <div className="flex w-6 shrink-0 flex-col justify-between py-0.5 font-mono text-[9.5px] text-fg-muted uppercase">
                      <span>Mon</span>
                      <span>Wed</span>
                      <span>Fri</span>
                    </div>
                    <div className="grid flex-1 grid-flow-col gap-[3px]">
                      {weeks.map((week, wIdx) => (
                        <div key={wIdx} className="flex flex-col gap-[3px]">
                          {week.map((day, dIdx) =>
                            day ? (
                              <button
                                key={day.date}
                                type="button"
                                aria-label={`${day.count} contributions on ${day.date}`}
                                onMouseEnter={() => setHovered(day)}
                                onFocus={() => setHovered(day)}
                                onMouseLeave={() => setHovered(null)}
                                onBlur={() => setHovered(null)}
                                style={{ backgroundColor: LEVEL_COLORS[day.level] }}
                                className="aspect-square w-full min-w-[10px] transition-transform duration-100 hover:scale-125 focus:scale-125 focus:outline-none"
                              />
                            ) : (
                              <span
                                key={`blank-${wIdx}-${dIdx}`}
                                className="aspect-square w-full min-w-[10px]"
                              />
                            ),
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Hairline Telemetry Stats Strip */}
          {!contribLoading && !contribError && weeks.length > 0 && (
            <div className="grid grid-cols-2 border-t border-border-main bg-bg/60 font-mono sm:grid-cols-5">
              {[
                { label: 'CONTRIBUTIONS', value: String(stats.total) },
                { label: 'ACTIVE_DAYS', value: String(stats.activeDays) },
                { label: 'LONGEST_STREAK', value: `${stats.longestStreak}D` },
                { label: 'CURRENT_STREAK', value: `${stats.currentStreak}D` },
                {
                  label: 'PUBLIC_REPOS',
                  value: user ? String(user.public_repos) : '--',
                },
              ].map((stat, i) => (
                <div
                  key={stat.label}
                  className={`px-4 py-3 ${i < 4 ? 'border-b border-r border-border-main sm:border-b-0' : ''}`}
                >
                  <p className="text-[9.5px] tracking-widest text-fg-muted">{stat.label}</p>
                  <p className="mt-0.5 text-[18px] font-semibold text-accent tabular-nums">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Live Repos Grid */}
        {!repoError && repos.length > 0 && (
          <div className="mt-3 grid grid-cols-1 gap-px border border-border-main bg-border-main sm:grid-cols-2 lg:grid-cols-4">
            {repos.map((repo) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between bg-surface p-3 transition-colors hover:bg-surface-elevated"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex min-w-0 items-center gap-1.5 font-mono text-[12px] font-medium text-fg group-hover:text-accent">
                      <BookOpen className="h-3.5 w-3.5 shrink-0 text-fg-muted group-hover:text-accent" />
                      <span className="truncate">{repo.name}</span>
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-fg-muted opacity-0 transition-opacity group-hover:opacity-100 group-hover:text-accent" />
                  </div>
                  {repo.description && (
                    <p className="mt-2 line-clamp-2 text-[12.5px] leading-relaxed text-fg-secondary">
                      {repo.description}
                    </p>
                  )}
                </div>

                <div className="mt-4 flex items-center gap-3 font-mono text-[10px] text-fg-muted">
                  {repo.language && (
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 bg-accent" />
                      {repo.language}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1">
                    <Star className="h-3 w-3" />
                    {repo.stargazers_count}
                  </span>
                  {repo.forks_count > 0 && (
                    <span className="inline-flex items-center gap-1">
                      <GitFork className="h-3 w-3" />
                      {repo.forks_count}
                    </span>
                  )}
                  <span className="ml-auto uppercase">{formatRelativeDate(repo.updated_at)}</span>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
