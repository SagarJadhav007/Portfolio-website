import type { ProjectData } from '../../types';

interface ProjectPreviewProps {
  variant: ProjectData['previewVariant'];
  previewImage?: string;
  title: string;
}

/**
 * Sharp tactical-cyan blueprint schematics for project cards.
 * Uses CSS variables so both dark kernel and light blueprint modes match seamlessly.
 */
export function ProjectPreview({ variant, previewImage, title }: ProjectPreviewProps) {
  if (previewImage && variant !== 'fitx') {
    return (
      <img
        src={previewImage}
        alt={`${title} interface preview`}
        loading="lazy"
        className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
      />
    );
  }

  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[var(--diag-bg)] p-4 transition-transform duration-500 ease-out group-hover:scale-[1.015]"
      aria-hidden="true"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          backgroundImage: 'radial-gradient(var(--diag-grid) 1px, transparent 1px)',
          backgroundSize: '14px 14px',
        }}
      />

      {variant === 'systemiq' && (
        <svg viewBox="0 0 320 156" className="relative z-10 h-full w-full max-w-[360px]">
          <rect x="8" y="14" width="124" height="128" fill="var(--diag-node)" stroke="var(--diag-node-stroke)" />
          <text x="18" y="32" fill="var(--text-muted)" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
            LANGGRAPH_STATE
          </text>
          <rect x="18" y="46" width="104" height="22" fill="var(--diag-zone)" stroke="var(--diag-zone-stroke)" />
          <text x="70" y="60" textAnchor="middle" fill="var(--text-secondary)" fontSize="8" fontFamily="JetBrains Mono, monospace">
            intent_node
          </text>
          <rect x="18" y="77" width="104" height="22" fill="var(--accent-soft)" stroke="var(--accent)" strokeOpacity="0.85" />
          <text x="70" y="91" textAnchor="middle" fill="var(--accent)" fontSize="8" fontFamily="JetBrains Mono, monospace">
            evaluator
          </text>
          <rect x="18" y="108" width="104" height="22" fill="var(--diag-zone)" stroke="var(--diag-zone-stroke)" />
          <text x="70" y="122" textAnchor="middle" fill="var(--text-secondary)" fontSize="8" fontFamily="JetBrains Mono, monospace">
            interviewer
          </text>

          <line x1="132" y1="78" x2="156" y2="78" stroke="var(--accent)" strokeWidth="1.2" strokeDasharray="3 2" />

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
        </svg>
      )}

      {variant === 'fitx' && (
        <svg viewBox="0 0 320 156" className="relative z-10 h-full w-full max-w-[360px]">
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

      {variant === 'pa-sabine' && (
        <svg viewBox="0 0 320 156" className="relative z-10 h-full w-full max-w-[360px]">
          <rect x="14" y="20" width="292" height="116" fill="var(--diag-node)" stroke="var(--diag-node-stroke)" />
          <text x="26" y="39" fill="var(--text-muted)" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
            PA_SABINE :: WORKSPACE_CORE
          </text>
          <rect x="26" y="55" width="78" height="58" fill="var(--diag-zone)" stroke="var(--diag-zone-stroke)" />
          <text x="65" y="80" textAnchor="middle" fill="var(--text-primary)" fontSize="8" fontFamily="JetBrains Mono, monospace">
            Notes
          </text>
          <text x="65" y="93" textAnchor="middle" fill="var(--text-muted)" fontSize="7" fontFamily="JetBrains Mono, monospace">
            Tasks · Apps
          </text>

          <rect x="126" y="55" width="78" height="58" fill="var(--accent-soft)" stroke="var(--accent)" strokeOpacity="0.85" />
          <text x="165" y="80" textAnchor="middle" fill="var(--accent)" fontSize="8" fontFamily="JetBrains Mono, monospace">
            Node.js
          </text>
          <text x="165" y="93" textAnchor="middle" fill="var(--text-secondary)" fontSize="7" fontFamily="JetBrains Mono, monospace">
            Docker
          </text>

          <rect x="226" y="53" width="66" height="27" fill="var(--diag-zone)" stroke="var(--diag-zone-stroke)" />
          <text x="259" y="69" textAnchor="middle" fill="var(--text-secondary)" fontSize="7.2" fontFamily="JetBrains Mono, monospace">
            Supabase
          </text>

          <rect x="226" y="88" width="66" height="27" fill="var(--diag-zone)" stroke="var(--accent)" strokeOpacity="0.6" strokeDasharray="3 2" />
          <text x="259" y="104" textAnchor="middle" fill="var(--accent)" fontSize="7.2" fontFamily="JetBrains Mono, monospace">
            OpenRouter
          </text>

          <line x1="104" y1="84" x2="126" y2="84" stroke="var(--diag-line)" strokeWidth="1.1" />
          <line x1="204" y1="73" x2="226" y2="67" stroke="var(--diag-line)" strokeWidth="1.1" />
          <line x1="204" y1="94" x2="226" y2="101" stroke="var(--accent)" strokeWidth="1.1" strokeDasharray="3 2" />
        </svg>
      )}

      {variant === 'docs-rca' && (
        <svg viewBox="0 0 320 156" className="relative z-10 h-full w-full max-w-[360px]">
          <rect x="12" y="22" width="140" height="112" fill="var(--diag-node)" stroke="var(--diag-node-stroke)" />
          <text x="24" y="40" fill="var(--text-muted)" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
            ACTIVE :: LOCAL_K8S
          </text>
          <rect x="24" y="54" width="116" height="28" fill="var(--diag-zone)" stroke="var(--diag-zone-stroke)" />
          <text x="82" y="71" textAnchor="middle" fill="var(--text-primary)" fontSize="8" fontFamily="JetBrains Mono, monospace">
            Deploy &amp; Test
          </text>
          <rect x="24" y="92" width="116" height="28" fill="var(--diag-zone)" stroke="var(--diag-zone-stroke)" />
          <text x="82" y="109" textAnchor="middle" fill="var(--text-secondary)" fontSize="8" fontFamily="JetBrains Mono, monospace">
            Docs &amp; Runbooks
          </text>

          <line x1="152" y1="78" x2="170" y2="78" stroke="var(--accent)" strokeWidth="1.2" strokeDasharray="3 3" />

          <rect x="170" y="22" width="138" height="112" fill="var(--diag-node)" stroke="var(--accent)" strokeOpacity="0.55" strokeDasharray="4 3" />
          <text x="182" y="40" fill="var(--accent)" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
            PLANNED :: AI_RCA
          </text>
          <rect x="182" y="54" width="114" height="28" fill="var(--accent-soft)" stroke="var(--accent)" strokeOpacity="0.45" strokeDasharray="3 2" />
          <text x="239" y="71" textAnchor="middle" fill="var(--text-secondary)" fontSize="7.8" fontFamily="JetBrains Mono, monospace">
            Log / Event Intake
          </text>
          <rect x="182" y="92" width="114" height="28" fill="var(--accent-soft)" stroke="var(--accent)" strokeOpacity="0.45" strokeDasharray="3 2" />
          <text x="239" y="109" textAnchor="middle" fill="var(--accent)" fontSize="7.8" fontFamily="JetBrains Mono, monospace">
            Hypothesis Report
          </text>
        </svg>
      )}
    </div>
  );
}
