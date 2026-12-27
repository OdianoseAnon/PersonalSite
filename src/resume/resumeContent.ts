// Resume content: one approved line table per role mode, transcribed from docs/reports/resume-drafts.
// There is no summary section and no objective, every line is plain ASCII, and no bullet is reused across two
// roles. Every resume opens with the bold caps name, the target role, one public contact line and a 0.75 pt
// header rule. Education runs Concentration, then GPA, then Relevant coursework, honours and completed credits
// are dropped, and every project carries a second sentence so the one page roles fill the sheet without growing
// past it. Every experience and project entry runs an entry title, a Tech line naming the stack, then three
// bullets that carry the mechanics, the check, log, rewrite or rerun step and the written handoff it left
// behind. Each role shows two experience entries, transcribed word for word from the approved role copy of
// 2026-12-26, so the selections follow that copy rather than the ranking the web page uses. research is the
// only role that carries the Publications band, a Research interests line and four projects, the two extra
// ones added on 2026-12-26 so page two fills evenly. The research Technical skills rows mirror
// cvData.skillsByRole.research word for word and the frontend rows mirror cvData.skillsByRole.frontend word for
// word, while the six other one page roles keep the shorter rows approved on 2026-12-26. The page budget lives
// in pdfWriter.

import { cvData } from '../cv/cvData';
import type { RoleId } from '../cv/types';
import { resolveRoleId, roleModes } from '../modes/roleModes';

export type ResumeLineKind =
  | 'name'
  | 'role'
  | 'contact'
  | 'heading'
  | 'entry'
  | 'subheading'
  | 'bullet'
  | 'body';

export interface ResumeLine {
  kind: ResumeLineKind;
  text: string;
  /** Right aligned text on the same baseline as the entry title, used for the date ranges on education and work. */
  right?: string;
}

export interface ResumeDocument {
  role: RoleId;
  label: string;
  title: string;
  lines: ResumeLine[];
}

const TEXT_SWAPS: Array<[RegExp, string]> = [
  [/[\u2010-\u2015]/g, ' to '],
  [/\u00b7/g, ','],
  [/[\u2018\u2019]/g, "'"],
  [/[\u201c\u201d]/g, '"'],
  [/\u2026/g, '...'],
  [/\u00a0/g, ' '],
];

/** Rewrites typographic punctuation into plain ASCII so the PDF text stays safe to copy and paste. */
export function plain(text: string): string {
  let out = text;
  for (const [pattern, replacement] of TEXT_SWAPS) out = out.replace(pattern, replacement);
  return out
    .replace(/\s+,/g, ',')
    .replace(/,\s*,/g, ',')
    .replace(/\s+/g, ' ')
    .trim();
}

const line = (kind: ResumeLineKind, text: string, right?: string): ResumeLine => {
  const row: ResumeLine = { kind, text: plain(text) };
  if (right !== undefined) row.right = plain(right);
  return row;
};

// Shorthand builders so each role table below reads like the draft it was approved from.
const heading = (text: string): ResumeLine => line('heading', text);
const entry = (text: string, right?: string): ResumeLine => line('entry', text, right);
const sub = (text: string): ResumeLine => line('subheading', text);
const body = (text: string): ResumeLine => line('body', text);
const bullet = (text: string): ResumeLine => line('bullet', text);

// One public contact line, copied from the header of the approved OPT resume in personalcontext: city and state,
// phone, email and portfolio domain on a single line, with no postal address and no photo. The values live here
// only, so changing the phone, the email or the domain is a one line edit and no other resume line repeats them.
export const RESUME_CONTACT = `${cvData.profile.location} | (765) 559-6438 | Odianose.Anon@bsu.edu | odianoseanon.dev`;

// Each table starts at Education: buildResumeDocument prepends the name, the role label and the contact line.
// research is the two page CV and keeps Publications above Projects, the standard academic ordering. The five
// one page roles reach the foot of the sheet with a second project entry instead, so the paper list stays on
// the academic CV alone.
const ROLE_LINES: Record<RoleId, ResumeLine[]> = {
  research: [
    heading('Education'),
    entry('Ball State University, Muncie, Indiana', 'Aug 2023 to May 2027'),
    sub('B.S. Computer Science, minor in Computer and Information Technology'),
    body(
      'Concentrations: Data Analytics and Machine Learning, Cybersecurity and Infrastructure, Web and Mobile Application Development.',
    ),
    body('GPA 3.66 of 4.00.'),
    body(
      'Relevant coursework: CS 466 New Trends in AI, CS 499 Independent Study, CS 421 Data Analytics, CS 224 Design and Analysis of Algorithms, CS 380 Theory of Computation, DANA 100 Data Analytics Foundations.',
    ),
    heading('Research interests'),
    body(
      'Computational social science, large language model evaluation and calibration, model post training and reward optimization, reproducible data pipelines, and applied energy and policy modeling.',
    ),
    heading('Experience'),
    entry('Undergraduate Researcher, Cohen Research Lab', 'Jan 2026 to present'),
    body('Tech: Python, PyTorch, LangChain, Pandas, PostgreSQL, Git'),
    bullet(
      'Ran daily evaluation and model scoring passes, auditing API responses, latency shifts, and MCTS reward search logs across runs.',
    ),
    bullet(
      'Consolidated 214 source datasets into a relational store and translated peer reviewed literature into a reusable rubric and classifier benchmark.',
    ),
    bullet(
      'Maintained versioned notebooks, rubric definitions, and reproducible run configs so lab collaborators could audit and rerun experiments.',
    ),
    entry('Independent Study, Ball State University', 'Jan 2026 to May 2026'),
    body('Tech: Python, NumPy, Pandas, Matplotlib, Git'),
    bullet(
      'Maintained repeatable ingestion and normalization scripts across 36 data center sites while checking for missing intervals and unit drift.',
    ),
    bullet(
      'Modeled daily load profiles and mapped $2.85B in cumulative solar build cost across eight economies for policy review.',
    ),
    bullet(
      'Documented assumptions, formulas, and output tables alongside scripts to support peer verification and follow on modeling.',
    ),
    heading('Publications'),
    sub(
      'Auditing Reported Confidence in Large Language Models: Demographic Sensitivity, Rerun Variability, Response Stability',
    ),
    body('IDEA 2026, accepted'),
    body(
      'Two black box studies of whether reported confidence tracks model reliability, across 270 demographic counterfactual pairs, 150 persona prompts and 3,500 responses.',
    ),
    sub(
      'Optimizing AI for Conflict Support: Translating Peace and Mediation Theory into Measurable Objectives',
    ),
    body('Journal of Conflict Resolution, submitted, with B. Norton, A. Kulkarni and L. Shaffer'),
    body(
      'Translates peace and mediation theory into objectives a model can be scored against, the same rubric work the lab does day to day.',
    ),
    heading('Projects'),
    entry('PeaceBridge AI'),
    body('Tech: PyTorch, LangChain, vLLM, Next.js, Android Studio, PostgreSQL'),
    bullet(
      'Tested and secured inference endpoints daily, profiled local vLLM response times, and ran demos across Android Studio emulators and local Next.js ports.',
    ),
    bullet(
      'Paired multi source rubric scoring and MCTS style search over evaluation criteria with structured database persistence for repeatable comparisons.',
    ),
    bullet(
      'Partnered with teammates on prompt and rubric boundaries and clear handoff specs so model outputs stayed inspectable during reviews.',
    ),
    entry('Solar Cost Model'),
    body('Tech: Python, Pandas, NumPy, Jupyter'),
    bullet(
      'Executed scenario sweeps over site generation and demand series, isolating outliers and checking sensitivity to tariff assumptions.',
    ),
    bullet(
      'Produced comparative cost breakdowns across 36 sites and eight economies to ground infrastructure trade off discussions.',
    ),
    bullet(
      'Structured scripts and parameter sheets so co authors could reproduce charts without manual spreadsheet edits.',
    ),
    entry('VSTOP RLA Tool'),
    body('Tech: YAML, GitHub Actions, JavaScript, Firebase, Access Controls'),
    bullet(
      'Authored the GitHub Actions workflow YAML and release gates to verify build integrity, test execution, and auditability across changes.',
    ),
    bullet(
      'Hardened API and middleware boundaries governing sensitive voting and audit records, paired with accessibility checks across interactive views.',
    ),
    bullet(
      'Maintained the project homepage, mission framing, and operational documentation so stakeholders could inspect scope and verification steps clearly.',
    ),
    entry('AppTracker.AI'),
    body('Tech: Python, TypeScript, JSON, Embeddings, Vector Retrieval'),
    bullet(
      'Built phased ingestion from local Brave bookmarks and a Google Apps Script doGet endpoint configured via environment variables into a unified tracker.',
    ),
    bullet(
      'Implemented HTML parsing, rule based string cleanup, and round trip JSON export and re import to keep structured job records consistent.',
    ),
    bullet(
      'Added retrieval augmented generation over personal context with a local language model, backed by a static homepage and usage documentation for clear handoffs.',
    ),
    heading('Technical skills'),
    body('Programming languages: Python, R, SQL, Stata, C, C++, Bash, Julia, MATLAB'),
    body(
      'Methodology: Monte Carlo Tree Search, Evaluation rubric design, Causal inference, Regression, Predictive modeling, Reproducible benchmarking',
    ),
    body('Version control and deployment: Git, GitHub Actions, Docker, Linux'),
    body('Software: Jupyter, PostgreSQL, MySQL, MongoDB, LaTeX, ArcGIS, QGIS, Android Studio'),
    body('Libraries and frameworks: PyTorch, LangChain, vLLM, Pandas, NumPy, Matplotlib, Next.js'),
    heading('Leadership'),
    bullet('Vice President, Computer Science Collective, 2025 to 2026'),
    bullet('Member, Cybersecurity Club, 2026'),
  ],
  data: [
    heading('Education'),
    entry('Ball State University, Muncie, Indiana', 'Aug 2023 to May 2027'),
    sub('B.S. Computer Science, minor in Computer and Information Technology'),
    body('Concentration: Data Analytics and Machine Learning. GPA 3.66 of 4.00.'),
    body(
      'Relevant coursework: CS 421 Data Analytics, CS 418 Database Design, DANA 100 Foundations, CS 499 Independent Study.',
    ),
    heading('Experience'),
    entry('Undergraduate Researcher, Cohen Research Lab', 'Jan 2026 to present'),
    body('Tech: Python, Pandas, SQL, PostgreSQL, Git'),
    bullet(
      'Executed recurring extract, deduplicate, and schema check jobs on 214 source datasets before publishing tables for analysis.',
    ),
    bullet(
      'Turned raw multi source records into query ready relational views supporting rubric evaluation and reporting.',
    ),
    bullet(
      'Partnered with lab researchers to standardize column definitions and resolve metric discrepancies before downstream pulls.',
    ),
    entry('Teaching Assistant, Ball State University', 'Sep 2024 to Dec 2025'),
    body('Tech: Python, Streamlit, PostgreSQL, Git'),
    bullet(
      'Maintained weekly submission trackers and Streamlit views across CS 120, CS 121, and CS 224 for 200+ students.',
    ),
    bullet(
      'Consolidated multi section grading records into consistent progress summaries used by instructors during term reviews.',
    ),
    bullet(
      'Coordinated rubric edge cases with faculty and published clear tracking definitions so status checks stayed consistent.',
    ),
    heading('Projects'),
    entry('Automated Data Pipeline'),
    body('Tech: Python, Pandas, PostgreSQL, GitHub Actions, Docker'),
    bullet(
      'Monitored ingestion runs, payload validation rules, and CI checks to catch malformed JSON before warehouse loads.',
    ),
    bullet('Delivered typed relational tables ready for SQL querying and reproducible cohort and trend slices.'),
    bullet('Wrote setup guides and PR checklists so teammates could deploy schema updates safely.'),
    entry('AppTracker.AI'),
    body('Tech: Python, TypeScript, React, SQLite'),
    bullet(
      'Maintained scraping, normalization, and deduplication passes over saved postings to keep pipeline counts clean.',
    ),
    bullet('Enabled structured CSV exports and filterable tracking views for repeatable job search funnel analysis.'),
    bullet('Structured parsers and field mappings for straightforward maintenance as source schemas shifted.'),
    heading('Technical skills'),
    body('Languages: Python, R, Stata, SQL, Julia, MATLAB, Bash'),
    body('Data tools: Pandas, PostgreSQL, MySQL, Streamlit, Jupyter, Docker, Git'),
    body('Methods: Regression, Predictive modelling, Causal inference, Data cleaning and wrangling'),
    heading('Leadership'),
    bullet('Vice President, Computer Science Collective, 2025 to 2026'),
    bullet('Member, Cybersecurity Club, 2026'),
  ],

  dataquality: [
    heading('Education'),
    entry('Ball State University, Muncie, Indiana', 'Aug 2023 to May 2027'),
    sub('B.S. Computer Science, minor in Computer and Information Technology'),
    body('Concentration: Data Analytics and Machine Learning. GPA 3.66 of 4.00.'),
    body(
      'Relevant coursework: CS 418 Database Design, CS 421 Data Analytics, CS 499 Independent Study, CS 322 Secure Software Development.',
    ),
    heading('Experience'),
    entry('Undergraduate Researcher, Cohen Research Lab', 'Jan 2026 to present'),
    body('Tech: SQL, PostgreSQL, Python, Pandas, Git'),
    bullet(
      'Audited row counts, null rates, and referential integrity across 214 ingested datasets on every refresh cycle.',
    ),
    bullet('Established canonical column rules and traceable source mappings tied to the lab evaluation rubrics.'),
    bullet(
      'Walked teammates through schema changes and validation reports to prevent silent drift in shared tables.',
    ),
    entry('Teaching Assistant, Ball State University', 'Sep 2024 to Dec 2025'),
    body('Tech: Python, Streamlit, Git, CSV'),
    bullet(
      'Verified rubric adherence, missing submission flags, and score reconciliation across 200+ student records each term.',
    ),
    bullet('Reduced grading disputes by tying every recorded mark to explicit criteria and reproducible checkouts.'),
    bullet('Collaborated with faculty leads on exception handling and clear audit trails for grade reviews.'),
    heading('Projects'),
    entry('Android Habit and Voice Meal Tracker'),
    body('Tech: Kotlin, Android SDK, SQLite, JSON, GitHub Actions'),
    bullet(
      'Maintained local first ingestion specs for M4A and WAV captures, schema validation, and TXT, JSON, or CSV exports.',
    ),
    bullet(
      'Modeled an 11 field audio to text lineage table, versioned payload contracts, and 30 day retention math (about 390 MB per 90 entries).',
    ),
    bullet(
      'Enforced cloud backup exclusions and separate deletion controls for raw recordings versus derived summaries.',
    ),
    entry('Automated Data Pipeline'),
    body('Tech: Python, PostgreSQL, Pydantic, Docker, GitHub Actions'),
    bullet(
      'Enforced pre load contract gates and automated CI checks to block malformed records from entering governed tables.',
    ),
    bullet('Protected downstream reporting accuracy through deterministic type coercion and rejection logging.'),
    bullet('Documented data contracts and rollback steps for cross team governance reviews.'),
    heading('Technical skills'),
    body('Checks: Validation rules, Column definitions, Deduplication, Schema checks'),
    body('Languages: Python, SQL, R, Stata, Bash'),
    body('Tools: PostgreSQL, MySQL, MongoDB, Docker, Git, LaTeX'),
    heading('Leadership'),
    bullet('Vice President, Computer Science Collective, 2025 to 2026'),
    bullet('Member, Cybersecurity Club, 2026'),
  ],
  support: [
    heading('Education'),
    entry('Ball State University, Muncie, Indiana', 'Aug 2023 to May 2027'),
    sub('B.S. Computer Science, minor in Computer and Information Technology'),
    body('Concentration: Cybersecurity and Infrastructure. GPA 3.66 of 4.00.'),
    body(
      'Relevant coursework: CS 416 Computer Networks, CS 322 Secure Software Development, CS 121 Computer Science 1, CS 418 Database Design.',
    ),
    heading('Experience'),
    entry('Undergraduate Researcher, Cohen Research Lab', 'Jan 2026 to present'),
    body('Tech: Linux, Bash, PostgreSQL, SSH, Git'),
    bullet(
      'Handled daily environment upkeep, failed job triage, and service restarts across research workstations and data pipelines.',
    ),
    bullet('Restored broken ingestion runs quickly using repeatable recovery procedures and clear error logs.'),
    bullet('Partnered with researchers to translate vague failure reports into reproducible bug tickets.'),
    entry('Teaching Assistant, Ball State University', 'Sep 2024 to Dec 2025'),
    body('Tech: Java, JUnit, Swing, JOptionPane, Streamlit, Git'),
    bullet(
      'Triaged student setup, build, and runtime issues across CS 120 (Streamlit), CS 121 (Java, JOptionPane, JUnit), and CS 224.',
    ),
    bullet(
      'Helped 200+ students resolve environment and logic blockers during labs and office hours, cutting repeat queue wait times.',
    ),
    bullet('Shared concise troubleshooting steps and Git workflows so fellow TAs handled escalations uniformly.'),
    heading('Projects'),
    entry('PirateLab (Self Hosted Cloud)'),
    body('Tech: Proxmox VE, LXC, Docker, Linux, OpenSSH'),
    bullet(
      'Ran routine health checks, container restarts, storage monitoring, and network reachability diagnostics across lab nodes.',
    ),
    bullet(
      'Kept isolated services and backup targets available with predictable recovery paths after host updates.',
    ),
    bullet(
      'Maintained clear runbooks and network documentation for fast handoffs during maintenance windows.',
    ),
    entry('Android Habit and Voice Meal Tracker'),
    body('Tech: Android SDK, Kotlin, GitHub Actions, Markdown'),
    bullet(
      'Authored a 14 code support runbook covering non escalating first actions, exact HTTPS host allowlisting, and retry and timeout diagnostics.',
    ),
    bullet(
      'Structured local diagnostics and static zero dependency documentation to speed Tier 1 and Tier 2 ticket resolution.',
    ),
    bullet('Built issue templates that capture audio format, export target, and environment context on first report.'),
    heading('Technical skills'),
    body('Systems: Active Directory Domain Services, Group Policy, IPv4 subnetting, SSH, Linux, Windows'),
    body('Support: Incident triage, Root cause analysis, Debugging, Handoff documentation'),
    body('Tools: Proxmox VE, LXC, Docker, Git, Firebase'),
    body('Languages: Python, Java, JavaScript, SQL, Bash'),
    heading('Leadership'),
    bullet('Vice President, Computer Science Collective, 2025 to 2026'),
    bullet('Member, Cybersecurity Club, 2026'),
  ],

  bi: [
    heading('Education'),
    entry('Ball State University, Muncie, Indiana', 'Aug 2023 to May 2027'),
    sub('B.S. Computer Science, minor in Computer and Information Technology'),
    body('Concentration: Data Analytics and Machine Learning. GPA 3.66 of 4.00.'),
    body(
      'Relevant coursework: CS 421 Data Analytics, CS 499 Independent Study, CS 418 Database Design, CS 445 Human Computer Interaction.',
    ),
    heading('Experience'),
    entry('Undergraduate Researcher, Cohen Research Lab', 'Jan 2026 to present'),
    body('Tech: SQL, PostgreSQL, Python, Pandas, Git'),
    bullet(
      'Maintained curated analytical tables and metric definitions supporting recurring model evaluation readouts.',
    ),
    bullet(
      'Reconciled multi source inputs into consistent reporting dimensions so leadership comparisons stayed comparable.',
    ),
    bullet('Partnered with stakeholders to clarify KPI definitions before publishing summary tables.'),
    entry('Teaching Assistant, Ball State University', 'Sep 2024 to Dec 2025'),
    body('Tech: Streamlit, Python, SQL, Git'),
    bullet(
      'Built and refreshed cohort progress views tracking completion, bottlenecks, and rubric outcomes for 200+ students.',
    ),
    bullet('Gave instructors timely visibility into at risk sections without manual spreadsheet stitching.'),
    bullet(
      'Standardized dashboard labels and refresh documentation so new reviewers interpreted metrics identically.',
    ),
    heading('Projects'),
    entry('Client Storefront and Office Dashboard'),
    body('Tech: Next.js, TypeScript, Node.js, PostgreSQL, REST APIs'),
    bullet(
      'Monitored checkout and payment API webhooks, order status sync, and live operational KPIs for daily office review.',
    ),
    bullet(
      'Connected storefront activity to an internal performance dashboard for faster revenue and fulfillment checks.',
    ),
    bullet(
      'Coordinated requirements with stakeholders to keep reporting views aligned with real billing states.',
    ),
    entry('Solar Cost Model'),
    body('Tech: Python, Pandas, NumPy, Jupyter'),
    bullet('Maintained comparative cost tables and executive summaries across 36 sites and eight regional markets.'),
    bullet('Turned raw load and capex inputs into clear decision visuals for policy and planning reviews.'),
    bullet('Documented parameter assumptions so stakeholders could trace every chart back to its source inputs.'),
    heading('Technical skills'),
    body('Data tools: PostgreSQL, MySQL, Pandas, ETL, Streamlit, Git'),
    body('Methods: Regression, Predictive modelling, Causal inference'),
    body('Languages: Python, R, Stata, SQL, MATLAB, Bash'),
    heading('Leadership'),
    bullet('Vice President, Computer Science Collective, 2025 to 2026'),
    bullet('Member, Cybersecurity Club, 2026'),
  ],
  qa: [
    heading('Education'),
    entry('Ball State University, Muncie, Indiana', 'Aug 2023 to May 2027'),
    sub('B.S. Computer Science, minor in Computer and Information Technology'),
    body('Concentration: Cybersecurity and Infrastructure. GPA 3.66 of 4.00.'),
    body(
      'Relevant coursework: CS 322 Secure Software Development, CS 495 Software Engineering I, CS 416 Computer Networks.',
    ),
    heading('Experience'),
    entry('Teaching Assistant, Ball State University', 'Sep 2024 to Dec 2025'),
    body('Tech: JUnit, Java, Python, Git'),
    bullet(
      'Validated student submissions against edge cases, boundary inputs, and rubric expectations across CS 120, CS 121, and CS 224.',
    ),
    bullet('Caught recurring defect patterns early and documented crisp reproduction steps for labs and grading teams.'),
    bullet('Collaborated with instructors to tighten test expectations and reduce ambiguity in assignment specs.'),
    entry('Undergraduate Researcher, Cohen Research Lab', 'Jan 2026 to present'),
    body('Tech: Python, Pytest, PostgreSQL, Git'),
    bullet('Verified pipeline outputs, regression fixtures, and rerun consistency across 214 dataset ingestion updates.'),
    bullet('Isolated regressions between data cleaning logic and model scoring layers before accepting changes.'),
    bullet('Logged defect severity and reproduction documentation in shared trackers to speed fixes.'),
    heading('Projects'),
    entry('VSTOP'),
    body('Tech: React, TypeScript, Firebase Auth, Firestore, Vitest'),
    bullet(
      'Tested authentication flows, offline resilient form state recovery, and statistical and randomization checks across connectivity drops.',
    ),
    bullet(
      'Protected audit integrity by verifying access rules and preventing lost progress during intermittent networks.',
    ),
    bullet('Partnered on release checklists and edge case scenarios prior to sign off.'),
    entry('Android Habit and Voice Meal Tracker'),
    body('Tech: GitHub Actions, JUnit, Espresso, Gradle, F Droid'),
    bullet(
      'Maintained headless APK build checks, reproducible F Droid packaging rules, and blocking versus nightly test tiers.',
    ),
    bullet(
      'Executed a 14 step manual regression script and S1 through S4 severity triage covering M4A and WAV capture and TXT, JSON, or CSV exports.',
    ),
    bullet('Documented failure artifacts and release gate criteria so builds could be triaged without guesswork.'),
    heading('Technical skills'),
    body('Testing: pytest, Jest, Unit tests, Integration tests, End to end tests'),
    body('Tools: Jenkins, GitHub Actions, Git, Docker, Firestore emulator'),
    body('Languages: Python, C, C++, Java, JavaScript, SQL, Bash'),
    heading('Leadership'),
    bullet('Vice President, Computer Science Collective, 2025 to 2026'),
    bullet('Member, Cybersecurity Club, 2026'),
  ],
  // The Red Elephant resume is the one table that answers with the stack before the work history: Education,
  // Technical skills, Experience, Projects. It carries no Relevant coursework line and no Leadership band, its two
  // project titles hold their stack in the right aligned column in place of a Tech line, and its four Technical
  // skills rows are the four rows of cvData.skillsByRole.frontend word for word. It is the only resume with the
  // design internship at Ofure Global International Services, and it publishes as odianose-anon-redelephant.pdf.
  frontend: [
    heading('Education'),
    entry('Ball State University, Muncie, Indiana', 'Aug 2023 to May 2027'),
    sub('B.S. Computer Science, minor in Computer and Information Technology'),
    body('Concentration: Web and Mobile App Development. GPA 3.66 of 4.00.'),
    heading('Technical skills'),
    body(
      'Design and Prototyping: Figma, Adobe Photoshop, Adobe Illustrator, Canva, Wireframing, Responsive UI/UX Design',
    ),
    body(
      'Frontend and Styling: HTML5, CSS3, JavaScript, jQuery, React, Tailwind CSS, Bootstrap, Sass, Responsive Grid Systems, Accessibility',
    ),
    body(
      'PHP and CMS Stack: PHP, WordPress, WooCommerce, Decap CMS, MySQL, MariaDB, Composer, REST APIs, SEO Fundamentals',
    ),
    body(
      'Deployment and Collaboration: Git, GitHub Actions, CI/CD Deployment, GitHub Pages, Cloudflare, Pull Request Reviews',
    ),
    heading('Experience'),
    entry('Undergraduate Researcher, Cohen Research Lab', 'Jan 2026 to present'),
    bullet(
      'Built and maintained the full stack frontend and backend for PeaceBridge AI, turning research requirements into a responsive, user facing web application.',
    ),
    bullet(
      'Collaborated closely with a research colleague who focused on model optimization and inference endpoints, coordinating API contracts and frontend handoffs so both halves integrated smoothly.',
    ),
    entry('Design Intern, Ofure Global International Services', 'Apr 2023 to Aug 2023'),
    bullet(
      'Prototyped and wireframed client facing web layouts in Figma to establish clear navigation, visual hierarchy, and mobile responsiveness before development.',
    ),
    bullet(
      'Partnered with senior developers to translate approved Figma mockups into reusable React frontend components while matching brand guidelines.',
    ),
    bullet(
      'Participated in regular design reviews, incorporating stakeholder feedback quickly to keep client deliverables on schedule.',
    ),
    entry('Teaching Assistant, Ball State University', 'Sep 2024 to Dec 2025'),
    bullet(
      'Guided over 200 students through frontend interfaces, code reviews, and debugging sessions, adapting explanations to different technical skill levels.',
    ),
    heading('Projects'),
    entry('Impressed by Renee (Nail Studio Site and CMS)', 'GitHub Pages, Decap CMS'),
    bullet(
      'Built and deployed a responsive single page web application for an independent nail technician using HTML, CSS, JavaScript, and Decap CMS so a non technical owner can update services, pricing, and gallery photos without touching code.',
    ),
    bullet(
      'Implemented on page SEO fundamentals including semantic HTML headings, meta descriptions, Open Graph tags, mobile first spacing, and optimized image loading for fast search visibility.',
    ),
    bullet(
      'Configured zero cost automated deployment through GitHub Pages so every content update publishes directly from the repository with no manual server management.',
    ),
    entry('VSTOP Risk Limiting Audit Tool', 'Indiana Election Audit UI'),
    bullet(
      'Designed and built an accessible, intuitive web interface enabling Indiana county election staff to navigate audit steps, review contest progress, and submit records reliably.',
    ),
    bullet(
      'Maintained strict Git hygiene across a collaborative team, enforcing automated CI/CD checks and deployment gates before accepting pull requests or merging changes into production.',
    ),
    bullet(
      'Coordinated directly with team members on UI edge cases and clear documentation so non technical county operators could use the tool with minimal friction.',
    ),
  ],
};

/** Builds the single column resume for one role: name, role label and contact line on top of its approved table. */
export function buildResumeDocument(roleSlug: string): ResumeDocument {
  const mode = roleModes[resolveRoleId(roleSlug)];
  const { fullName } = cvData.profile;
  return {
    role: mode.id,
    label: mode.label,
    title: plain(`${fullName} resume for ${mode.label}`),
    lines: [
      line('name', fullName),
      line('role', mode.label),
      line('contact', RESUME_CONTACT),
      ...ROLE_LINES[mode.id],
    ],
  };
}
