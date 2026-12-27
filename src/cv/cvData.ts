// Single source of truth for the public CV content: facts only, each record scored per role so the
// selector can re order and re emphasise without any component knowing which record matters most.
// Copy rules for everything below: complete sentences, no dashes, no underscores, no sales phrasing.

import { TODO_URL } from './links';
import type { CvData } from './types';

export const cvData: CvData = {
  profile: {
    firstName: 'Odianose',
    lastName: 'Anon',
    fullName: 'Odianose J. Anon',
    location: 'Muncie, IN',
    availability: 'Open to entry level roles · available from May 2027',
    leadership: [
      'Vice President, Computer Science Collective, 2025 to 2026',
      'Member, Cybersecurity Club, 2026',
    ],
  },
  education: {
    institution: 'Ball State University',
    degree: 'B.S. Computer Science',
    minor: 'Computer and Information Technology',
    start: 'Aug 2023',
    expected: 'May 2027',
    gpa: '3.66',
    gpaScale: '4.00',
    concentrations: [
      {
        label: 'Data Analytics and Machine Learning',
        emphasis: { research: 4, data: 4, bi: 5, dataquality: 3, qa: 2, support: 2, frontend: 2 },
      },
      {
        label: 'Cybersecurity and Infrastructure',
        emphasis: { support: 5, qa: 4, dataquality: 4, research: 2, bi: 2, data: 1, frontend: 1 },
      },
      {
        label: 'Web and Mobile Application Development',
        emphasis: { support: 4, qa: 3, dataquality: 3, research: 1, data: 1, bi: 1, frontend: 5 },
      },
    ],
    honours: [
      {
        label: "Dean's List",
        detail: 'Spring 2024, Fall 2024, Fall 2025 and Spring 2026',
        emphasis: { research: 3, data: 3, bi: 3, qa: 2, dataquality: 2, support: 2, frontend: 3 },
      },
      {
        label: 'Global Presidential Scholars',
        detail: '2023 to present',
        emphasis: { research: 2, data: 2, bi: 2, qa: 2, dataquality: 2, support: 2, frontend: 2 },
      },
      {
        label: 'Ball State Top 100 Student Awards',
        detail: 'Nominated, Oct 2026',
        emphasis: { research: 2, data: 2, bi: 2, qa: 2, dataquality: 2, support: 2, frontend: 2 },
      },
    ],
    coursework: [
      { id: 'cs466', code: 'CS 466', title: 'New Trends in AI', emphasis: { research: 5, data: 3, bi: 2, dataquality: 2, qa: 1, support: 1, frontend: 1 } },
      { id: 'cs499', code: 'CS 499', title: 'Independent Study', emphasis: { research: 4, data: 4, bi: 4, dataquality: 3, qa: 1, support: 1, frontend: 1 } },
      { id: 'cs421', code: 'CS 421', title: 'Data Analytics', emphasis: { data: 5, bi: 5, research: 4, dataquality: 2, qa: 2, support: 1, frontend: 2 } },
      { id: 'dana100', code: 'DANA 100', title: 'Data Analytics Foundations', emphasis: { data: 4, bi: 4, research: 2, dataquality: 1, qa: 1, support: 1, frontend: 1 } },
      { id: 'cs418', code: 'CS 418', title: 'Database Design', emphasis: { data: 5, bi: 4, dataquality: 3, support: 3, research: 2, qa: 2, frontend: 3 } },
      { id: 'cs224', code: 'CS 224', title: 'Design and Analysis of Algorithms', emphasis: { qa: 4, research: 3, data: 3, dataquality: 3, support: 2, bi: 2, frontend: 2 } },
      { id: 'cs495', code: 'CS 495', title: 'Software Engineering I', emphasis: { dataquality: 4, qa: 4, support: 3, data: 2, research: 1, bi: 1, frontend: 4 } },
      { id: 'cs322', code: 'CS 322', title: 'Secure Software Development', emphasis: { qa: 5, support: 5, dataquality: 2, research: 1, data: 1, bi: 1, frontend: 3 } },
      { id: 'cs416', code: 'CS 416', title: 'Computer Networks and Distributed Systems', emphasis: { support: 5, dataquality: 3, qa: 2, research: 1, data: 1, bi: 1, frontend: 2 } },
      { id: 'cs316', code: 'CS 316', title: 'Operating Systems and Networks', emphasis: { support: 5, dataquality: 4, qa: 2, research: 1, data: 1, bi: 1, frontend: 1 } },
      { id: 'cs222', code: 'CS 222', title: 'Advanced Programming', emphasis: { dataquality: 4, qa: 2, data: 2, support: 2, research: 1, bi: 1, frontend: 3 } },
      { id: 'cs380', code: 'CS 380', title: 'Theory of Computation', emphasis: { research: 3, qa: 2, data: 1, dataquality: 1, support: 1, bi: 1, frontend: 1 } },
      { id: 'cs445', code: 'CS 445', title: 'Human Computer Interaction', emphasis: { bi: 3, support: 2, qa: 2, data: 2, research: 1, dataquality: 1, frontend: 4 } },
      { id: 'cs311', code: 'CS 311 / 312', title: 'Web and Mobile Development', emphasis: { support: 4, qa: 2, dataquality: 2, data: 1, research: 1, bi: 1, frontend: 5 } },
      { id: 'cs121', code: 'CS 121', title: 'Object Oriented Programming', emphasis: { qa: 2, dataquality: 2, data: 1, support: 1, research: 1, bi: 1, frontend: 4 } },
      { id: 'ct111', code: 'CT 111', title: 'PC Hardware/Software Support', emphasis: { support: 5, qa: 2, dataquality: 1, data: 1, research: 1, bi: 1, frontend: 1 } },
      { id: 'ct210', code: 'CT 210', title: 'Data Networking 1', emphasis: { support: 5, qa: 2, dataquality: 1, data: 1, research: 1, bi: 1, frontend: 1 } },
      { id: 'ct211', code: 'CT 211', title: 'Systems Infrastructure 1', emphasis: { support: 5, qa: 2, dataquality: 1, data: 1, research: 1, bi: 1, frontend: 1 } },
    ],
  },
  experience: [
    {
      id: 'lab',
      role: 'Undergraduate Researcher',
      org: 'Cohen Research Lab · Ball State University',
      start: 'Jan 2026',
      end: 'Present',
      tier: 'primary',
      summary:
        'Undergraduate researcher on a peacebuilding machine learning project, owning the data pipeline, the evaluation rubric and the runs that reproduce each result.',
      bullets: [
        'Consolidated 214 datasets from separate sources into one relational database with Python and Pandas, replacing ad hoc spreadsheet pulls with a script the lab can rerun.',
        'Built automated data pipelines and turned dozens of peer reviewed studies into scoring criteria the lab reuses as an evaluation rubric for its peacebuilding models.',
        'Implemented Monte Carlo Tree Search to explore reward function configurations for a language model, logging every run with its settings so results can be reproduced.',
        'Contributed to a study on reported confidence in large language models that was accepted to IDEA 2026.',
      ],
      emphasis: { research: 5, data: 5, bi: 5, dataquality: 5, qa: 5, support: 5, frontend: 5 },
    },
    {
      id: 'ofure',
      role: 'Design Intern',
      org: 'Ofure Global International Services',
      start: 'Apr 2023',
      end: 'Aug 2023',
      tier: 'primary',
      roles: ['frontend'],
      summary:
        'Design intern who prototyped client facing web layouts in Figma and handed approved mockups to the senior developers who built them.',
      bullets: [
        'Prototyped and wireframed client facing web layouts in Figma to establish clear navigation, visual hierarchy, and mobile responsiveness before development.',
        'Partnered with senior developers to translate approved Figma mockups into reusable React frontend components while matching brand guidelines.',
        'Participated in regular design reviews, incorporating stakeholder feedback quickly to keep client deliverables on schedule.',
      ],
      emphasis: { frontend: 4 },
    },
    {
      id: 'ta',
      role: 'Teaching Assistant',
      org: 'Department of Computer Science · Ball State University',
      start: 'Sep 2024',
      end: 'Dec 2025',
      tier: 'primary',
      summary:
        'Teaching assistant for three undergraduate computer science courses, running code review and debugging sessions for more than 200 students.',
      bullets: [
        'Ran code review and debugging sessions for more than 200 students across CS 120, CS 121 and CS 224, grading assignments against the same rubric the course staff used.',
        'Graded more than 200 assignments over three semesters and returned written feedback that tied each mark to the rubric.',
        'Built a Python progress tracking tool that turns assignment submissions into a live readiness dashboard for the teaching team.',
      ],
      emphasis: { qa: 5, dataquality: 4, data: 2, support: 2, bi: 2, research: 1, frontend: 3 },
    },
    {
      id: 'independent',
      role: 'Independent Study',
      org: 'Department of Computer Science · Ball State University',
      start: 'Jan 2026',
      end: 'May 2026',
      tier: 'secondary',
      summary:
        'Independent study that modelled daily power consumption for data center sites and priced a solar build out for each one.',
      bullets: [
        'Modelled daily power consumption in Python for 36 data center sites across 8 African economies, pairing site load with local solar generation.',
        'Produced visual reports that mapped $2.85B in cumulative solar build cost across those economies, written for a policy audience.',
      ],
      emphasis: { data: 5, bi: 5, research: 4, dataquality: 2, qa: 1, support: 1, frontend: 2 },
    },
  ],
  projects: [
    {
      id: 'pipeline',
      code: 'M01',
      name: 'Automated Data Pipeline',
      thesis:
        'A Python package that sanitises JSON API payloads before they reach PostgreSQL, so analysts downstream get clean, typed rows instead of raw responses.',
      tech: ['Python', 'PostgreSQL'],
      outcome: 'Deployments are documented and gated by CI checks on every push.',
      surface: 'Data ingestion',
      url: TODO_URL,
      emphasis: { data: 5, dataquality: 5, qa: 3, support: 2, bi: 3, research: 3, frontend: 1 },
    },
    {
      id: 'piratelab',
      code: 'M02',
      name: 'PirateLab, self hosted cloud',
      thesis:
        'A self hosted cloud on Proxmox VE, with isolated Linux containers, Docker environments and backup targets, maintained end to end.',
      tech: ['Proxmox VE', 'LXC', 'Docker', 'Linux'],
      outcome: 'Routine health tests confirm that hosted services, workstations and backup targets still respond.',
      surface: 'System operations',
      url: TODO_URL,
      emphasis: { dataquality: 2, support: 5, qa: 3, research: 1, data: 1, bi: 1, frontend: 1 },
    },
    {
      id: 'solar',
      code: 'M03',
      name: 'Solar Cost Model',
      thesis:
        'A daily Python model across 36 data center sites that prices a solar build out from site load and local generation data.',
      tech: ['Python'],
      outcome: '$2.85B in cumulative solar build cost mapped across 8 African economies.',
      surface: 'Energy modeling',
      url: TODO_URL,
      emphasis: { bi: 5, data: 2, research: 4, dataquality: 1, qa: 1, support: 1 },
    },
    {
      id: 'progress',
      code: 'M04',
      name: 'Progress Tracker',
      thesis:
        'A Python tool the CS teaching team uses to track and visualise student progress across three undergraduate courses.',
      tech: ['Python', 'PostgreSQL', 'Streamlit'],
      outcome: 'Progress readouts for 200+ students across CS 120, CS 121 and CS 224.',
      surface: 'Progress tracking',
      url: TODO_URL,
      emphasis: { qa: 2, dataquality: 2, bi: 2, data: 3, research: 1, support: 1, frontend: 1 },
    },
    {
      id: 'ethernet',
      code: 'M05',
      name: 'Ethernet switching simulator',
      thesis:
        'A switch logic and frame parser written in Java and Python, with a demo that builds a topology of switches and hosts.',
      tech: ['Java', 'Python'],
      outcome: 'Frames are parsed and forwarded by the switch logic from the topology the demo builds.',
      surface: 'Network switching',
      url: TODO_URL,
      emphasis: { support: 4, qa: 2, research: 1, data: 1, dataquality: 1, bi: 1, frontend: 1 },
    },
    {
      id: 'storefront',
      code: 'M06',
      name: 'Client Storefront and Office Dashboard',
      thesis:
        'A JavaScript storefront with an integrated payment API and a live office dashboard that reports performance beside it.',
      tech: ['JavaScript'],
      outcome: 'Orders taken through the payment API are reported back on the office dashboard.',
      surface: 'Web commerce',
      url: TODO_URL,
      emphasis: { support: 4, research: 1, data: 1, dataquality: 1, bi: 1, qa: 1, frontend: 3 },
    },
    {
      id: 'audit',
      code: 'M07',
      name: 'Reproducible confidence audit release',
      thesis:
        'A public repository for the IDEA 2026 study holding the datasets, the API call scripts and the analysis notebooks behind each figure.',
      tech: ['Python', 'Jupyter'],
      outcome:
        'The README records the hypothesis and the analysis behind each claim so a reviewer can check the reasoning without rebuilding the run.',
      surface: 'Audit verification',
      url: TODO_URL,
      emphasis: { research: 3, data: 2, dataquality: 2, bi: 2, qa: 2, support: 1 },
    },
    {
      id: 'apptracker',
      code: 'M08',
      name: 'AppTracker.AI',
      thesis: 'A job posting tracker that cleans saved postings, removes duplicates and exports CSV.',
      tech: ['Python', 'TypeScript'],
      outcome: 'Duplicate removal runs on every import so the posting counts stay consistent between runs.',
      surface: 'Job posting tracking',
      url: TODO_URL,
      emphasis: { research: 5, data: 4, dataquality: 4, qa: 2, bi: 2, support: 1, frontend: 2 },
    },
    {
      id: 'vstop',
      code: 'M09',
      name: 'VSTOP RLA Tool',
      thesis:
        'A dashboard that records sample selection and audit progress for each contest in a risk limiting audit.',
      tech: ['JavaScript', 'Firebase'],
      outcome:
        'Contest, sample and progress sit side by side, and CI runs unit, coverage, emulator and end to end tests.',
      surface: 'Web accessibility',
      url: TODO_URL,
      emphasis: { qa: 5, bi: 4, dataquality: 3, data: 2, support: 1, research: 1, frontend: 4 },
    },
    {
      id: 'testpipeline',
      code: 'M10',
      name: 'Continuous test pipeline',
      thesis: 'A CI pipeline that installs dependencies and runs a pytest suite on every change.',
      tech: ['Jenkins', 'pytest', 'Git'],
      outcome: 'Jenkins drives each build and reports the suite result before a change is merged.',
      surface: 'Test automation',
      url: TODO_URL,
      emphasis: { qa: 4, data: 2, dataquality: 2, bi: 2, support: 1, research: 1 },
    },
    {
      id: 'peacebridge',
      code: 'M11',
      name: 'PeaceBridge AI',
      thesis:
        'A peacebuilding machine learning project that scores model output against a rubric built from peer reviewed studies and logs every run so a comparison can be replayed.',
      tech: ['PyTorch', 'LangChain', 'vLLM', 'PostgreSQL'],
      outcome:
        'Inference response times are profiled daily and each rubric comparison is stored, so two runs can be checked side by side.',
      surface: 'Model evaluation',
      url: TODO_URL,
      emphasis: { research: 5, data: 2, dataquality: 2, qa: 1, support: 1, bi: 1 },
    },
    {
      id: 'impressedbyrenee',
      code: 'M12',
      name: 'Impressed by Renee',
      thesis:
        'A single page site and content management setup for an independent nail studio, so services, pricing and gallery photos change without touching code.',
      tech: ['HTML', 'CSS', 'JavaScript', 'Decap CMS'],
      outcome: 'Every content update publishes straight from the repository through GitHub Pages.',
      surface: 'Content management',
      url: 'https://impressedbyrenee.yonosea.workers.dev/',
      emphasis: { frontend: 5 },
    },
  ],
  publications: [
    {
      id: 'idea2026',
      title:
        'Auditing Reported Confidence in Large Language Models: Demographic Sensitivity, Rerun Variability, Response Stability',
      venue: 'IDEA 2026',
      status: 'Accepted',
      scope:
        'The paper measures how stable self reported confidence in large language models is across repeated runs, and how much that confidence shifts with demographic details in the prompt.',
      url: TODO_URL,
      emphasis: { research: 5, data: 3, bi: 3, qa: 2, dataquality: 1, support: 1 },
    },
  ],
  // Technical skills are per mode: each role lists only the rows and keywords that prove its own work.
  // Items are concrete keywords, tools and named techniques, never disciplines or catchphrases. The research
  // rows are the five rows the research CV prints, word for word, and the four frontend rows are the four rows
  // the Red Elephant resume prints, word for word; the other six one page resumes keep their own shorter rows
  // in src/resume/resumeContent.ts.
  skillsByRole: {
    research: [
      {
        id: 'languages',
        label: 'Programming languages',
        items: ['Python', 'R', 'SQL', 'Stata', 'C', 'C++', 'Bash', 'Julia', 'MATLAB'],
      },
      {
        id: 'methodology',
        label: 'Methodology',
        items: [
          'Monte Carlo Tree Search',
          'Evaluation rubric design',
          'Causal inference',
          'Regression',
          'Predictive modeling',
          'Reproducible benchmarking',
        ],
      },
      {
        id: 'deployment',
        label: 'Version control and deployment',
        items: ['Git', 'GitHub Actions', 'Docker', 'Linux'],
      },
      {
        id: 'software',
        label: 'Software',
        items: ['Jupyter', 'PostgreSQL', 'MySQL', 'MongoDB', 'LaTeX', 'ArcGIS', 'QGIS', 'Android Studio'],
      },
      {
        id: 'libraries',
        label: 'Libraries and frameworks',
        items: ['PyTorch', 'LangChain', 'vLLM', 'Pandas', 'NumPy', 'Matplotlib', 'Next.js'],
      },
    ],
    data: [
      {
        id: 'languages',
        label: 'Programming languages',
        items: ['Python', 'SQL', 'R', 'Stata', 'Bash'],
      },
      {
        id: 'methodology',
        label: 'Methodology',
        items: [
          'Data cleaning and wrangling',
          'Schema validation',
          'Regression',
          'Predictive modeling',
          'Causal inference',
        ],
      },
      {
        id: 'deployment',
        label: 'Version control and deployment',
        items: ['Git', 'GitHub Actions', 'Docker'],
      },
      {
        id: 'software',
        label: 'Software',
        items: ['PostgreSQL', 'MySQL', 'Jupyter', 'Streamlit', 'SQLite'],
      },
      {
        id: 'libraries',
        label: 'Libraries and frameworks',
        items: ['Pandas', 'NumPy', 'Matplotlib', 'React', 'TypeScript'],
      },
    ],
    dataquality: [
      {
        id: 'languages',
        label: 'Programming languages',
        items: ['Python', 'SQL', 'R', 'Stata', 'Bash'],
      },
      {
        id: 'governance',
        label: 'Governance and methods',
        items: [
          'Validation rules',
          'Column definitions',
          'Deduplication',
          'Schema checks',
          'Field level lineage',
          'Retention modeling',
        ],
      },
      {
        id: 'deployment',
        label: 'Version control and deployment',
        items: ['Git', 'GitHub Actions', 'Docker'],
      },
      {
        id: 'software',
        label: 'Software',
        items: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQLite', 'LaTeX'],
      },
      {
        id: 'libraries',
        label: 'Libraries and frameworks',
        items: ['Pandas', 'Pydantic', 'Kotlin', 'Android SDK'],
      },
    ],
    support: [
      {
        id: 'systems',
        label: 'Systems and networking',
        items: [
          'Active Directory Domain Services',
          'Group Policy',
          'IPv4 subnetting',
          'SSH',
          'OpenSSH',
          'Linux',
          'Windows',
        ],
      },
      {
        id: 'operations',
        label: 'Support operations',
        items: [
          'Incident triage',
          'Root cause analysis',
          'Runbook documentation',
          'Escalation diagnostics',
          'Backup recovery',
        ],
      },
      {
        id: 'deployment',
        label: 'Version control and deployment',
        items: ['Git', 'GitHub Actions', 'Docker', 'Proxmox VE', 'LXC'],
      },
      {
        id: 'software',
        label: 'Software',
        items: ['PostgreSQL', 'Firebase', 'Android Studio', 'Markdown'],
      },
      {
        id: 'languages',
        label: 'Programming languages',
        items: ['Python', 'Java', 'JavaScript', 'SQL', 'Bash'],
      },
    ],
    bi: [
      {
        id: 'languages',
        label: 'Programming languages',
        items: ['SQL', 'Python', 'R', 'Stata', 'MATLAB', 'Bash'],
      },
      {
        id: 'methodology',
        label: 'Methodology',
        items: [
          'KPI definition',
          'Metric reconciliation',
          'Reporting dimensions',
          'Regression',
          'Predictive modeling',
        ],
      },
      {
        id: 'deployment',
        label: 'Version control and deployment',
        items: ['Git', 'GitHub Actions', 'Docker'],
      },
      {
        id: 'software',
        label: 'Software',
        items: ['PostgreSQL', 'MySQL', 'Streamlit', 'Jupyter'],
      },
      {
        id: 'libraries',
        label: 'Libraries and frameworks',
        items: ['Pandas', 'NumPy', 'Next.js', 'TypeScript', 'Node.js', 'REST APIs'],
      },
    ],
    qa: [
      {
        id: 'frameworks',
        label: 'Testing frameworks',
        items: ['pytest', 'JUnit', 'Jest', 'Vitest', 'Espresso'],
      },
      {
        id: 'methods',
        label: 'Testing methods',
        items: [
          'Unit testing',
          'Integration testing',
          'End to end testing',
          'Manual regression scripts',
          'S1 through S4 severity triage',
        ],
      },
      {
        id: 'deployment',
        label: 'Version control and deployment',
        items: ['Git', 'GitHub Actions', 'Jenkins', 'Docker', 'Gradle', 'F Droid'],
      },
      {
        id: 'software',
        label: 'Software',
        items: ['Firestore emulator', 'Firebase Auth', 'PostgreSQL', 'Linux'],
      },
      {
        id: 'languages',
        label: 'Programming languages',
        items: ['Python', 'Java', 'JavaScript', 'TypeScript', 'C', 'C++', 'SQL', 'Bash'],
      },
    ],
    frontend: [
      {
        id: 'design',
        label: 'Design and Prototyping',
        items: [
          'Figma',
          'Adobe Photoshop',
          'Adobe Illustrator',
          'Canva',
          'Wireframing',
          'Responsive UI/UX Design',
        ],
      },
      {
        id: 'styling',
        label: 'Frontend and Styling',
        items: [
          'HTML5',
          'CSS3',
          'JavaScript',
          'jQuery',
          'React',
          'Tailwind CSS',
          'Bootstrap',
          'Sass',
          'Responsive Grid Systems',
          'Accessibility',
        ],
      },
      {
        id: 'cms',
        label: 'PHP and CMS Stack',
        items: [
          'PHP',
          'WordPress',
          'WooCommerce',
          'Decap CMS',
          'MySQL',
          'MariaDB',
          'Composer',
          'REST APIs',
          'SEO Fundamentals',
        ],
      },
      {
        id: 'deployment',
        label: 'Deployment and Collaboration',
        items: [
          'Git',
          'GitHub Actions',
          'CI/CD Deployment',
          'GitHub Pages',
          'Cloudflare',
          'Pull Request Reviews',
        ],
      },
    ],
  },
};
