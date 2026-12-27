// Role mode registry: the seven entry level positions as data, covering label, short label, summary sentences and
// the About Me paragraph. Single source of truth for what a mode is called and what it says; nothing here lays
// anything out.

import type { RoleId } from '../cv/types';

export const ROLE_IDS: RoleId[] = ['research', 'data', 'dataquality', 'support', 'bi', 'qa', 'frontend'];
export const DEFAULT_ROLE: RoleId = 'research';

export interface RoleMode {
  id: RoleId;
  label: string;
  shortLabel: string;
  descriptor: string;
  /** The hero paragraph as its two sentences: the expectation the role works against, then the loop it runs. The hero
   * band joins them into one paragraph and the page description quotes the first. No dashes, no sales phrasing, and
   * neither sentence speaks in the first person. */
  summary: string[];
  eyebrow: string;
  /** Three plain sentences for the About band: the education line, the evidence on this page, then the working style
   * that background brings to the position. */
  roleFit: string;
}

export const roleModes: Record<RoleId, RoleMode> = {
  research: {
    id: 'research',
    label: 'Research Assistant',
    shortLabel: 'Research',
    descriptor: 'pipelines · evaluation · papers',
    summary: [
      'Applied machine learning and computational research require empirical workflows that collaborators can verify and extend without guesswork.',
      'We consolidate datasets from varied sources into relational stores, ingest cleaned columns into pipelines, run experiments with logged assumptions, and report findings as reproducible benchmarks and papers.',
    ],
    eyebrow: 'Research & Engineering',
    roleFit:
      'I am a Computer Science undergraduate at Ball State University graduating in May 2027, with active research experience in the Cohen Research Lab focused on reproducible pipelines and language model evaluation. I consolidated 214 source datasets into a relational store, translated peer reviewed literature into reusable scoring rubrics, and contributed to work accepted at IDEA 2026. I bring disciplined experiment logging, clear documentation, and collaborative handoffs to research teams that need reliable empirical workflows.',
  },
  data: {
    id: 'data',
    label: 'Data Analyst',
    shortLabel: 'Data',
    descriptor: 'SQL · dashboards · metrics',
    summary: [
      'Analytical teams rely on consistent records before anyone can interpret trends or answer operational questions.',
      'We gather raw tables across sources, standardize schemas and validation checks, query the resulting datasets, and report findings in clear summaries and views.',
    ],
    eyebrow: 'Data & Analytics',
    roleFit:
      'I am a Computer Science undergraduate at Ball State University graduating in May 2027, experienced in turning messy, multi source records into query ready relational tables and clear operational reporting. In the Cohen Research Lab and as a teaching assistant for over 200 students, I built recurring extract and schema check jobs, Streamlit tracking views, and standardized metric definitions. I pair SQL, Python, and Pandas fluency with careful validation so stakeholders can trust the numbers behind every decision.',
  },
  dataquality: {
    id: 'dataquality',
    label: 'Data Quality and Data Governance',
    shortLabel: 'Data quality',
    descriptor: 'validation · definitions · audits',
    summary: [
      'Data systems lose trust quickly when schemas drift or source lineage goes untracked.',
      'We define field rules and retention constraints, run validation and deduplication checks on incoming records, and report data health and exceptions before downstream use.',
    ],
    eyebrow: 'Data Quality & Governance',
    roleFit:
      'I am a Computer Science undergraduate at Ball State University graduating in May 2027, focused on data integrity, lineage, and repeatable validation gates before records reach downstream users. Across 214 ingested research datasets and local first application specifications, I have designed column definitions, contract checks, retention math, and auditable change rules. I work closely with engineering and domain teammates to prevent silent schema drift and keep shared tables traceable and clean.',
  },
  support: {
    id: 'support',
    label: 'Technical Support Specialist',
    shortLabel: 'Support',
    descriptor: 'systems · networks · troubleshooting',
    summary: [
      'Production environments stay usable when incidents are isolated methodically rather than patched by trial and error.',
      'We collect logs and reproduction details, verify system and network state, apply targeted fixes or escalations, and report resolution steps for future handoffs.',
    ],
    eyebrow: 'Support & Systems',
    roleFit:
      'I am a Computer Science undergraduate at Ball State University graduating in May 2027, with hands on experience troubleshooting Linux and Windows environments, networking, and student developer workflows. I run self hosted Proxmox and Docker services, support over 200 students across Java and Python coursework, and write concise runbooks that speed up root cause isolation. I focus on calm incident triage, clear escalation documentation, and repeatable fixes that keep teams and users running.',
  },
  bi: {
    id: 'bi',
    label: 'Business Intelligence',
    shortLabel: 'BI',
    descriptor: 'models · decisions',
    summary: [
      'Leadership reviews stall when metrics are reconciled differently across teams and spreadsheets.',
      'We pull operational records into governed models, verify definitions and refresh logic, and report performance through shared views and concise summaries.',
    ],
    eyebrow: 'Business Intelligence',
    roleFit:
      'I am a Computer Science undergraduate at Ball State University graduating in May 2027, experienced in connecting raw operational data to clean KPI definitions and stakeholder dashboards. From energy cost modeling across 36 sites to live web storefront reporting and student cohort trackers, I build structured SQL and Python views that replace manual spreadsheet stitching. I care about metric reconciliation, clear labels, and reproducible refreshes so leaders can review performance with confidence.',
  },
  qa: {
    id: 'qa',
    label: 'QA Tester',
    shortLabel: 'QA',
    descriptor: 'coverage · edge cases · CI',
    summary: [
      'Release confidence depends on finding defects before changes reach users.',
      'We trace requirements into test cases and automated checks, execute targeted runs across environments, and report failures with reproduction steps so fixes can be verified.',
    ],
    eyebrow: 'Quality Engineering',
    roleFit:
      'I am a Computer Science undergraduate at Ball State University graduating in May 2027, focused on catching regressions, validating edge cases, and keeping release gates reliable before code ships. My experience spans pytest and JUnit suites, CI build checks, offline resilient state testing, and structured manual regression scripts with clear severity triage. I document exact reproduction steps and collaborate closely with developers so defects are isolated quickly and fixed cleanly.',
  },
  frontend: {
    id: 'frontend',
    label: 'Web Developer / Frontend Engineer',
    shortLabel: 'Frontend',
    descriptor: 'interfaces · accessibility · builds',
    summary: [
      'We make decisions on how layout, contrast, visual hierarchy, and button placement can improve a user experience navigating a website.',
      'From Figma prototypes to fully deployed pages, web developers ensure responsive and accessible designs and communicate with the backend through HTTP requests and API calls.',
    ],
    eyebrow: 'Frontend & Design',
    roleFit:
      'I am a Computer Science undergraduate at Ball State University graduating in May 2027, with frontend engineering, UI prototyping, and design intern experience spanning Ofure Global International Services and the Cohen Research Lab. I build responsive web interfaces in React, TypeScript, HTML, CSS, and JavaScript, pairing Figma wireframing and accessibility checks with clean Git and CI/CD deployment workflows. I focus on turning design mockups into fast, user friendly applications that non technical stakeholders can navigate and maintain with confidence.',
  },
};

export const roleModeList: RoleMode[] = ROLE_IDS.map((id) => roleModes[id]);

export const isRoleId = (value: string | null | undefined): value is RoleId =>
  typeof value === 'string' && (ROLE_IDS as string[]).includes(value);

/** Unknown or missing mode slugs fall back to the documented default instead of throwing in the render path. */
export const resolveRoleId = (value: string | null | undefined): RoleId =>
  isRoleId(value) ? value : DEFAULT_ROLE;
