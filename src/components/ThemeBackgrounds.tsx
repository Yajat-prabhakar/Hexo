import type { PanelTheme } from "@/data/home";

interface ThemeBackgroundProps {
  theme: PanelTheme;
  className?: string;
}

/**
 * Industry-themed vector backdrops in the HEDEXCO palette (#071b33 navy, #078a8c teal, #26c7d9 cyan).
 * Purely decorative (aria-hidden="true").
 */
export function ThemeBackground({ theme, className = "" }: ThemeBackgroundProps) {
  if (theme === "heor") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 640 520"
        preserveAspectRatio="xMidYMid slice"
        className={`pointer-events-none select-none ${className}`}
      >
        <defs>
          <linearGradient id="heor-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#071b33" />
            <stop offset="50%" stopColor="#0a334e" />
            <stop offset="100%" stopColor="#076a75" />
          </linearGradient>
          <linearGradient id="heor-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#26c7d9" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#26c7d9" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="heor-glow" cx="76%" cy="24%" r="52%">
            <stop offset="0%" stopColor="#26c7d9" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#071b33" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="640" height="520" fill="url(#heor-bg)" />
        <rect width="640" height="520" fill="url(#heor-glow)" />

        {/* Evidence & cost-effectiveness coordinate grid */}
        <g stroke="#26c7d9" strokeOpacity="0.14" strokeWidth="1">
          {[65, 130, 195, 260, 325, 390, 455].map((y) => (
            <line key={`hy-${y}`} x1="0" y1={y} x2="640" y2={y} />
          ))}
          {[80, 160, 240, 320, 400, 480, 560].map((x) => (
            <line key={`hx-${x}`} x1={x} y1="0" x2={x} y2="520" />
          ))}
        </g>

        {/* Cost-effectiveness threshold plane quadrant axes */}
        <g stroke="#64d6dc" strokeOpacity="0.28" strokeWidth="1.25">
          <line x1="360" y1="36" x2="360" y2="290" />
          <line x1="210" y1="165" x2="610" y2="165" />
          <line x1="240" y1="265" x2="570" y2="62" strokeDasharray="5 5" />
        </g>

        {/* Evidence distribution bars */}
        <g fill="#26c7d9" fillOpacity="0.22">
          <rect x="330" y="310" width="24" height="210" rx="4" />
          <rect x="368" y="270" width="24" height="250" rx="4" />
          <rect x="406" y="230" width="24" height="290" rx="4" />
          <rect x="444" y="192" width="24" height="328" rx="4" />
          <rect x="482" y="158" width="24" height="362" rx="4" />
          <rect x="520" y="128" width="24" height="392" rx="4" />
          <rect x="558" y="98" width="24" height="422" rx="4" />
        </g>

        {/* Kaplan-Meier / stepped survival & outcomes curve */}
        <path
          d="M 0 110 H 115 V 142 H 210 V 176 H 318 V 214 H 435 V 248 H 560 V 272 H 640"
          fill="none"
          stroke="#64d6dc"
          strokeOpacity="0.46"
          strokeWidth="2"
        />

        {/* Outcomes value curve & shaded area */}
        <path
          d="M 0 385 C 100 374, 170 330, 255 294 C 340 258, 410 212, 495 148 C 548 108, 594 88, 640 66 L 640 520 L 0 520 Z"
          fill="url(#heor-area)"
        />
        <path
          d="M 0 385 C 100 374, 170 330, 255 294 C 340 258, 410 212, 495 148 C 548 108, 594 88, 640 66"
          fill="none"
          stroke="#26c7d9"
          strokeOpacity="0.82"
          strokeWidth="2.8"
        />

        {/* Highlighted evidence nodes */}
        {[
          [255, 294],
          [384, 224],
          [495, 148],
          [578, 96],
          [435, 214],
        ].map(([cx, cy], idx) => (
          <g key={`pt-${idx}`}>
            <circle cx={cx} cy={cy} r="12" fill="#26c7d9" fillOpacity="0.2" />
            <circle cx={cx} cy={cy} r="4.5" fill="#9ff1f7" />
          </g>
        ))}
      </svg>
    );
  }

  if (theme === "diagnostics") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 640 520"
        preserveAspectRatio="xMidYMid slice"
        className={`pointer-events-none select-none ${className}`}
      >
        <defs>
          <linearGradient id="diag-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#071b33" />
            <stop offset="48%" stopColor="#083d52" />
            <stop offset="100%" stopColor="#077a80" />
          </linearGradient>
          <radialGradient id="diag-orb-1" cx="72%" cy="28%" r="48%">
            <stop offset="0%" stopColor="#26c7d9" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#071b33" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="diag-orb-2" cx="20%" cy="78%" r="38%">
            <stop offset="0%" stopColor="#078a8c" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#071b33" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="640" height="520" fill="url(#diag-bg)" />
        <rect width="640" height="520" fill="url(#diag-orb-1)" />
        <rect width="640" height="520" fill="url(#diag-orb-2)" />

        {/* Molecular assay microplate dot array */}
        <g fill="#64d6dc" fillOpacity="0.2">
          {[60, 92, 124, 156].map((y) =>
            [42, 74, 106, 138, 170].map((x) => (
              <circle key={`well-${x}-${y}`} cx={x} cy={y} r="3.5" />
            ))
          )}
        </g>

        {/* Cellular & oncology target concentric rings */}
        <g fill="none" stroke="#26c7d9" strokeOpacity="0.2">
          <circle cx="468" cy="175" r="165" strokeWidth="1.2" />
          <circle cx="468" cy="175" r="115" strokeWidth="1.2" strokeDasharray="6 7" />
          <circle cx="468" cy="175" r="64" strokeWidth="1.8" strokeOpacity="0.36" />
        </g>

        {/* Sweeping genomic DNA double helix */}
        <g fill="none" strokeLinecap="round">
          <path
            d="M 210 530 C 290 435, 395 395, 435 295 C 475 195, 550 170, 630 40"
            stroke="#26c7d9"
            strokeOpacity="0.82"
            strokeWidth="3"
          />
          <path
            d="M 295 530 C 325 425, 330 365, 395 275 C 460 185, 495 125, 565 18"
            stroke="#64d6dc"
            strokeOpacity="0.6"
            strokeWidth="2.4"
          />
          {/* Base-pair rungs */}
          <g stroke="#64d6dc" strokeOpacity="0.42" strokeWidth="1.8">
            <line x1="254" y1="482" x2="310" y2="482" />
            <line x1="295" y1="436" x2="326" y2="424" />
            <line x1="358" y1="382" x2="340" y2="358" />
            <line x1="408" y1="336" x2="372" y2="306" />
            <line x1="444" y1="274" x2="404" y2="256" />
            <line x1="478" y1="218" x2="444" y2="196" />
            <line x1="528" y1="164" x2="486" y2="132" />
            <line x1="576" y1="112" x2="528" y2="74" />
          </g>
        </g>

        {/* Genomic biomarker loci */}
        {[
          [468, 175, 6.5],
          [395, 275, 5],
          [528, 164, 5],
          [326, 424, 4.5],
          [545, 295, 4],
          [138, 124, 4],
        ].map(([cx, cy, r], idx) => (
          <g key={`mol-${idx}`}>
            <circle cx={cx} cy={cy} r={r * 2.8} fill="#26c7d9" fillOpacity="0.2" />
            <circle cx={cx} cy={cy} r={r} fill="#9ff1f7" />
          </g>
        ))}
      </svg>
    );
  }

  // Exporters to USA / Global Trade theme
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 640 520"
      preserveAspectRatio="xMidYMid slice"
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <linearGradient id="trade-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#071b33" />
          <stop offset="52%" stopColor="#0a3854" />
          <stop offset="100%" stopColor="#096c79" />
        </linearGradient>
        <radialGradient id="trade-glow" cx="76%" cy="38%" r="52%">
          <stop offset="0%" stopColor="#26c7d9" stopOpacity="0.36" />
          <stop offset="100%" stopColor="#071b33" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="640" height="520" fill="url(#trade-bg)" />
      <rect width="640" height="520" fill="url(#trade-glow)" />

      {/* Subtle global latitude / longitude wireframe */}
      <g fill="none" stroke="#26c7d9" strokeOpacity="0.2" strokeWidth="1.25">
        <circle cx="485" cy="235" r="205" />
        <ellipse cx="485" cy="235" rx="138" ry="205" />
        <ellipse cx="485" cy="235" rx="68" ry="205" />
        <ellipse cx="485" cy="235" rx="205" ry="74" />
        <ellipse cx="485" cy="235" rx="205" ry="142" />
        <line x1="280" y1="235" x2="690" y2="235" />
      </g>

      {/* Container / port logistics geometric telemetry motif */}
      <g fill="none" stroke="#64d6dc" strokeOpacity="0.18" strokeWidth="1.2">
        <rect x="44" y="64" width="66" height="24" rx="3" />
        <rect x="118" y="64" width="44" height="24" rx="3" />
        <rect x="44" y="96" width="94" height="24" rx="3" />
        <rect x="44" y="128" width="54" height="24" rx="3" />
      </g>

      {/* Transcontinental India -> USA trade corridor arcs */}
      <g fill="none" strokeLinecap="round">
        <path
          d="M 88 370 Q 285 95, 520 162"
          stroke="#26c7d9"
          strokeOpacity="0.85"
          strokeWidth="2.8"
        />
        <path
          d="M 155 415 Q 350 185, 565 235"
          stroke="#64d6dc"
          strokeOpacity="0.58"
          strokeDasharray="6 6"
          strokeWidth="2"
        />
        <path
          d="M 248 442 Q 405 270, 520 162"
          stroke="#26c7d9"
          strokeOpacity="0.42"
          strokeWidth="1.6"
        />
      </g>

      {/* Export Origin & US Gateway Hubs */}
      {[
        [520, 162, 6.5],
        [565, 235, 5],
        [426, 194, 4],
        [248, 442, 4.5],
        [88, 370, 5.5],
      ].map(([cx, cy, r], idx) => (
        <g key={`hub-${idx}`}>
          <circle cx={cx} cy={cy} r={r * 2.8} fill="#26c7d9" fillOpacity="0.22" />
          <circle cx={cx} cy={cy} r={r} fill="#9ff1f7" />
        </g>
      ))}
    </svg>
  );
}
