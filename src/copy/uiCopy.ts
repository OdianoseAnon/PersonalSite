// Interface copy: every fixed label, tooltip and page metadata string lives here so tone and punctuation checks read one file.
// No string below uses a dash or an underscore, and each sentence states something the visitor can act on.

export const uiCopy = {
  metadata: {
    title: 'Odianose Anon · Digital CV',
    description:
      'Odianose J. Anon is a computer science student at Ball State University. Pick a role to read the same CV ordered for that job.',
  },
  viewMetadata: (fullName: string, label: string, firstSentence: string) => ({
    title: `${fullName} · ${label}`,
    description: `${fullName}: ${firstSentence}`,
  }),
  skipLink: 'Skip to the CV',
  hero: {
    eyebrowPrefix: 'Computer Science /',
    projectsAction: 'Open the projects',
    cvAction: 'Read the full CV',
  },
  navbar: {
    brandMark: 'OA',
    brandLabel: (fullName: string) => `${fullName}, back to top`,
    linkedinLabel: 'LinkedIn profile',
    linkedinTooltip: 'LinkedIn',
    githubLabel: 'GitHub repositories',
    githubTooltip: 'GitHub',
    resumeLabel: 'Download the resume as a PDF',
    resumeTooltip: 'Resume for the active role',
    resumeBadge: 'PDF',
    themeLabel: 'Switch between light and dark theme',
    themeTooltip: 'Light or dark theme',
    contactLabel: 'Contact details',
    contactTooltip: 'Contact',
  },
  roleSwitch: {
    triggerLabel: (label: string) => `Position: ${label}. Open the position list`,
    menuLabel: 'Positions',
    activeTag: 'ACTIVE',
  },
  contact: {
    title: 'Contact',
    closeLabel: 'Close contact details',
    closeTooltip: 'Close',
    mutedLine: (location: string) => `Based in ${location}. Referee contacts are shared on request.`,
    outlookRoute: 'Open in Outlook Web',
    mailtoRoute: 'Open in your mail app',
    linkedinRoute: 'Open LinkedIn profile',
    githubRoute: 'GitHub repositories',
    linkedinNote: 'Potential recruiter, get in touch',
    copyNote: 'Copy LinkedIn note',
    copyNoteDone: 'Note copied',
    linkedinNoteHint: 'Copy the note, then paste it into Connect or Message on the profile.',
    stateOpen: 'open',
  },
  deck: {
    live: 'LIVE',
    openAction: 'OPEN PROJECT',
    techLabel: 'TECH',
    outcomeLabel: 'OUTCOME',
    /** Detail row label for the interest a research project answers; research cards only. */
    researchInterestLabel: 'RESEARCH INTEREST',
    /** Detail row label for the subject area of a project; the five non research decks only. */
    topicLabel: 'TOPIC',
  },
  sections: {
    education: 'Education',
    courseworkLabel: 'Relevant coursework',
    courseworkHint: (shown: number, total: number, shortLabel: string) =>
      `${shown} of ${total}, chosen for ${shortLabel}`,
    honoursLabel: 'Honours and terms',
    honoursHint: (count: number) => `${count} entries`,
    experience: 'Experience',
    experienceMeta: 'Student employment and undergraduate research',
    independentLabel: 'Independent study',
    projects: 'Projects',
    publications: 'Publications',
    publicationsMeta: 'Peer reviewed papers and working papers',
    readPaper: 'Read the paper',
    skills: 'Technical skills',
    about: 'About',
    railLabel: 'CV sections',
  },
} as const;
