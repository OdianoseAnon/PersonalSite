// Persistent topbar: brand mark on the left, the active role selector in the centre and the icon only utility cluster.
// No repeated name or availability strip; a utility action renders a link only when its URL exists, so a TODO_URL
// destination keeps its glyph as an inert mark with no label, no tooltip and no warning.

import type { ReactNode } from 'react';
import { uiCopy } from '../copy/uiCopy';
import { cvData } from '../cv/cvData';
import { isPendingUrl, links } from '../cv/links';
import type { RoleId } from '../cv/types';
import { resumePdfFor } from '../resume/resumeFiles';
import { ContactDialog } from './ContactDialog';
import { GitHubIcon, LinkedInIcon, ResumeIcon } from './icons';
import { RoleDropdown } from './RoleDropdown';
import { ThemeToggle } from './ThemeToggle';

interface IconActionProps {
  href: string;
  label: string;
  tooltip: string;
  children: ReactNode;
  badge?: string;
  download?: boolean;
}

function IconAction({ href, label, tooltip, children, badge, download = false }: IconActionProps) {
  const badgeNode = badge ? (
    <span className="icon-badge" aria-hidden="true">
      {badge}
    </span>
  ) : null;

  if (isPendingUrl(href)) {
    return (
      <span className="icon-btn is-pending" aria-hidden="true">
        {children}
        {badgeNode}
      </span>
    );
  }

  const external = !download;
  return (
    <a
      className="icon-btn"
      href={href}
      aria-label={label}
      title={tooltip}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : { download: '' })}
    >
      {children}
      {badgeNode}
    </a>
  );
}

export function Navbar({ role }: { role: RoleId }) {
  const { profile } = cvData;

  return (
    <header className="topbar">
      <div className="topbar-inner">
        <a className="brand" href="#top" aria-label={uiCopy.navbar.brandLabel(profile.fullName)}>
          <span className="brand-mark" aria-hidden="true">
            {uiCopy.navbar.brandMark}
          </span>
          <span className="brand-text">
            {profile.firstName} <span className="brand-last">{profile.lastName}</span>
          </span>
        </a>

        <RoleDropdown current={role} />

        <div className="icon-cluster">
          <IconAction
            href={links.linkedin}
            label={uiCopy.navbar.linkedinLabel}
            tooltip={uiCopy.navbar.linkedinTooltip}
          >
            <LinkedInIcon />
          </IconAction>
          <IconAction
            href={links.github}
            label={uiCopy.navbar.githubLabel}
            tooltip={uiCopy.navbar.githubTooltip}
          >
            <GitHubIcon />
          </IconAction>
          <IconAction
            href={resumePdfFor(role)}
            label={uiCopy.navbar.resumeLabel}
            tooltip={uiCopy.navbar.resumeTooltip}
            badge={uiCopy.navbar.resumeBadge}
            download
          >
            <ResumeIcon />
          </IconAction>
          <ContactDialog availability={profile.availability} location={profile.location} />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
