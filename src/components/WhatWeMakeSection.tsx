import Image from "next/image";

function CollageBackdrop() {
  return (
    <svg
      className="cm-collage-svg"
      viewBox="0 0 760 430"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="cmBlueBody" x1="80" y1="40" x2="660" y2="340" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0929f6" />
          <stop offset="100%" stopColor="#051fe3" />
        </linearGradient>
        <radialGradient id="cmPinkLeft" cx="28%" cy="55%" r="55%">
          <stop offset="0%" stopColor="#ff9b8b" />
          <stop offset="48%" stopColor="#d870a8" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#0929f6" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="cmRightCap" x1="520" y1="20" x2="682" y2="112" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7c56e8" />
          <stop offset="55%" stopColor="#f38b7d" />
          <stop offset="100%" stopColor="#f6b29f" />
        </linearGradient>
        <linearGradient id="cmOrbGrad" x1="376" y1="138" x2="412" y2="176" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#a78bfa" />
          <stop offset="100%" stopColor="#3b36e8" />
        </linearGradient>
        <filter id="cmShadow" x="-10%" y="-10%" width="120%" height="125%">
          <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#0b1d52" floodOpacity="0.14" />
        </filter>
      </defs>

      {/* Top-right coral/purple pill tail behind pickaxe */}
      <rect x="504" y="18" width="176" height="94" rx="47" fill="url(#cmRightCap)" />

      {/* Unified cobalt blue structural backing */}
      <g filter="url(#cmShadow)">
        <rect x="230" y="18" width="290" height="94" rx="47" fill="url(#cmBlueBody)" />
        <rect x="74" y="112" width="380" height="90" rx="45" fill="url(#cmBlueBody)" />
        <rect x="74" y="112" width="230" height="90" rx="45" fill="url(#cmPinkLeft)" />
        <rect x="164" y="202" width="248" height="92" rx="46" fill="url(#cmBlueBody)" />
        <rect x="304" y="306" width="258" height="92" rx="46" fill="url(#cmBlueBody)" />
      </g>

      {/* White peanut metaball connector in Row 2 */}
      <path
        d="M 334 114 C 356 114 366 130 392 130 C 414 130 434 128 434 157 C 434 186 414 184 392 184 C 366 184 356 200 334 200 C 312 200 306 182 306 157 C 306 132 312 114 334 114 Z"
        fill="#ffffff"
      />
      <circle cx="394" cy="157" r="19" fill="url(#cmOrbGrad)" />

      {/* Dashed curved arrow from Make This dot into Row 4 */}
      <path
        d="M 632 248 H 668 Q 694 248 694 274 V 326 Q 694 352 668 352 H 512"
        stroke="#3748ea"
        strokeWidth="1.4"
        strokeDasharray="3.5 3.5"
        strokeLinecap="round"
      />
      <circle cx="628" cy="248" r="7.5" fill="#fbbf24" />
      <circle cx="628" cy="248" r="3.5" fill="#1e293b" />
    </svg>
  );
}

function CreativePill() {
  return (
    <div className="cm-pill cm-pill-creative cm-hover-piece" aria-hidden="true">
      Creative
    </div>
  );
}

function PickaxeBadge() {
  return (
    <div className="cm-badge cm-badge-pickaxe cm-hover-piece" aria-hidden="true">
      <svg viewBox="0 0 64 64" fill="none">
        <circle cx="32" cy="32" r="30" fill="#ffffff" />
        <path d="M12 46c4-9 11-16 19-16 7 0 11 5 16 11 3 4 4 7 4 9H12Z" fill="#f59e0b" />
        <path d="M22 48c3-7 8-12 14-12 4 0 8 4 11 12H22Z" fill="#d97706" />
        <path d="M26 24l18 18" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
        <path d="M20 31c2-9 9-15 19-17l2 4c-7 3-12 8-15 15l-6-2Z" fill="#94a3b8" />
        <circle cx="24" cy="18" r="2" fill="#fbbf24" />
        <circle cx="31" cy="14" r="1.5" fill="#f59e0b" />
      </svg>
    </div>
  );
}

function MindsLabel() {
  return (
    <div className="cm-minds-text cm-hover-piece" aria-hidden="true">
      Minds
    </div>
  );
}

function ProblemSolutionBadge() {
  return (
    <div className="cm-speech-bubble cm-hover-piece" aria-hidden="true">
      <div className="cm-speech-pill">
        <span className="cm-speech-dots">
          <i className="cm-sd-red" />
          <i className="cm-sd-green" />
        </span>
        <span className="cm-speech-labels">
          <strong>
            <span className="cm-bang">!</span> Problem
          </strong>
          <span>Solution</span>
        </span>
      </div>
    </div>
  );
}

function WheelBadge() {
  return (
    <div className="cm-badge cm-badge-wheel cm-hover-piece" aria-hidden="true">
      <svg viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="10" stroke="#ffffff" strokeWidth="2.4" />
        <circle cx="24" cy="24" r="3" fill="#ffffff" />
        <path
          d="M24 9v30M9 24h30M13.4 13.4l21.2 21.2M34.6 13.4 13.4 34.6"
          stroke="#ffffff"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

function MakeThisPill() {
  return (
    <div className="cm-pill cm-pill-makethis cm-hover-piece" aria-hidden="true">
      Make this
    </div>
  );
}

function AvatarBadge() {
  return (
    <div className="cm-trio-avatar cm-hover-piece" aria-hidden="true">
      <Image src="/avatar-3.webp" alt="" width={140} height={140} />
    </div>
  );
}

function GreenBadge() {
  return (
    <div className="cm-trio-green cm-hover-piece" aria-hidden="true">
      <svg viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="12" stroke="#ffffff" strokeWidth="1.8" />
        <circle cx="15" cy="17" r="3.2" fill="#ffffff" />
      </svg>
    </div>
  );
}

function ArrowBadge() {
  return (
    <div className="cm-trio-arrow cm-hover-piece" aria-hidden="true">
      <svg viewBox="0 0 48 48" fill="none">
        <path
          d="M30 14c-4.5 5.5-9.5 8.5-15 10 5.5 1.5 10.5 4.5 15 10"
          stroke="#2838eb"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

const DOODLES = [
  { name: "spark", path: "M20 4q0 15-15 16 15 0 15 15 1-15 15-15Q20 19 20 4Z M34 4v8m-4-4h8" },
  { name: "loop", path: "M4 29c13 1 27-9 19-17S9 23 27 26l9-2m-7-4 7 4-5 6" },
  { name: "waves", path: "M4 15q4-7 8 0t8 0 8 0 8 0M4 25q4-7 8 0t8 0 8 0 8 0" },
  { name: "orbit", path: "M27 20c0 6-4 11-10 11S7 26 7 20 11 9 17 9s10 5 10 11ZM4 30c-5-4 25-24 32-20 7 5-24 25-32 20Z" },
  { name: "rays", path: "m10 24-6-8m15 3-2-13m11 13 6-10m-3 19 6-1" },
  { name: "asterisk", path: "M20 6v29M7 13l26 15M7 28l26-15" },
  { name: "spiral", path: "M20 21c5 4 10-4 5-8-7-6-17 2-14 10 4 11 21 12 26 2" },
  { name: "star", path: "m19 4 5 11 12 2-9 8 2 12-10-6-11 5 3-11-8-9 12-1Z" },
] as const;

function CollageDoodles() {
  return (
    <div className="cm-doodles" aria-hidden="true">
      {DOODLES.map(({ name, path }) => (
        <svg
          key={name}
          className={`cm-doodle cm-doodle-${name}`}
          viewBox="0 0 40 40"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d={path} />
        </svg>
      ))}
    </div>
  );
}

export function WhatWeMakeSection() {
  return (
    <section
      className="creative-mines"
      id="what-we-make"
      aria-labelledby="creative-mines-title"
    >
      <CollageDoodles />
      <div className="creative-mines-inner">
        <h2 id="creative-mines-title" className="cm-eyebrow" data-reveal="rise">
          What We Make
        </h2>
        {/* Decorative confetti dots */}
        <span className="cm-dot cm-dot-1" aria-hidden="true" />
        <span className="cm-dot cm-dot-2" aria-hidden="true" />
        <span className="cm-dot cm-dot-3" aria-hidden="true" />
        <span className="cm-dot cm-dot-4" aria-hidden="true" />
        <span className="cm-dot cm-dot-5" aria-hidden="true" />
        <span className="cm-dot cm-dot-6" aria-hidden="true" />

        {/* Main 4-row pill & metaball collage */}
        <div className="cm-collage" data-reveal="next">
          <p className="sr-only">Creative Minds Make This</p>

          <CollageBackdrop />

          {/* Row 1: Creative white pill + Pickaxe badge */}
          <CreativePill />

          <PickaxeBadge />

          {/* Row 2: Minds text + Green Problem/Solution speech bubble */}
          <MindsLabel />

          <ProblemSolutionBadge />

          {/* Row 3: Purple wheel badge + Make this white pill */}
          <WheelBadge />

          <MakeThisPill />

          {/* Row 4: Bottom trio badges */}
          <AvatarBadge />

          <GreenBadge />

          <ArrowBadge />
        </div>
      </div>
    </section>
  );
}
