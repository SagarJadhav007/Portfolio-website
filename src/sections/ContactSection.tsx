import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { useCopyToClipboard } from '../hooks/useCopyToClipboard';
import { SectionHeader } from '../components/ui/SectionHeader';
import { CoffeePourIllustration } from '../components/ui/CoffeePourIllustration';

export function ContactSection() {
  const { copied, copy } = useCopyToClipboard();
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isPouring, setIsPouring] = useState(false);
  const [sent, setSent] = useState(false);
  const pourTimerRef = useRef<number | null>(null);

  const triggerPour = () => {
    setSent(false);
    setIsPouring(true);
    if (pourTimerRef.current) window.clearTimeout(pourTimerRef.current);
    pourTimerRef.current = window.setTimeout(() => {
      setIsPouring(false);
    }, 950);
  };

  useEffect(() => {
    return () => {
      if (pourTimerRef.current) window.clearTimeout(pourTimerRef.current);
    };
  }, []);

  // Fill level grows smoothly as the visitor composes their note (full ~140 chars)
  const totalChars = name.trim().length + senderEmail.trim().length + message.trim().length;
  const fillPercent = sent ? 96 : Math.min(92, totalChars > 0 ? Math.max(12, (totalChars / 140) * 92) : 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    const subject = encodeURIComponent(
      `Portfolio message from ${name.trim() || 'a visitor'}`,
    );
    const bodyLines = [
      message.trim(),
      '',
      '—',
      name.trim() ? `Name: ${name.trim()}` : '',
      senderEmail.trim() ? `Reply-to: ${senderEmail.trim()}` : '',
    ].filter(Boolean);
    const body = encodeURIComponent(bodyLines.join('\n'));

    setIsPouring(false);
    setSent(true);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="flex min-h-[calc(100svh-56px)] scroll-mt-14 items-center py-8 sm:py-10"
    >
      <div className="container-deck">
        <SectionHeader command="06 // OPEN_CHANNEL" title="Contact" />

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="hud-corners border border-border-strong bg-surface"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left: Warm Coffee Pour Scene */}
            <div className="flex flex-col justify-between border-b border-border-main bg-bg/75 p-5 sm:p-6 lg:col-span-5 lg:border-r lg:border-b-0">
              <div>
                <p className="font-mono text-[11px] tracking-[0.14em] text-accent uppercase">
                  // OVER_A_CUP_OF_COFFEE
                </p>
                <h3 className="mt-2 text-[26px] leading-[1.12] font-bold tracking-[-0.03em] text-fg uppercase sm:text-[30px]">
                  {PROFILE.contactHeading}
                </h3>
                <p className="mt-3 text-[14px] leading-[1.68] text-fg-secondary">
                  Start typing on the right and watch the cup fill. Happy to chat about backend
                  architecture, cloud infrastructure, DevOps, or collaborations.
                </p>
              </div>

              <div className="my-4 flex justify-center">
                <CoffeePourIllustration
                  fillPercent={fillPercent}
                  isPouring={isPouring}
                  sent={sent}
                  onAlfredClick={() => window.dispatchEvent(new Event('open-alfred-chat'))}
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4 font-mono text-[11px] text-fg-secondary">
                <button
                  type="button"
                  onClick={() => void copy(PROFILE.email)}
                  className="inline-flex cursor-pointer items-center gap-1.5 transition-colors hover:text-accent"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-status" />
                      <span className="text-status">COPIED EMAIL</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>{PROFILE.email}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right: Message Composer */}
            <div className="flex flex-col justify-between p-5 sm:p-6 lg:col-span-7">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex items-center justify-between border-b border-border-subtle pb-3 font-mono text-[10.5px] tracking-widest uppercase">
                  <span className="text-fg-muted">COMPOSE_DISPATCH.TXT</span>
                  <span className={isPouring || sent ? 'text-status' : 'text-fg-muted'}>
                    {isPouring ? '● POURING' : sent ? '● READY' : '○ IDLE'}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block font-mono text-[10.5px] tracking-wider text-fg-muted uppercase"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        triggerPour();
                      }}
                      placeholder="Bruce Wayne"
                      className="w-full border border-border-main bg-bg px-3.5 py-2.5 font-mono text-[12.5px] text-fg placeholder:text-fg-muted/75 transition-colors focus:border-accent focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block font-mono text-[10.5px] tracking-wider text-fg-muted uppercase"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={senderEmail}
                      onChange={(e) => {
                        setSenderEmail(e.target.value);
                        triggerPour();
                      }}
                      placeholder="you@domain.com"
                      className="w-full border border-border-main bg-bg px-3.5 py-2.5 font-mono text-[12.5px] text-fg placeholder:text-fg-muted/75 transition-colors focus:border-accent focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between font-mono text-[10.5px] tracking-wider text-fg-muted uppercase">
                    <label htmlFor="contact-message">Message</label>
                    <span className="tabular-nums">{message.length} chars</span>
                  </div>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      triggerPour();
                    }}
                    placeholder="Tell me about the system you're building, a role, or just say hi..."
                    className="w-full resize-none border border-border-main bg-bg px-3.5 py-3 font-mono text-[12.5px] leading-relaxed text-fg placeholder:text-fg-muted/75 transition-colors focus:border-accent focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    className="inline-flex cursor-pointer items-center gap-2 bg-[var(--cta-bg)] px-5 py-3 font-mono text-[12px] font-semibold tracking-[0.06em] text-[var(--cta-fg)] uppercase transition-colors hover:bg-[var(--cta-hover)]"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>{sent ? 'Opening Mail Client...' : 'Send Message'}</span>
                  </button>

                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-1.5 border border-border-strong bg-bg px-4 py-3 font-mono text-[11.5px] text-fg-secondary uppercase transition-colors hover:border-accent hover:text-fg"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>Direct Mail</span>
                  </a>
                </div>

                {sent && (
                  <p className="border-l-2 border-status bg-status-soft px-3 py-2 font-mono text-[11.5px] text-fg-secondary">
                    Draft prepared in your mail client. If it didn&rsquo;t open, copy{' '}
                    <button
                      type="button"
                      onClick={() => void copy(PROFILE.email)}
                      className="cursor-pointer text-accent underline"
                    >
                      {PROFILE.email}
                    </button>{' '}
                    directly.
                  </p>
                )}
              </form>

              {/* Secondary social strip */}
              <div className="mt-5 flex flex-wrap items-center gap-5 border-t border-border-subtle pt-4 font-mono text-[11px] tracking-wider text-fg-secondary uppercase">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>

                {PROFILE.linkedinUrl && (
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
                  >
                    <Linkedin className="h-3.5 w-3.5" />
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                )}

                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
                >
                  <span>Résumé</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
