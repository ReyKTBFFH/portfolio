export default function PlatformTopology() {
  return (
    <svg
      viewBox="0 0 560 158"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-auto w-full max-w-xl opacity-70"
      aria-hidden="true"
    >
      <defs>
        <marker id="arrowBlue" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill="#EE0000" />
        </marker>
        <marker id="arrowDeploy" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill="#C7C7C7" />
        </marker>
      </defs>

      {/* Lane labels */}
      <text x="0" y="12" fill="#8A8D90" fontSize="7" fontFamily="Red Hat Mono, monospace" letterSpacing="0.15em">
        SERVE
      </text>
      <text x="0" y="92" fill="#8A8D90" fontSize="7" fontFamily="Red Hat Mono, monospace" letterSpacing="0.15em">
        DEPLOY
      </text>

      {/* ── Serve path ── */}
      <rect x="0" y="22" width="52" height="36" rx="5" stroke="#383838" strokeWidth="1.5" fill="#1F1F1F" />
      <text x="26" y="38" textAnchor="middle" fill="#C7C7C7" fontSize="8" fontFamily="Red Hat Mono, monospace">
        Visitor
      </text>
      <text x="26" y="50" textAnchor="middle" fill="#8A8D90" fontSize="6.5" fontFamily="Red Hat Mono, monospace">
        HTTPS
      </text>

      <path d="M52 40 H62" stroke="#EE0000" strokeWidth="1.5" markerEnd="url(#arrowBlue)" />

      <rect x="62" y="22" width="72" height="36" rx="5" stroke="#383838" strokeWidth="1.5" fill="#1F1F1F" />
      <text x="98" y="38" textAnchor="middle" fill="#C7C7C7" fontSize="8" fontFamily="Red Hat Mono, monospace">
        Route53
      </text>
      <text x="98" y="50" textAnchor="middle" fill="#8A8D90" fontSize="6.5" fontFamily="Red Hat Mono, monospace">
        DNS
      </text>

      <path d="M134 40 H148" stroke="#EE0000" strokeWidth="1.5" markerEnd="url(#arrowBlue)" />

      <rect x="148" y="22" width="96" height="36" rx="5" stroke="#EE0000" strokeWidth="1.5" fill="#1F1F1F" />
      <text x="196" y="38" textAnchor="middle" fill="#F0F0F0" fontSize="8" fontFamily="Red Hat Mono, monospace">
        CloudFront
      </text>
      <text x="196" y="50" textAnchor="middle" fill="#8A8D90" fontSize="6.5" fontFamily="Red Hat Mono, monospace">
        CDN + ACM TLS
      </text>

      <path d="M244 40 H258" stroke="#EE0000" strokeWidth="1.5" markerEnd="url(#arrowBlue)" />
      <text x="251" y="34" textAnchor="middle" fill="#8A8D90" fontSize="6" fontFamily="Red Hat Mono, monospace">
        OAC
      </text>

      <rect x="258" y="22" width="76" height="36" rx="5" stroke="#383838" strokeWidth="1.5" fill="#1F1F1F" />
      <text x="296" y="38" textAnchor="middle" fill="#C7C7C7" fontSize="8" fontFamily="Red Hat Mono, monospace">
        S3
      </text>
      <text x="296" y="50" textAnchor="middle" fill="#8A8D90" fontSize="6.5" fontFamily="Red Hat Mono, monospace">
        private origin
      </text>

      {/* ── Deploy path ── */}
      <rect x="0" y="102" width="58" height="28" rx="4" stroke="#383838" strokeWidth="1" fill="#151515" />
      <text x="29" y="119" textAnchor="middle" fill="#8A8D90" fontSize="7" fontFamily="Red Hat Mono, monospace">
        git push
      </text>

      <path d="M58 116 H72" stroke="#C7C7C7" strokeWidth="1.2" strokeDasharray="3 2" markerEnd="url(#arrowDeploy)" />

      <rect x="72" y="100" width="118" height="32" rx="5" stroke="#383838" strokeWidth="1.5" fill="#1F1F1F" />
      <text x="131" y="114" textAnchor="middle" fill="#C7C7C7" fontSize="7.5" fontFamily="Red Hat Mono, monospace">
        GitHub Actions
      </text>
      <text x="131" y="125" textAnchor="middle" fill="#8A8D90" fontSize="6.5" fontFamily="Red Hat Mono, monospace">
        OIDC → IAM role
      </text>

      {/* GHA → S3 sync */}
      <path
        d="M190 108 C230 88, 260 72, 296 58"
        stroke="#C7C7C7"
        strokeWidth="1.2"
        strokeDasharray="4 3"
        markerEnd="url(#arrowDeploy)"
        fill="none"
      />
      <text x="248" y="72" fill="#C7C7C7" fontSize="6.5" fontFamily="Red Hat Mono, monospace">
        s3 sync
      </text>

      {/* GHA → CloudFront invalidation */}
      <path
        d="M170 100 C175 78, 185 62, 196 58"
        stroke="#C7C7C7"
        strokeWidth="1.2"
        strokeDasharray="4 3"
        markerEnd="url(#arrowDeploy)"
        fill="none"
      />
      <text x="168" y="68" fill="#C7C7C7" fontSize="6.5" fontFamily="Red Hat Mono, monospace">
        invalidate
      </text>

      {/* ── External projects (not part of this site's infra) ── */}
      <rect
        x="380"
        y="18"
        width="168"
        height="62"
        rx="6"
        stroke="#73BCF7"
        strokeWidth="1"
        fill="#1F1F1F"
        strokeDasharray="5 4"
      />
      <text x="464" y="34" textAnchor="middle" fill="#73BCF7" fontSize="7" fontFamily="Red Hat Mono, monospace">
        EXTERNAL PROJECTS
      </text>
      <text x="464" y="48" textAnchor="middle" fill="#8A8D90" fontSize="7" fontFamily="Red Hat Mono, monospace">
        separate K8s / cloud infra
      </text>
      <text x="464" y="60" textAnchor="middle" fill="#8A8D90" fontSize="7" fontFamily="Red Hat Mono, monospace">
        1Aarambh · Vaacha
      </text>
      <text x="464" y="72" textAnchor="middle" fill="#8A8D90" fontSize="6.5" fontFamily="Red Hat Mono, monospace">
        not hosted on this S3
      </text>
    </svg>
  );
}
