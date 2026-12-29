import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import type { Theme } from '../../types';
import { NoirSkyline } from '../ui/NoirSkyline';

interface FooterProps {
  theme: Theme;
}

export function Footer({ theme }: FooterProps) {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="mt-12">
      <NoirSkyline theme={theme} />

      <footer className="border-t border-border-main bg-surface/60">
        <div className="container-deck py-8 font-mono">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-subtle pb-6 text-[12px]">
            <div className="flex items-center gap-3 text-fg-secondary">
              <span className="inline-block h-2 w-2 bg-border-strong" />
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-accent"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>{PROFILE.email}</span>
              </a>
            </div>

            <div className="flex items-center gap-4 text-fg-secondary">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
              >
                <Github className="h-3.5 w-3.5" />
                <span className="text-[11px]">GITHUB</span>
              </a>
              {PROFILE.linkedinUrl && (
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  <span className="text-[11px]">LINKEDIN</span>
                </a>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-5 text-[11px] text-fg-muted">
            <span>
              © {year} {PROFILE.name.toUpperCase()} // MUMBAI_IN
            </span>
            <span className="hidden text-fg-muted sm:inline">
              [EOF // KERNEL_SESSION_ACTIVE]
            </span>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex cursor-pointer items-center gap-1.5 border border-border-main bg-bg px-3 py-1 text-fg-secondary transition-colors hover:border-accent hover:text-accent"
            >
              <span>TOP</span>
              <ArrowUp className="h-3 w-3" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
