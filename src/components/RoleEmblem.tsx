// Role emblems: one geometric SVG mark per role on a shared 200-unit grid, used as the navbar glyph and hero panel.
// Decorative only: the same art scales from the 18px trigger glyph to the framed emblem, tinted by role tokens.

import type { ReactNode } from 'react';
import type { RoleId } from '../cv/types';

export interface RoleEmblemProps {
  role: RoleId;
  label: string;
}

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

const ART: Record<RoleId, ReactNode> = {
  // Research: concentric evaluation rings crossed by one tilted orbit, with the evaluated point at the centre.
  research: (
    <>
      <circle cx="100" cy="100" r="62" />
      <circle cx="100" cy="100" r="34" className="art-detail" strokeDasharray="5 7" />
      <ellipse cx="100" cy="100" rx="84" ry="30" transform="rotate(-24 100 100)" />
      <line x1="100" y1="30" x2="100" y2="54" />
      <line x1="100" y1="146" x2="100" y2="170" />
      <circle cx="100" cy="100" r="6" className="art-solid" />
      <circle cx="177" cy="66" r="5" className="art-solid" />
    </>
  ),
  // Data: four query-result bars on measured axes, with a single trend line reading across them.
  data: (
    <>
      <line x1="34" y1="156" x2="166" y2="156" />
      <line x1="34" y1="40" x2="34" y2="156" />
      <rect x="46" y="110" width="18" height="46" />
      <rect x="76" y="84" width="18" height="72" />
      <rect x="106" y="120" width="18" height="36" />
      <rect x="136" y="58" width="18" height="98" />
      <polyline points="55,96 85,70 115,106 145,44" className="art-detail" />
    </>
  ),
  // Data quality: a toothed control gear inside a dashed control loop, the rule checked before the load.
  dataquality: (
    <>
      <circle cx="100" cy="100" r="72" className="art-detail" strokeDasharray="8 10" />
      <circle cx="100" cy="100" r="40" />
      <path d="M140 100h14M128.3 128.3l9.9 9.9M100 140v14M71.7 128.3l-9.9 9.9M60 100H46M71.7 71.7l-9.9-9.9M100 60V46M128.3 71.7l9.9-9.9" />
      <circle cx="100" cy="100" r="18" className="art-detail" />
    </>
  ),
  // Support: a core node fanned out to six edge nodes, the topology of one documented system.
  support: (
    <>
      <path d="M100 104V40M100 104l52-34M100 104l52 34M100 104v66M100 104L48 138M100 104L48 70" />
      <rect x="94" y="34" width="12" height="12" />
      <rect x="146" y="64" width="12" height="12" />
      <rect x="146" y="132" width="12" height="12" />
      <rect x="94" y="164" width="12" height="12" />
      <rect x="42" y="132" width="12" height="12" />
      <rect x="42" y="64" width="12" height="12" />
      <rect x="91" y="95" width="18" height="18" className="art-solid" />
    </>
  ),
  // BI: two stacked trend surfaces over an axis pair, the modelled metric climbing toward the top right.
  bi: (
    <>
      <line x1="36" y1="40" x2="36" y2="164" />
      <line x1="36" y1="164" x2="164" y2="164" />
      <line x1="36" y1="120" x2="164" y2="120" strokeDasharray="4 8" />
      <line x1="36" y1="78" x2="164" y2="78" strokeDasharray="4 8" />
      <polyline points="48,150 84,130 112,138 152,92" />
      <polyline points="48,140 78,106 106,120 152,58" className="art-detail" />
      <circle cx="152" cy="58" r="5" className="art-solid" />
    </>
  ),
  // QA: a reticle frame with a passed check inside it.
  qa: (
    <>
      <path d="M46 74V46h28M126 46h28v28M154 126v28h-28M74 154H46v-28" />
      <line x1="100" y1="30" x2="100" y2="62" />
      <line x1="100" y1="138" x2="100" y2="170" />
      <line x1="30" y1="100" x2="62" y2="100" />
      <line x1="138" y1="100" x2="170" y2="100" />
      <path d="M74 102l19 19 33-41" className="art-detail" />
    </>
  ),
  // Frontend: a browser window holding one responsive layout, a header bar over two cards and a full width band.
  frontend: (
    <>
      <rect x="26" y="44" width="148" height="112" rx="4" />
      <line x1="26" y1="66" x2="174" y2="66" />
      <circle cx="40" cy="55" r="4" className="art-solid" />
      <line x1="54" y1="55" x2="126" y2="55" className="art-detail" strokeDasharray="5 7" />
      <rect x="42" y="80" width="52" height="26" />
      <rect x="106" y="80" width="52" height="26" className="art-detail" />
      <rect x="42" y="118" width="116" height="24" className="art-detail" />
    </>
  ),
};

/** Small inline glyph for the position switcher trigger and its menu options. */
export function RoleGlyph({ role, className = '' }: { role: RoleId; className?: string }) {
  return (
    <svg
      className={`role-glyph ${className}`.trim()}
      viewBox="0 0 200 200"
      aria-hidden="true"
      focusable="false"
    >
      <g {...stroke}>{ART[role]}</g>
    </svg>
  );
}

/** Framed hero emblem: the role mark at poster scale under the active role title, with no status or telemetry strings. */
export function RoleEmblem({ role, label }: RoleEmblemProps) {
  return (
    <aside className="emblem" aria-hidden="true">
      <div className="emblem-strip">
        <span>{label}</span>
      </div>
      <svg className="emblem-svg" viewBox="0 0 200 200" role="presentation" focusable="false">
        <g {...stroke}>{ART[role]}</g>
      </svg>
    </aside>
  );
}
