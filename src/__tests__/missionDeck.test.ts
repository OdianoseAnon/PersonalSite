// Render tests for the mission deck: live projects become external anchors and pending ones stay inert cards.
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { MissionDeck } from '../components/MissionDeck';
import { cvData } from '../cv/cvData';
import { ROLE_IDS } from '../modes/roleModes';
import { selectRoleContent } from '../modes/selectRoleContent';

const liveUrl = 'https://impressedbyrenee.yonosea.workers.dev/';

describe('MissionDeck project links', () => {
  it('renders Impressed by Renee as a new tab anchor in every role that shows it', () => {
    const visibleRoles = ROLE_IDS.filter((role) =>
      selectRoleContent(cvData, role).projects.some((project) => project.id === 'impressedbyrenee'),
    );
    expect(visibleRoles).toEqual(['frontend']);
    for (const role of visibleRoles) {
      const html = renderToStaticMarkup(
        createElement(MissionDeck, { role, projects: selectRoleContent(cvData, role).projects }),
      );
      const anchor = html.match(/<a[^>]*class="mission"[^>]*>/)?.[0] ?? '';
      expect(anchor, role).toContain(`href="${liveUrl}"`);
      expect(anchor, role).toContain('target="_blank"');
      expect(anchor, role).toContain('rel="noopener noreferrer"');
      expect(html, role).toContain('OPEN PROJECT');
      expect(html, role).not.toContain('mission-status');
      expect(html, role).not.toContain('mission-top');
      expect(html, role).not.toContain('mission-scan');
      expect(html, role).not.toContain('>LIVE<');
    }
  });

  it('keeps a project without a URL as a non clickable pending card', () => {
    const pending = cvData.projects.find((project) => project.id === 'pipeline');
    expect(pending).toBeDefined();
    const html = renderToStaticMarkup(
      createElement(MissionDeck, { role: 'data', projects: pending ? [pending] : [] }),
    );
    expect(html).toContain('<article class="mission is-pending">');
    expect(html).not.toContain('<a ');
    expect(html).not.toContain('href=');
  });
});
