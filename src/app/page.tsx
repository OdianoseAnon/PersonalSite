// Home route: server-renders the CV bands for the requested role mode (?mode=) in one fixed recruiter order.
// The DOM order below is the Research Assistant order; modes only change copy, emphasis and palette.
import type { Metadata } from 'next';
import { AboutSection, SkillsSection } from '../components/CvSections/SkillsAboutSection';
import { EducationSection } from '../components/CvSections/EducationSection';
import { ExperienceSection } from '../components/CvSections/ExperienceSection';
import { HeroGate } from '../components/CvSections/HeroGate';
import { ProjectsSection } from '../components/CvSections/ProjectsSection';
import { PublicationsSection } from '../components/CvSections/PublicationsSection';
import { ModeTakeover } from '../components/ModeTakeover';
import { Navbar } from '../components/Navbar';
import { SectionRail } from '../components/SectionRail';
import { uiCopy } from '../copy/uiCopy';
import { cvData } from '../cv/cvData';
import { resolveRoleId, roleModes } from '../modes/roleModes';
import { selectRoleContent } from '../modes/selectRoleContent';

interface HomePageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

const readModeParam = (value: string | string[] | undefined): string | undefined =>
  Array.isArray(value) ? value[0] : value;

export async function generateMetadata({ searchParams }: HomePageProps): Promise<Metadata> {
  const params = await searchParams;
  const mode = roleModes[resolveRoleId(readModeParam(params.mode))];
  return uiCopy.viewMetadata(cvData.profile.fullName, mode.label, mode.summary[0]);
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const params = await searchParams;
  const role = resolveRoleId(readModeParam(params.mode));
  const content = selectRoleContent(cvData, role);

  return (
    <>
      <a className="skip-link" href="#education">
        {uiCopy.skipLink}
      </a>

      <ModeTakeover />
      <Navbar role={role} />
      <SectionRail />

      <main className="cv" id="cv">
        <HeroGate content={content} />
        <EducationSection content={content} />
        <ExperienceSection content={content} />
        <ProjectsSection content={content} />
        <PublicationsSection content={content} />
        <SkillsSection content={content} />
        <AboutSection content={content} />
      </main>
    </>
  );
}
