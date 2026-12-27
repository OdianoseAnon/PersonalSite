// External destinations in one place: TODO_URL marks a link that has no published target yet.
// A destination that still carries TODO_URL renders as an inert mark instead of a dead or invented link.

export const TODO_URL = 'TODO_URL';

export const isPendingUrl = (url: string): boolean => url.trim() === '' || url === TODO_URL;

/** Direct contact address and the subject line every compose route carries. */
export const contactEmail = 'odianose.anon@bsu.edu';
export const contactSubject = 'Potential Recruiter Inquiry';

export const links = {
  linkedin: 'https://www.linkedin.com/in/odianose-anon-/',
  github: 'https://github.com/OdianoseAnon/',
  outlook: `https://outlook.office.com/mail/deeplink/compose?to=${contactEmail}&subject=${encodeURIComponent(contactSubject)}`,
  mailto: `mailto:${contactEmail}?subject=${encodeURIComponent(contactSubject)}`,
  publication: TODO_URL,
  portfolio: TODO_URL,
} as const;

/** Human labels for every destination still awaiting a verified target (kept for the release checklist). */
export const pendingDestinations: string[] = Object.entries(links)
  .filter(([, url]) => isPendingUrl(url))
  .map(([key]) => key);
