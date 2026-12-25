export type ResumeEntry = {
  logo: string;
  logoAlt: string;
  role: string;
  org: string;
  period: string;
  bullets: string[];
};

export const experience: ResumeEntry[] = [
  {
    logo: "/Bree.webp",
    logoAlt: "Bree logo",
    role: "Software Engineer Intern",
    org: "Bree (YC S21), Toronto, ON",
    period: "May 2026 – Dec 2026",
    bullets: [
      "Selected as 1 of 3 Software Engineering interns from a pool of 3,000+ applicants.",
      "Hardened Interac e-Transfer disbursement against duplicate and dropped payments by persisting provider acknowledgements, keying retries for idempotency, and blocking retries on already-acknowledged transfers.",
      "Built webhook receivers and ingestion modules in TypeScript on AWS Lambda that propagate retryable failures and guard against out-of-order delivery; authored 11 production PostgreSQL migrations.",
      "Led the migration of Bree's production React Native application from React Navigation to Expo Router across 78 screens and 230+ navigation call sites; scoped a 4-milestone, 25-ticket roadmap, built migration infrastructure, and coordinated delivery through incremental releases.",
      "Designed a dual-mode navigation architecture preserving all 9 existing helper APIs, implemented typed routes, deep-link ownership, analytics parity, and route-completeness validation, then verified both routing implementations against the application's 745-test Jest suite.",
      "Built production full-stack features for a consumer fintech platform serving over 800,000 users using React, Material UI, AWS Lambda, Netlify Functions, and Supabase/PostgreSQL; delivered internal tooling, workflow automation, secure data exports, and operational improvements for customer-support teams.",
      "Built operational automation for Zendesk and Slack, implementing repeated-customer detection, duplicate-reply detection, refund routing, chargeback handling, and backend improvements for application-state accuracy.",
    ],
  },
  {
    logo: "/uoftcslogo.webp",
    logoAlt: "University of Toronto logo",
    role: "Teaching Assistant",
    org: "University of Toronto, Department of Computer Science",
    period: "Dec 2026 – Present",
    bullets: [
      "CSC165H1: Mathematical Expression and Reasoning for Computer Science (Winter 2027), with Professor Harry Sha and Professor Gary Baumgartner.",
    ],
  },
  {
    logo: "/uoftcslogo.webp",
    logoAlt: "University of Toronto logo",
    role: "Undergraduate Researcher",
    org: "University of Toronto, Department of Computer Science",
    period: "Jul 2026 – Present",
    bullets: [
      "Computing education research on how students learn from practice questions and peer discussion, using IQBank in CSC369 (Operating Systems), supervised by Professor Jack Sun.",
    ],
  },
  {
    logo: "/uoftcslogo.webp",
    logoAlt: "University of Toronto logo",
    role: "Teaching Assistant",
    org: "University of Toronto, Department of Computer Science",
    period: "Jan 2026 – Apr 2026",
    bullets: [
      "CSC165H1: Mathematical Expression and Reasoning for Computer Science (Winter 2026), with Professor François Pitt and Professor Gary Baumgartner.",
      "Graded and invigilated two of the term tests and the final exam.",
    ],
  },
  {
    logo: "/EngCareerCentre.webp",
    logoAlt: "Engineering Career Centre logo",
    role: "Educational Technology & UX Developer",
    org: "U of T, Faculty of Applied Science, Engineering Career Centre",
    period: "May 2025 – Mar 2026",
    bullets: [
      "Developed digital learning platforms and UI/UX improvements for the PEY Co-op Hub, used by 5,000+ engineering PEY students, increasing content engagement by 25% through enhanced navigation and accessibility.",
      "Designed and implemented a structured process for Quercus shell creation, reducing setup time by 70% and identifying key inefficiencies in existing workflows.",
      "Established a reliable backup system for 10+ preparatory and co-op program shells, streamlining instructor workflows and reducing content recovery time by 90% despite automation limitations in Canvas.",
      "Earned an 8-month extension beyond the initial 4-month term in recognition of excellent performance.",
    ],
  },
];

export const leadership: ResumeEntry[] = [
  {
    logo: "/CSSULOGO.webp",
    logoAlt: "CSSU logo",
    role: "President",
    org: "Computer Science Student Union, Toronto, ON",
    period: "May 2026 – Present",
    bullets: [
      "Lead a 10-person executive team, overseeing technical initiatives and student programming for the union.",
    ],
  },
  {
    logo: "/CSSULOGO.webp",
    logoAlt: "CSSU logo",
    role: "Vice President of External Relations",
    org: "Computer Science Student Union, Toronto, ON",
    period: "May 2024 – Apr 2026",
    bullets: [
      "Raised a total of $14,300 in sponsorships over two years by securing collaborations with 10 companies.",
      "Led a team of 3 associates to organize 8 professional development events, including information sessions, resume review panels, and networking mixers.",
      "Hosted 3 career fairs connecting students with employers for recruitment opportunities; events and fairs reached over 2,300 students combined.",
    ],
  },
  {
    logo: "/CSSULOGO.webp",
    logoAlt: "CSSU logo",
    role: "Director of Technology",
    org: "Computer Science Student Union, Toronto, ON",
    period: "May 2025 – Aug 2025",
    bullets: [
      "Restructured the CSSU technology team over the summer, coordinating technical projects and establishing the team structure used for subsequent developer recruitment and development.",
    ],
  },
  {
    logo: "/iqbank.webp",
    logoAlt: "IQBank logo",
    role: "Technical Lead & Software Engineer",
    org: "IQBank, Toronto, ON · Hybrid",
    period: "May 2026 – Present",
    bullets: [
      "Lead a team of 6 developers, driving architecture decisions, reviewing pull requests, mentoring newer contributors, and coordinating frontend and backend feature delivery.",
      "Built administrative features using React, TypeScript, Node.js, Prisma, and PostgreSQL, including role-based access control and bulk CSV account creation for an exam-preparation platform serving 300+ students each semester.",
    ],
  },
  {
    logo: "/iqbank.webp",
    logoAlt: "IQBank logo",
    role: "Software Engineer",
    org: "IQBank, Toronto, ON · Hybrid",
    period: "Jan 2026 – Apr 2026",
    bullets: [
      "Built a user profile system in a TypeScript monorepo using React, Tailwind CSS, Node.js, Prisma, and PostgreSQL for an exam-preparation platform serving 300+ students per semester.",
      "Implemented local-storage-backed draft persistence for discussion threads, letting users resume unfinished posts across sessions.",
      "Worked under the supervision of Prof. Kuei Jack Sun on IQBank, a production-grade exam preparation platform used by university students.",
    ],
  },
  {
    logo: "/markuslogo.webp",
    logoAlt: "MarkUs project logo",
    role: "Open Source Software Engineer",
    org: "University of Toronto, Department of Computer Science, MarkUs Project · Toronto, ON",
    period: "May 2026 – Dec 2026",
    bullets: [
      "Contributed 40 merged pull requests to MarkUs, an open-source Ruby on Rails assignment-management platform used by over 15,000 students across the University of Toronto, University of Waterloo, and École Centrale de Nantes, improving authentication, instructor workflows, course administration, and testing infrastructure.",
    ],
  },
  {
    logo: "/UTMIST_logo.webp",
    logoAlt: "UTMIST logo",
    role: "Software Engineer",
    org: "University of Toronto Machine Intelligence Team",
    period: "May 2025 – Oct 2026",
    bullets: [
      "Developed features for a Next.js, TypeScript, and Supabase platform serving 1,500+ monthly visitors, including administrative tooling and access-control functionality.",
      "Contributed 15 merged pull requests implementing administrative tooling, responsive interfaces, analytics integration, and performance improvements.",
    ],
  },
  {
    logo: "/Fields.webp",
    logoAlt: "Fields Institute logo",
    role: "Workshop Facilitator",
    org: "The Fields Institute for Research in Mathematical Sciences",
    period: "Sep 2024 – Apr 2025",
    bullets: [
      "The Fields Trip program gives schools across Ontario the chance to bring students to the Department of Mathematics for a 75-minute math workshop, introducing concepts not typically covered in the standard curriculum.",
      "As a workshop facilitator, I prepare lesson plans ahead of time and lead students through the chosen topic.",
    ],
  },
];

export const coursework: string[] = [
  "CSC494: CS Project, IQBank",
  "CSC485: Computational Linguistics",
  "CSC413: Neural Networks & Deep Learning",
  "CSC384: Intro to Artificial Intelligence",
  "CSC373: Advanced Algorithms",
  "CSC369: Operating Systems",
  "CSC343: Introduction to Databases",
  "CSC311: Intro to Machine Learning",
  "CSC309: Programming on the Web",
  "CSC263: Data Structures & Analysis",
  "CSC258: Computer Organization",
  "CSC209: Software Tools & Systems Programming",
  "CSC207: Software Design",
  "CSC165: Mathematical Expression & Reasoning",
  "CSC148: Introduction to Computer Science",
  "CSC108: Introduction to Computer Programming",
];
