export const experience = [
  {
    org: "Bree",
    logo: "/Bree.webp",
    batch: "YC S21",
    place: "Toronto, ON",
    role: "Software Engineer Intern",
    period: "May 2026 – Present",
    summary:
      "I led the migration of Bree’s React Native app to Expo Router across ",
    scale: "78 screens and 230+ call sites",
    impact:
      ". I blocked duplicate Interac e-Transfers by checking for a payment acknowledgement before each retry.",
    more: "Migration and backend details",
    details: [
      "I planned four milestones across 25 tickets and kept all nine navigation APIs working as we switched from React Navigation in stages. CI ran the same 745 Jest tests against both routers. I added typed routes and encoded parameters to keep personal data out of URLs.",
      "Bree serves over 800,000 users. I stored provider acknowledgements and keyed retries for idempotency to protect against duplicate and dropped payments.",
      "I built TypeScript webhooks on AWS Lambda that handled out-of-order events and read-replica lag, and wrote 11 production PostgreSQL migrations.",
      "I built tools for support staff in Zendesk and Slack to flag duplicate replies and route refunds and chargebacks. I also worked on secure exports with React, Material UI, Netlify Functions and Supabase.",
      "Bree selected three engineering interns from over 3,000 applicants. I was one of them.",
    ],
  },
  {
    org: "University of Toronto",
    logo: "/uoftcslogo.webp",
    place: "Computer Science · Toronto, ON",
    role: "Undergraduate Researcher",
    period: "Jul 2026 – Present",
    summary:
      "With Professor Jack Sun, I study how practice questions and peer discussion in IQBank help students learn operating systems in CSC369.",
    more: "Teaching assistant roles",
    details: [
      "Teaching Assistant, Dec 2026 – Present. CSC165H1, Mathematical Expression and Reasoning for Computer Science (Winter 2027), with Professors Harry Sha and Gary Baumgartner.",
      "Teaching Assistant, Jan – Apr 2026. I graded and invigilated two tests and the final exam for CSC165H1 (Winter 2026) with Professors François Pitt and Gary Baumgartner.",
    ],
  },
  {
    org: "Engineering Career Centre",
    logo: "/EngCareerCentre.webp",
    place: "University of Toronto · Toronto, ON",
    role: "Educational Technology & UX Developer",
    period: "May 2025 – Mar 2026",
    summary:
      "I redesigned navigation and improved accessibility in the PEY Co-op Hub for 5,000+ engineering students. Engagement with course content rose 25%.",
    more: "Platform and workflow details",
    details: [
      "At the Faculty of Applied Science & Engineering, I standardized the way instructors created course shells in Quercus, cutting setup time by 70%.",
      "I put backups in place for over ten preparatory and co-op course shells in Canvas, cutting recovery time by 90%. The centre extended my original four-month term by eight months.",
    ],
  },
];

// The site records each appointment separately, including overlapping CSSU roles.
export const leadership = [
  {
    org: "Computer Science Student Union",
    highlight:
      "As president, I lead a 10-person executive team. Previously, I raised $14,300 in sponsorships.",
    roles: [
      {
        title: "President",
        period: "May 2026 – Present",
        note: "I oversee technical projects and student programming for over 2,300 computer science students at the University of Toronto.",
      },
      {
        title: "Vice President of External Relations",
        period: "May 2024 – Apr 2026",
        note: "I secured sponsorships from ten companies and led three associates in organizing eight career events. Those events and three career fairs reached over 2,300 students.",
      },
      {
        title: "Director of Technology",
        period: "May – Aug 2025",
        note: "I reorganized the CSSU technology team and coordinated summer projects ahead of the next round of developer recruitment.",
      },
    ],
  },
  {
    org: "IQBank",
    highlight:
      "I lead six developers building an exam practice platform used by 300+ students each semester.",
    roles: [
      {
        title: "Technical Lead & Software Engineer",
        period: "May 2026 – Present",
        note: "I review code, mentor contributors and guide architecture. I built role-based access controls and bulk CSV account creation with React, TypeScript, Node.js, Prisma and PostgreSQL.",
      },
      {
        title: "Software Engineer",
        period: "Jan – Apr 2026",
        note: "I built user profiles and saved unfinished discussion posts in local storage so students could return to drafts. I worked with Professor Kuei Jack Sun in Toronto.",
      },
    ],
  },
  {
    org: "MarkUs",
    highlight:
      "I contributed 20 merged pull requests to an open-source grading platform used by 15,000+ students.",
    roles: [
      {
        title: "Open Source Software Engineer",
        period: "May – Dec 2026",
        note: "I worked on authentication, instructor workflows, course administration and tests in Ruby on Rails. The University of Toronto’s MarkUs project also serves Waterloo and École Centrale de Nantes.",
      },
    ],
  },
  {
    org: "UTMIST",
    highlight:
      "The University of Toronto Machine Intelligence Team merged 15 of my pull requests for its website.",
    roles: [
      {
        title: "Software Engineer",
        period: "May 2025 – Oct 2026",
        note: "I built admin tools, access controls and responsive interfaces, added analytics and improved performance on a Next.js, TypeScript and Supabase platform with 1,500+ monthly visitors.",
      },
    ],
  },
  {
    org: "Fields Institute",
    highlight:
      "I led 75-minute math workshops for school groups from across Ontario.",
    roles: [
      {
        title: "Workshop Facilitator",
        period: "Sep 2024 – Apr 2025",
        note: "I prepared lessons on mathematics beyond the school curriculum for the Fields Trip program at the Fields Institute for Research in Mathematical Sciences.",
      },
    ],
  },
];

export const skills = {
  Languages: "TypeScript, Python, C++, C, Java, Ruby, SQL, JavaScript, Go, R",
  "Web & mobile":
    "React, Next.js, React Native, Expo, Node.js, Express, Ruby on Rails, Vite, Tailwind CSS, HTML, CSS",
  "Data & infrastructure":
    "PostgreSQL, Prisma, Supabase, AWS, Docker, Nginx, Linux, Git, GitHub Actions",
  "Machine learning":
    "PyTorch, scikit-learn, OpenCV, pandas, NumPy, Matplotlib",
};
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
