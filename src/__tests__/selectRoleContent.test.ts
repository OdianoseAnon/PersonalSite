// Behaviour tests for the role selector: deterministic ordering, disclosure limits and tier splitting.
import { describe, expect, it } from 'vitest';
import { cvData } from '../cv/cvData';
import type { RoleId } from '../cv/types';
import {
  DEFAULT_ROLE,
  ROLE_IDS,
  isRoleId,
  resolveRoleId,
  roleModeList,
  roleModes,
} from '../modes/roleModes';
import {
  COURSEWORK_LIMIT,
  EXPERIENCE_LEAD_ID,
  PROJECT_LIMIT,
  experienceInScope,
  rankByRole,
  selectRoleContent,
} from '../modes/selectRoleContent';

describe('roleModes registry', () => {
  it('registers seven distinct modes in the documented order', () => {
    expect(ROLE_IDS).toHaveLength(7);
    expect(roleModeList.map((mode) => mode.id)).toEqual(ROLE_IDS);
    expect(new Set(roleModeList.map((mode) => mode.label)).size).toBe(7);
  });

  it('gives every mode a label, short label and one or two recruiter-grade sentences', () => {
    for (const mode of roleModeList) {
      expect(mode.label.length, mode.id).toBeGreaterThan(0);
      expect(mode.shortLabel.length, mode.id).toBeGreaterThan(0);
      expect(mode.summary.length, mode.id).toBeGreaterThanOrEqual(1);
      expect(mode.summary.length, mode.id).toBeLessThanOrEqual(2);
      for (const sentence of mode.summary) {
        expect(sentence.length, mode.id).toBeGreaterThan(40);
        expect(sentence.endsWith('.'), mode.id).toBe(true);
        expect(sentence, mode.id).not.toMatch(/\b(I|my|me)\b/);
      }
    }
  });

  it('labels the frontend mode Web Developer / Frontend Engineer with the supplied two sentence summary', () => {
    expect(roleModes.frontend.label).toBe('Web Developer / Frontend Engineer');
    expect(roleModes.frontend.shortLabel).toBe('Frontend');
    expect(roleModes.frontend.summary).toEqual([
      'We make decisions on how layout, contrast, visual hierarchy, and button placement can improve a user experience navigating a website.',
      'From Figma prototypes to fully deployed pages, web developers ensure responsive and accessible designs and communicate with the backend through HTTP requests and API calls.',
    ]);
  });

  it('resolves unknown, empty and null slugs to the documented default', () => {
    expect(resolveRoleId('qa')).toBe('qa');
    expect(resolveRoleId('nope')).toBe(DEFAULT_ROLE);
    expect(resolveRoleId('')).toBe(DEFAULT_ROLE);
    expect(resolveRoleId(null)).toBe(DEFAULT_ROLE);
    expect(resolveRoleId(undefined)).toBe(DEFAULT_ROLE);
    expect(isRoleId('bi')).toBe(true);
    expect(isRoleId('BI')).toBe(false);
    expect(DEFAULT_ROLE).toBe('research');
  });
});

describe('rankByRole', () => {
  it('orders by role weight and keeps data order on ties', () => {
    const records = [
      { id: 'a', emphasis: { data: 2 } },
      { id: 'b', emphasis: { data: 5 } },
      { id: 'c', emphasis: { data: 2 } },
      { id: 'd', emphasis: {} },
    ];
    expect(rankByRole(records, 'data').map((record) => record.id)).toEqual(['b', 'a', 'c', 'd']);
  });

  it('does not mutate the source array', () => {
    const records = [
      { id: 'a', emphasis: { qa: 1 } },
      { id: 'b', emphasis: { qa: 4 } },
    ];
    const snapshot = records.map((record) => record.id);
    rankByRole(records, 'qa');
    expect(records.map((record) => record.id)).toEqual(snapshot);
  });
});

describe('selectRoleContent', () => {
  it('caps coursework at six items, projects at three and keeps the other ranked lists whole', () => {
    for (const role of ROLE_IDS) {
      const content = selectRoleContent(cvData, role);
      expect(content.coursework, role).toHaveLength(COURSEWORK_LIMIT);
      expect(content.projects, role).toHaveLength(PROJECT_LIMIT);
      expect(content.publications, role).toHaveLength(cvData.publications.length);
      expect(content.skillGroups, role).toHaveLength(cvData.skillsByRole[role].length);
      expect(content.concentrations, role).toHaveLength(cvData.education.concentrations.length);
    }
  });

  it('prunes and orders projects per role so only the three that prove that role are shown', () => {
    const order = (role: RoleId) =>
      selectRoleContent(cvData, role).projects.map((project) => project.id);
    expect(order('research')).toEqual(['apptracker', 'peacebridge', 'solar']);
    expect(order('data')).toEqual(['pipeline', 'apptracker', 'progress']);
    expect(order('dataquality')).toEqual(['pipeline', 'apptracker', 'vstop']);
    expect(order('support')).toEqual(['piratelab', 'ethernet', 'storefront']);
    expect(order('bi')).toEqual(['solar', 'vstop', 'pipeline']);
    expect(order('qa')).toEqual(['vstop', 'testpipeline', 'pipeline']);
    expect(order('frontend')).toEqual(['impressedbyrenee', 'vstop', 'storefront']);
  });

  it('gives every project a plain topic instead of an all caps deck code', () => {
    for (const project of cvData.projects) {
      expect(project.surface, project.id).not.toBe(project.surface.toUpperCase());
      expect(project.surface.split(' ').every((word) => word.length > 1), project.id).toBe(true);
    }
    const research = selectRoleContent(cvData, 'research').projects.map((project) => project.name);
    expect(research).toEqual(['AppTracker.AI', 'PeaceBridge AI', 'Solar Cost Model']);
    const frontend = selectRoleContent(cvData, 'frontend').projects.map((project) => project.name);
    expect(frontend).toEqual([
      'Impressed by Renee',
      'VSTOP RLA Tool',
      'Client Storefront and Office Dashboard',
    ]);
    const frontendTopics = selectRoleContent(cvData, 'frontend').projects.map((project) => project.surface);
    expect(frontendTopics).toEqual(['Content management', 'Web accessibility', 'Web commerce']);
  });

  it('serves technical skills per role from skillsByRole instead of one shared matrix', () => {
    const labels = (role: RoleId) =>
      selectRoleContent(cvData, role).skillGroups.map((group) => group.label);
    const items = (role: RoleId) =>
      selectRoleContent(cvData, role).skillGroups.flatMap((group) => group.items);
    expect(labels('research')).toEqual([
      'Programming languages',
      'Methodology',
      'Version control and deployment',
      'Software',
      'Libraries and frameworks',
    ]);
    expect(labels('data')).toEqual([
      'Programming languages',
      'Methodology',
      'Version control and deployment',
      'Software',
      'Libraries and frameworks',
    ]);
    expect(labels('dataquality')).toEqual([
      'Programming languages',
      'Governance and methods',
      'Version control and deployment',
      'Software',
      'Libraries and frameworks',
    ]);
    expect(labels('support')).toEqual([
      'Systems and networking',
      'Support operations',
      'Version control and deployment',
      'Software',
      'Programming languages',
    ]);
    expect(labels('bi')).toEqual([
      'Programming languages',
      'Methodology',
      'Version control and deployment',
      'Software',
      'Libraries and frameworks',
    ]);
    expect(labels('qa')).toEqual([
      'Testing frameworks',
      'Testing methods',
      'Version control and deployment',
      'Software',
      'Programming languages',
    ]);
    expect(labels('frontend')).toEqual([
      'Design and Prototyping',
      'Frontend and Styling',
      'PHP and CMS Stack',
      'Deployment and Collaboration',
    ]);
    expect(items('frontend')).toContain('Figma');
    expect(items('frontend')).toContain('Responsive Grid Systems');
    expect(items('frontend')).toContain('Decap CMS');
    expect(items('frontend')).toContain('Pull Request Reviews');
    expect(items('support')).toContain('Active Directory Domain Services');
    expect(items('support')).toContain('IPv4 subnetting');
    expect(items('support')).not.toContain('Data engineering');
    expect(items('qa')).toContain('pytest');
    expect(items('research')).not.toContain('Jenkins');
    for (const role of ROLE_IDS) {
      expect(selectRoleContent(cvData, role).skillGroups.every((group) => group.items.length > 0)).toBe(
        true,
      );
    }
  });

  it('leads coursework with the most relevant class per role', () => {
    const lead = (role: RoleId) => selectRoleContent(cvData, role).coursework[0].id;
    expect(lead('research')).toBe('cs466');
    expect(lead('data')).toBe('cs421');
    expect(lead('dataquality')).toBe('cs495');
    expect(lead('support')).toBe('cs322');
    expect(lead('bi')).toBe('cs421');
    expect(lead('qa')).toBe('cs322');
    expect(lead('frontend')).toBe('cs311');
  });

  it('leads the frontend coursework with the web and interaction classes', () => {
    const codes = selectRoleContent(cvData, 'frontend').coursework.map((course) => course.code);
    expect(codes).toEqual(['CS 311 / 312', 'CS 495', 'CS 445', 'CS 121', 'CS 418', 'CS 322']);
    const concentrations = selectRoleContent(cvData, 'frontend').concentrations.map((item) => item.label);
    expect(concentrations[0]).toBe('Web and Mobile Application Development');
  });

  it('shows the CT systems and networking classes in the support coursework view only', () => {
    const codes = (role: RoleId) =>
      selectRoleContent(cvData, role).coursework.map((course) => course.code);
    expect(codes('support')).toEqual(['CS 322', 'CS 416', 'CS 316', 'CT 111', 'CT 210', 'CT 211']);
    for (const role of ROLE_IDS.filter((id) => id !== 'support')) {
      expect(codes(role), role).not.toContain('CT 111');
      expect(codes(role), role).not.toContain('CT 210');
      expect(codes(role), role).not.toContain('CT 211');
    }
  });

  it('splits experience into primary and secondary disclosure tiers', () => {
    for (const role of ROLE_IDS) {
      const content = selectRoleContent(cvData, role);
      expect(content.experiencePrimary.every((entry) => entry.tier === 'primary'), role).toBe(true);
      expect(content.experienceSecondary.every((entry) => entry.tier === 'secondary'), role).toBe(
        true,
      );
      expect(content.experiencePrimary.length + content.experienceSecondary.length).toBe(
        cvData.experience.filter((entry) => !entry.roles || entry.roles.includes(role)).length,
      );
    }
    expect(
      selectRoleContent(cvData, 'dataquality').experiencePrimary.map((entry) => entry.id),
    ).toEqual(['lab', 'ta']);
    expect(
      selectRoleContent(cvData, 'research').experiencePrimary.map((entry) => entry.id),
    ).toEqual(['lab', 'ta']);
    expect(
      selectRoleContent(cvData, 'qa').experienceSecondary.map((entry) => entry.id),
    ).toEqual(['independent']);
  });

  it('leads experience with the Undergraduate Researcher entry in every role', () => {
    for (const role of ROLE_IDS) {
      const content = selectRoleContent(cvData, role);
      expect(content.experiencePrimary[0].id, role).toBe(EXPERIENCE_LEAD_ID);
      expect(content.experiencePrimary[0].role, role).toBe('Undergraduate Researcher');
    }
    expect(EXPERIENCE_LEAD_ID).toBe('lab');
  });

  it('scopes the Ofure design internship to the frontend mode and places it second', () => {
    const primary = (role: RoleId) =>
      selectRoleContent(cvData, role).experiencePrimary.map((entry) => entry.id);
    expect(primary('frontend')).toEqual(['lab', 'ofure', 'ta']);
    expect(
      selectRoleContent(cvData, 'frontend').experienceSecondary.map((entry) => entry.id),
    ).toEqual(['independent']);
    for (const role of ROLE_IDS.filter((id) => id !== 'frontend')) {
      expect(primary(role), role).not.toContain('ofure');
    }
    expect(experienceInScope(cvData.experience, 'frontend')).toHaveLength(cvData.experience.length);
    expect(experienceInScope(cvData.experience, 'bi')).toHaveLength(cvData.experience.length - 1);
    const ofure = cvData.experience.find((entry) => entry.id === 'ofure');
    expect(ofure?.roles).toEqual(['frontend']);
    expect(ofure?.role).toBe('Design Intern');
    expect(ofure?.org).toBe('Ofure Global International Services');
    expect(ofure?.start).toBe('Apr 2023');
    expect(ofure?.end).toBe('Aug 2023');
  });

  it('is deterministic and does not mutate the source data', () => {
    const projectOrder = cvData.projects.map((project) => project.id);
    const courseOrder = cvData.education.coursework.map((course) => course.id);
    const first = selectRoleContent(cvData, 'data');
    const second = selectRoleContent(cvData, 'data');
    expect(second).toEqual(first);
    expect(cvData.projects.map((project) => project.id)).toEqual(projectOrder);
    expect(cvData.education.coursework.map((course) => course.id)).toEqual(courseOrder);
  });

  it('falls back to the default mode for an unknown slug', () => {
    const content = selectRoleContent(cvData, 'astronaut');
    expect(content.mode.id).toBe(DEFAULT_ROLE);
    expect(content.summary).toEqual(roleModes[DEFAULT_ROLE].summary);
  });

  it('copies the summary so a consumer cannot mutate the mode registry', () => {
    const content = selectRoleContent(cvData, 'bi');
    content.summary.push('mutated');
    expect(roleModes.bi.summary).not.toContain('mutated');
  });
});
