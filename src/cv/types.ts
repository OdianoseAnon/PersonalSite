// CV data model: plain TypeScript types shared by the content module, the role selector and the section views.
// Emphasis is data, not code: each role scores records 0-5 and the selector sorts on those scores.

export type RoleId = 'research' | 'data' | 'dataquality' | 'support' | 'bi' | 'qa' | 'frontend';

export type Emphasis = Partial<Record<RoleId, number>>;

export interface CourseworkItem {
  id: string;
  code: string;
  title: string;
  emphasis: Emphasis;
}

export interface HonourItem {
  label: string;
  detail: string;
  emphasis: Emphasis;
}

export interface ConcentrationItem {
  label: string;
  emphasis: Emphasis;
}

export interface EducationRecord {
  institution: string;
  degree: string;
  minor: string;
  start: string;
  expected: string;
  gpa: string;
  gpaScale: string;
  concentrations: ConcentrationItem[];
  honours: HonourItem[];
  coursework: CourseworkItem[];
}

export interface ExperienceEntry {
  id: string;
  role: string;
  org: string;
  start: string;
  end: string;
  tier: 'primary' | 'secondary';
  /** When present, the entry renders only in these modes, for example a design internship that only the
   * frontend deck claims. Absent means every mode reads the entry. */
  roles?: RoleId[];
  summary: string;
  bullets: string[];
  emphasis: Emphasis;
}

export interface ProjectEntry {
  id: string;
  code: string;
  name: string;
  thesis: string;
  /** Software only: languages, libraries, frameworks and products. No disciplines or concepts. */
  tech: string[];
  outcome: string;
  /** Plain topic for the third detail row, for example Data ingestion. Never a compound deck code. */
  surface: string;
  url: string;
  emphasis: Emphasis;
}

export interface PublicationEntry {
  id: string;
  title: string;
  venue: string;
  status: string;
  scope: string;
  url: string;
  emphasis: Emphasis;
}

export interface SkillGroup {
  id: string;
  label: string;
  /** Concrete keywords only: languages, tools and named techniques the role actually uses. */
  items: string[];
}

export interface CvProfile {
  firstName: string;
  lastName: string;
  fullName: string;
  location: string;
  availability: string;
  leadership: string[];
}

export interface CvData {
  profile: CvProfile;
  education: EducationRecord;
  experience: ExperienceEntry[];
  projects: ProjectEntry[];
  publications: PublicationEntry[];
  /** Technical skills are per mode: each role reads only its own rows, in its own order. */
  skillsByRole: Record<RoleId, SkillGroup[]>;
}
