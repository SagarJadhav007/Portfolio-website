import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import type { ProjectData } from '../../types';

interface ProjectPreviewProps {
  variant: ProjectData['previewVariant'];
  previewImage?: string;
  hoverGif?: string;
  title: string;
  isHovered?: boolean;
}

/**
 * Interactive project card preview:
 *   - Rest: crisp architectural blueprint schematic
 *   - Hover/Focus: plays real `hoverGif` if supplied, FitX's real verified Jenkins
 *     CI screenshot, or a lightweight animated flow preview of the implemented workflow.
 */
export function ProjectPreview({
  variant,
  previewImage,
  hoverGif,
  title,
  isHovered = false,
}: ProjectPreviewProps) {
  const prefersReducedMotion = useReducedMotion();
  const animateFlow = isHovered && !prefersReducedMotion;

  // Use explicit hoverGif when available; for FitX, crossfade to its real Jenkins pipeline artifact
  const hoverMedia = hoverGif || (variant === 'fitx' ? previewImage : undefined);
  const hoverLabel = hoverGif
    ? 'DEMO_CLIP'
    : variant === 'fitx'
      ? 'PIPELINE #115'
      : variant === 'systemiq'
        ? 'TURN_FLOW'
        : variant === 'booking-system'
          ? 'SEAT_HOLD'
          : 'K8S_FLOW';

  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[var(--diag-bg)]"
      aria-hidden="true"
    >
      {/* Blueprint dot grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          backgroundImage: 'radial-gradient(var(--diag-grid) 1px, transparent 1px)',
          backgroundSize: '14px 14px',
        }}
      />

      {/* Base Architectural Schematic (with animated packets/highlights on hover) */}
      <div className="relative z-10 flex h-full w-full items-center justify-center p-3.5 transition-transform duration-500 ease-out group-hover:scale-[1.02]">
        {variant === 'systemiq' && (
          <svg viewBox="0 0 320 156" className="h-full w-full max-w-[380px]">
            <rect x="8" y="14" width="124" height="128" fill="var(--diag-node)" stroke="var(--diag-node-stroke)" />
            <text x="18" y="32" fill="var(--text-muted)" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
              LANGGRAPH_STATE
            </text>

            <motion.rect
              x="18"
              y="46"
              width="104"
              height="22"
              fill={animateFlow ? 'var(--accent-soft)' : 'var(--diag-zone)'}
              stroke="var(--diag-zone-stroke)"
              animate={animateFlow ? { opacity: [0.55, 1, 0.55] } : { opacity: 1 }}
              transition={{ duration: 2.4, repeat: Infinity, delay: 0 }}
            />
            <text x="70" y="60" textAnchor="middle" fill="var(--text-secondary)" fontSize="8" fontFamily="JetBrains Mono, monospace">
              intent_node
            </text>

            <motion.rect
              x="18"
              y="77"
              width="104"
              height="22"
              fill="var(--accent-soft)"
              stroke="var(--accent)"
              strokeOpacity="0.85"
              animate={animateFlow ? { opacity: [0.65, 1, 0.65] } : { opacity: 1 }}
              transition={{ duration: 2.4, repeat: Infinity, delay: 0.7 }}
            />
            <text x="70" y="91" textAnchor="middle" fill="var(--accent)" fontSize="8" fontFamily="JetBrains Mono, monospace">
              evaluator
            </text>

            <motion.rect
              x="18"
              y="108"
              width="104"
              height="22"
              fill={animateFlow ? 'var(--accent-soft)' : 'var(--diag-zone)'}
              stroke="var(--diag-zone-stroke)"
              animate={animateFlow ? { opacity: [0.55, 1, 0.55] } : { opacity: 1 }}
              transition={{ duration: 2.4, repeat: Infinity, delay: 1.4 }}
            />
            <text x="70" y="122" textAnchor="middle" fill="var(--text-secondary)" fontSize="8" fontFamily="JetBrains Mono, monospace">
              interviewer
            </text>

            <line x1="132" y1="78" x2="156" y2="78" stroke="var(--accent)" strokeWidth="1.2" strokeDasharray="3 2" />
            {animateFlow && (
              <motion.circle
                cy="78"
                r="2.6"
                fill="var(--accent)"
                initial={{ cx: 132 }}
                animate={{ cx: [132, 156] }}
                transition={{ duration: 1.0, repeat: Infinity, ease: 'linear' }}
              />
            )}

            <rect x="156" y="14" width="156" height="128" fill="var(--diag-node)" stroke="var(--diag-node-stroke)" />
            <text x="166" y="32" fill="var(--text-muted)" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
              FLOW_CANVAS
            </text>
            <rect x="172" y="54" width="40" height="24" fill="var(--diag-zone)" stroke="var(--diag-zone-stroke)" />
            <text x="192" y="69" textAnchor="middle" fill="var(--text-secondary)" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
              LB
            </text>
            <rect x="230" y="54" width="46" height="24" fill="var(--accent-soft)" stroke="var(--accent)" strokeOpacity="0.85" />
            <text x="253" y="69" textAnchor="middle" fill="var(--accent)" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
              API
            </text>
            <rect x="178" y="98" width="50" height="24" fill="var(--diag-zone)" stroke="var(--diag-zone-stroke)" />
            <text x="203" y="113" textAnchor="middle" fill="var(--text-secondary)" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
              Redis
            </text>
            <rect x="242" y="98" width="50" height="24" fill="var(--diag-zone)" stroke="var(--diag-zone-stroke)" />
            <text x="267" y="113" textAnchor="middle" fill="var(--text-secondary)" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
              DB
            </text>
            <line x1="212" y1="66" x2="230" y2="66" stroke="var(--diag-line)" strokeWidth="1.1" />
            <line x1="244" y1="78" x2="210" y2="98" stroke="var(--diag-line)" strokeWidth="1.1" />
            <line x1="260" y1="78" x2="267" y2="98" stroke="var(--diag-line)" strokeWidth="1.1" />

            {animateFlow && (
              <>
                <motion.circle
                  cy="66"
                  r="2.4"
                  fill="var(--accent)"
                  initial={{ cx: 212 }}
                  animate={{ cx: [212, 230] }}
                  transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
                />
                <motion.circle
                  r="2.2"
                  fill="var(--accent)"
                  initial={{ cx: 244, cy: 78 }}
                  animate={{ cx: [244, 210], cy: [78, 98] }}
                  transition={{ duration: 1.1, repeat: Infinity, delay: 0.45, ease: 'linear' }}
                />
                <motion.circle
                  r="2.2"
                  fill="var(--accent)"
                  initial={{ cx: 260, cy: 78 }}
                  animate={{ cx: [260, 267], cy: [78, 98] }}
                  transition={{ duration: 1.1, repeat: Infinity, delay: 0.9, ease: 'linear' }}
                />
              </>
            )}
          </svg>
        )}

        {variant === 'fitx' && (
          <svg viewBox="0 0 320 156" className="h-full w-full max-w-[380px]">
            <rect x="8" y="14" width="304" height="82" fill="var(--diag-node)" stroke="var(--diag-node-stroke)" />
            <text x="20" y="31" fill="var(--text-muted)" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
              AWS_EKS :: ap-south-1 (PRIVATE)
            </text>
            <rect x="22" y="45" width="62" height="35" fill="var(--accent-soft)" stroke="var(--accent)" strokeOpacity="0.85" />
            <text x="53" y="66" textAnchor="middle" fill="var(--accent)" fontSize="8" fontFamily="JetBrains Mono, monospace">
              Gateway
            </text>
            <rect x="108" y="42" width="68" height="19" fill="var(--diag-zone)" stroke="var(--diag-zone-stroke)" />
            <text x="142" y="54" textAnchor="middle" fill="var(--text-secondary)" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
              Activity
            </text>
            <rect x="108" y="66" width="68" height="19" fill="var(--diag-zone)" stroke="var(--diag-zone-stroke)" />
            <text x="142" y="78" textAnchor="middle" fill="var(--text-secondary)" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
              AI / User
            </text>
            <rect x="200" y="45" width="98" height="35" fill="var(--diag-zone)" stroke="var(--diag-zone-stroke)" />
            <text x="249" y="60" textAnchor="middle" fill="var(--text-primary)" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
              RDS · Mongo
            </text>
            <text x="249" y="72" textAnchor="middle" fill="var(--text-muted)" fontSize="6.5" fontFamily="JetBrains Mono, monospace">
              MQ TLS:5671
            </text>
            <line x1="84" y1="56" x2="108" y2="51" stroke="var(--diag-line)" strokeWidth="1" />
            <line x1="84" y1="68" x2="108" y2="75" stroke="var(--diag-line)" strokeWidth="1" />
            <line x1="176" y1="51" x2="200" y2="60" stroke="var(--accent)" strokeWidth="1.2" />
            <line x1="176" y1="75" x2="200" y2="68" stroke="var(--diag-line)" strokeWidth="1" />

            <rect x="8" y="108" width="304" height="34" fill="var(--diag-node)" stroke="var(--diag-node-stroke)" />
            <text x="20" y="128" fill="var(--text-secondary)" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
              Jenkins
            </text>
            <text x="64" y="128" fill="var(--text-muted)" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
              -&gt;
            </text>
            <text x="80" y="128" fill="var(--text-secondary)" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
              Trivy
            </text>
            <text x="114" y="128" fill="var(--text-muted)" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
              -&gt;
            </text>
            <text x="130" y="128" fill="var(--text-secondary)" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
              ECR
            </text>
            <text x="156" y="128" fill="var(--text-muted)" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
              -&gt;
            </text>
            <text x="172" y="128" fill="var(--accent)" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
              ArgoCD GitOps
            </text>
            <rect x="292" y="121" width="7" height="7" fill="var(--accent)" />
          </svg>
        )}

        {variant === 'booking-system' && (
          <svg viewBox="0 0 320 156" className="h-full w-full max-w-[380px]">
            <rect x="10" y="16" width="300" height="124" fill="var(--diag-node)" stroke="var(--diag-node-stroke)" />
            <text x="22" y="34" fill="var(--text-muted)" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
              BOOKING_SYSTEM :: AWS_ECS
            </text>

            <motion.rect
              x="22"
              y="54"
              width="66"
              height="52"
              fill="var(--diag-zone)"
              stroke="var(--diag-zone-stroke)"
              animate={animateFlow ? { opacity: [0.65, 1, 0.65] } : { opacity: 1 }}
              transition={{ duration: 2.2, repeat: Infinity }}
            />
            <text x="55" y="78" textAnchor="middle" fill="var(--text-primary)" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
              React SPA
            </text>
            <text x="55" y="90" textAnchor="middle" fill="var(--text-muted)" fontSize="6.5" fontFamily="JetBrains Mono, monospace">
              SeatGrid
            </text>

            <motion.rect
              x="110"
              y="54"
              width="86"
              height="52"
              fill="var(--accent-soft)"
              stroke="var(--accent)"
              strokeOpacity="0.85"
              animate={animateFlow ? { opacity: [0.65, 1, 0.65] } : { opacity: 1 }}
              transition={{ duration: 2.2, repeat: Infinity, delay: 0.5 }}
            />
            <text x="153" y="77" textAnchor="middle" fill="var(--accent)" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
              Spring Boot
            </text>
            <text x="153" y="90" textAnchor="middle" fill="var(--text-secondary)" fontSize="6.5" fontFamily="JetBrains Mono, monospace">
              JWT · Java 21
            </text>

            <motion.rect
              x="220"
              y="44"
              width="78"
              height="24"
              fill={animateFlow ? 'var(--accent-soft)' : 'var(--diag-zone)'}
              stroke="var(--accent)"
              strokeOpacity="0.7"
              animate={animateFlow ? { opacity: [0.55, 1, 0.55] } : { opacity: 1 }}
              transition={{ duration: 1.8, repeat: Infinity, delay: 0.3 }}
            />
            <text x="259" y="59" textAnchor="middle" fill="var(--accent)" fontSize="7" fontFamily="JetBrains Mono, monospace">
              Redis 30s TTL
            </text>

            <rect x="220" y="73" width="78" height="23" fill="var(--diag-zone)" stroke="var(--diag-zone-stroke)" />
            <text x="259" y="88" textAnchor="middle" fill="var(--text-secondary)" fontSize="7" fontFamily="JetBrains Mono, monospace">
              RDS Postgres
            </text>

            <rect x="220" y="101" width="78" height="23" fill="var(--diag-zone)" stroke="var(--diag-zone-stroke)" strokeDasharray="3 2" />
            <text x="259" y="116" textAnchor="middle" fill="var(--text-secondary)" fontSize="7" fontFamily="JetBrains Mono, monospace">
              SQS · SES
            </text>

            <line x1="88" y1="80" x2="110" y2="80" stroke="var(--diag-line)" strokeWidth="1.1" />
            <line x1="196" y1="68" x2="220" y2="56" stroke="var(--accent)" strokeWidth="1.1" />
            <line x1="196" y1="80" x2="220" y2="84" stroke="var(--diag-line)" strokeWidth="1.1" />
            <line x1="196" y1="92" x2="220" y2="112" stroke="var(--accent)" strokeWidth="1.1" strokeDasharray="3 2" />

            {animateFlow && (
              <>
                <motion.circle
                  cy="80"
                  r="2.4"
                  fill="var(--accent)"
                  initial={{ cx: 88 }}
                  animate={{ cx: [88, 110] }}
                  transition={{ duration: 0.85, repeat: Infinity, ease: 'linear' }}
                />
                <motion.circle
                  r="2.2"
                  fill="var(--accent)"
                  initial={{ cx: 196, cy: 68 }}
                  animate={{ cx: [196, 220], cy: [68, 56] }}
                  transition={{ duration: 0.9, repeat: Infinity, delay: 0.3, ease: 'linear' }}
                />
                <motion.circle
                  r="2.2"
                  fill="var(--accent)"
                  initial={{ cx: 196, cy: 80 }}
                  animate={{ cx: [196, 220], cy: [80, 84] }}
                  transition={{ duration: 0.95, repeat: Infinity, delay: 0.65, ease: 'linear' }}
                />
                <motion.circle
                  r="2.1"
                  fill="var(--accent)"
                  initial={{ cx: 196, cy: 92 }}
                  animate={{ cx: [196, 220], cy: [92, 112] }}
                  transition={{ duration: 1.0, repeat: Infinity, delay: 1.0, ease: 'linear' }}
                />
              </>
            )}
          </svg>
        )}

        {variant === 'docs-rca' && (
          <svg viewBox="0 0 320 156" className="h-full w-full max-w-[380px]">
            <rect x="12" y="22" width="140" height="112" fill="var(--diag-node)" stroke="var(--diag-node-stroke)" />
            <text x="24" y="40" fill="var(--text-muted)" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
              ACTIVE :: LOCAL_K8S
            </text>
            <motion.rect
              x="24"
              y="54"
              width="116"
              height="28"
              fill={animateFlow ? 'var(--accent-soft)' : 'var(--diag-zone)'}
              stroke="var(--diag-zone-stroke)"
              animate={animateFlow ? { opacity: [0.65, 1, 0.65] } : { opacity: 1 }}
              transition={{ duration: 2.2, repeat: Infinity }}
            />
            <text x="82" y="71" textAnchor="middle" fill="var(--text-primary)" fontSize="8" fontFamily="JetBrains Mono, monospace">
              Deploy &amp; Test
            </text>
            <motion.rect
              x="24"
              y="92"
              width="116"
              height="28"
              fill="var(--diag-zone)"
              stroke="var(--diag-zone-stroke)"
              animate={animateFlow ? { opacity: [0.65, 1, 0.65] } : { opacity: 1 }}
              transition={{ duration: 2.2, repeat: Infinity, delay: 0.7 }}
            />
            <text x="82" y="109" textAnchor="middle" fill="var(--text-secondary)" fontSize="8" fontFamily="JetBrains Mono, monospace">
              Docs &amp; Runbooks
            </text>

            <line x1="152" y1="78" x2="170" y2="78" stroke="var(--accent)" strokeWidth="1.2" strokeDasharray="3 3" />
            {animateFlow && (
              <motion.circle
                cy="78"
                r="2.4"
                fill="var(--accent)"
                initial={{ cx: 152 }}
                animate={{ cx: [152, 170] }}
                transition={{ duration: 1.0, repeat: Infinity, ease: 'linear' }}
              />
            )}

            <rect x="170" y="22" width="138" height="112" fill="var(--diag-node)" stroke="var(--accent)" strokeOpacity="0.55" strokeDasharray="4 3" />
            <text x="182" y="40" fill="var(--accent)" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
              PLANNED :: AI_RCA
            </text>
            <motion.rect
              x="182"
              y="54"
              width="114"
              height="28"
              fill="var(--accent-soft)"
              stroke="var(--accent)"
              strokeOpacity="0.45"
              strokeDasharray="3 2"
              animate={animateFlow ? { opacity: [0.45, 0.9, 0.45] } : { opacity: 1 }}
              transition={{ duration: 2.4, repeat: Infinity, delay: 0.3 }}
            />
            <text x="239" y="71" textAnchor="middle" fill="var(--text-secondary)" fontSize="7.8" fontFamily="JetBrains Mono, monospace">
              Log / Event Intake
            </text>
            <motion.rect
              x="182"
              y="92"
              width="114"
              height="28"
              fill="var(--accent-soft)"
              stroke="var(--accent)"
              strokeOpacity="0.45"
              strokeDasharray="3 2"
              animate={animateFlow ? { opacity: [0.45, 0.9, 0.45] } : { opacity: 1 }}
              transition={{ duration: 2.4, repeat: Infinity, delay: 1.0 }}
            />
            <text x="239" y="109" textAnchor="middle" fill="var(--accent)" fontSize="7.8" fontFamily="JetBrains Mono, monospace">
              Hypothesis Report
            </text>
          </svg>
        )}
      </div>

      {/* Hover Overlay: real GIF (when supplied) OR FitX's real verified Jenkins pipeline screenshot */}
      <AnimatePresence>
        {isHovered && hoverMedia && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-0 z-20 overflow-hidden bg-surface"
          >
            <motion.img
              src={hoverMedia}
              alt={`${title} preview`}
              initial={{ scale: 1 }}
              animate={
                animateFlow && !hoverGif
                  ? { scale: 1.06, x: ['0%', '-1.5%', '1%', '0%'] }
                  : { scale: 1 }
              }
              transition={
                hoverGif
                  ? { duration: 0.25 }
                  : { duration: 8, repeat: Infinity, ease: 'easeInOut' }
              }
              className="h-full w-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Subtle corner preview indicator on hover */}
      <AnimatePresence>
        {isHovered && (
          <motion.span
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.16 }}
            className="pointer-events-none absolute right-2.5 bottom-2 z-30 inline-flex items-center gap-1.5 border border-accent/60 bg-bg/90 px-2 py-0.5 font-mono text-[9px] tracking-[0.12em] text-accent uppercase backdrop-blur-sm"
          >
            <span className="h-1.5 w-1.5 animate-pulse bg-accent" />
            <span>{hoverLabel}</span>
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}
