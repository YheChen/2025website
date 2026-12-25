export type Project = {
  title: string;
  category?: string;
  description: string;
  tech: string[];
  imgAlt: string;
  imgSrc: string;
  github: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    title: "TorontoGuessr",
    category: "Games & puzzles",
    description:
      "A Street View game with multiplayer rooms, daily challenges and over 2,000 curated Toronto locations.",
    tech: [
      "TypeScript",
      "Next.js",
      "Tailwind CSS",
      "Supabase",
      "Google Maps API",
    ],
    imgAlt: "TorontoGuessr",
    imgSrc: "/projects/TorontoGuessrThumbnail.webp",
    github: "https://github.com/YheChen/TorontoGuessr",
    demo: "https://www.torontoguessr.ca/",
  },
  {
    title: "NovaOS",
    category: "Systems & developer tools",
    description:
      "An operating systems lab with a C-like compiler, a 32-bit virtual machine and a time-travel debugger.",
    tech: ["TypeScript", "Turborepo", "Vitest", "Playwright"],
    imgAlt: "NovaOS",
    imgSrc: "/projects/NovaOSThumbnail.webp",
    github: "https://github.com/YheChen/NovaOS",
    demo: "https://nova-os-lab.vercel.app/",
  },
  {
    title: "ChenDB",
    category: "Systems & developer tools",
    description:
      "A relational database written in Python with a visual explorer for storage, query plans and transactions.",
    tech: ["Python", "TypeScript", "React", "Pyodide", "WebAssembly"],
    imgAlt: "ChenDB visual database explorer",
    imgSrc: "/projects/ChenDBThumbnail.webp",
    github: "https://github.com/YheChen/ChenDB",
    demo: "https://chendb.vercel.app/",
  },
  {
    title: "FPS Engine",
    category: "Systems & developer tools",
    description:
      "Custom C++23 game engine and the online multiplayer shooter built on it, with an authoritative dedicated server, client-side prediction, snapshot interpolation, and lag compensation.",
    tech: ["C++", "CMake", "WebAssembly", "Catch2"],
    imgAlt: "FPS Engine multiplayer arena",
    imgSrc: "/projects/FPSThumbnail.webp",
    github: "https://github.com/YheChen/FPS",
    demo: "https://fps.yanzhenchen.ca/",
  },
  {
    title: "CMemoryViz",
    category: "Systems & developer tools",
    description:
      "Step through C programs and watch the stack, heap and pointers change. Includes breakpoints and an exam mode.",
    tech: ["TypeScript", "React", "Vite", "Monaco"],
    imgAlt: "CMemoryViz memory diagram",
    imgSrc: "/projects/CMemoryVizThumbnail.webp",
    github: "https://github.com/YheChen/CMemoryViz",
    demo: "https://c-memory-viz.vercel.app",
  },
  {
    title: "LeetCord",
    category: "Systems & developer tools",
    description:
      "Discord bot for LeetCode communities with linking, daily tracking, streaks, and leaderboards.",
    tech: ["TypeScript", "Discord.js", "Prisma", "PostgreSQL"],
    imgAlt: "LeetCord",
    imgSrc: "/projects/LeetCordThumbnail.webp",
    github: "https://github.com/YheChen/LeetCord",
  },
  {
    title: "Job Bot",
    category: "Systems & developer tools",
    description:
      "Discord bot that discovers software engineering internships across Ashby, Greenhouse, Lever, and Workday, then de-duplicates, scores, and posts them as rich embeds.",
    tech: ["Python", "discord.py", "SQLAlchemy", "PostgreSQL", "Docker"],
    imgAlt: "Job Bot",
    imgSrc: "/projects/placeholder-project.svg",
    github: "https://github.com/YheChen/Job-Bot",
  },
  {
    title: "PokéScale",
    category: "Games & puzzles",
    description:
      "Resize a Pokémon to match its real scale beside another species. Five rounds drawn from 1,025 species.",
    tech: ["Next.js", "TypeScript", "React", "Tailwind CSS", "Vitest"],
    imgAlt: "PokéScale scale-guessing game",
    imgSrc: "/projects/PokeScaleThumbnail.webp",
    github: "https://github.com/YheChen/PokemonSize",
    demo: "https://pokescale.vercel.app/",
  },
  {
    title: "Train in a Snap",
    category: "Machine learning & experiments",
    description:
      "Immersive AR safety training prototype with real-time voice guidance.",
    tech: ["Python", "TypeScript", "Flask", "Snap3D", "Vapi Voice AI"],
    imgAlt: "Train in a Snap",
    imgSrc: "/projects/TrainInASnapThumbnail.webp",
    github: "https://github.com/krishh-p/train-in-a-snap",
  },
  {
    title: "Wordle Solver",
    category: "Systems & developer tools",
    description:
      "Information-theory Wordle solver that recommends the highest-entropy next guess, with a Next.js UI and FastAPI backend.",
    tech: ["Next.js", "TypeScript", "FastAPI", "Python", "NumPy"],
    imgAlt: "Wordle Solver",
    imgSrc: "/projects/WordleSolverThumbnail.webp",
    github: "https://github.com/YheChen/WordleSolver",
    demo: "https://wordle-solver-chen.vercel.app/",
  },
  {
    title: "Gridwright",
    category: "Games & puzzles",
    description:
      "Daily logic and word puzzle platform with four games, procedurally generated boards verified by a solver, seeded daily challenges, and full offline play.",
    tech: ["Next.js", "TypeScript", "React", "Tailwind CSS", "Zustand"],
    imgAlt: "Gridwright puzzle platform",
    imgSrc: "/projects/GridwrightThumbnail.webp",
    github: "https://github.com/YheChen/LinkedinPractice",
    demo: "https://linkedin-games-tryhard.vercel.app/",
  },
  {
    title: "EyeTrack Ad Demo",
    category: "Machine learning & experiments",
    description:
      "A demo ad that only plays while you're looking at it, using in-browser MediaPipe gaze tracking that never leaves the device.",
    tech: ["React", "TypeScript", "Vite", "MediaPipe", "Tailwind CSS"],
    imgAlt: "EyeTrack Ad Demo",
    imgSrc: "/projects/EyeTrackerThumbnail.webp",
    github: "https://github.com/YheChen/UnethicalAdEyeTracker",
    demo: "https://unethical-ad-eye-tracker.vercel.app/",
  },
  {
    title: "TorontoEats",
    category: "Web applications",
    description:
      "A personal map of every restaurant I've eaten at in Toronto, with ratings, cuisine filters, and 2D and 3D map views.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "MapLibre", "Zustand"],
    imgAlt: "TorontoEats restaurant map",
    imgSrc: "/projects/TorontoEatsThumbnail.webp",
    github: "https://github.com/YheChen/RestaurantBlog",
    demo: "https://food.yanzhenchen.ca",
  },
  {
    title: "Columns",
    category: "Games & puzzles",
    description:
      "Browser remake of a MIPS assembly Columns puzzle game, reimplemented natively in TypeScript on Canvas.",
    tech: ["TypeScript", "Vite", "Canvas", "Tone.js"],
    imgAlt: "Columns",
    imgSrc: "/projects/ColumnsThumbnail.webp",
    github: "https://github.com/YheChen/Columns",
    demo: "https://columns-258.vercel.app/",
  },
  {
    title: "Indoor Outdoor Classifier",
    category: "Machine learning & experiments",
    description:
      "Flask web app that classifies indoor and outdoor images using a custom-trained CNN with 85% validation accuracy.",
    tech: ["PyTorch", "Flask", "Matplotlib", "scikit-learn"],
    imgAlt: "Indoor Outdoor Classifier",
    imgSrc: "/projects/IndoorDetectorThumbnail.webp",
    github: "https://github.com/YheChen/IndoorDetector",
  },
  {
    title: "GuessUp",
    category: "Games & puzzles",
    description: "Mobile charades game with custom prompts.",
    tech: ["React Native", "TypeScript"],
    imgAlt: "GuessUp",
    imgSrc: "/projects/GuessUpThumbnail.webp",
    github: "https://github.com/YheChen/GuessUp",
  },
  {
    title: "CSSU Website",
    category: "Web applications",
    description:
      "The University of Toronto Computer Science Student Union website.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    imgAlt: "CSSU Website",
    imgSrc: "/projects/CSSUSiteThumbnail.webp",
    github: "https://github.com/cssu/cssu.ca",
    demo: "https://www.cssu.ca",
  },
  {
    title: "Gyroscopic Authenticator",
    category: "Machine learning & experiments",
    description: "Phone tilt-based authentication system.",
    tech: ["Next.js", "React Native", "Firebase"],
    imgAlt: "Gyroscopic Authenticator",
    imgSrc: "/projects/TiltAuthThumbnail.webp",
    github: "https://github.com/YheChen/UofTHacks12",
  },
  {
    title: "Movie Review Platform",
    category: "Web applications",
    description: "Java-based movie review system with MongoDB.",
    tech: ["Java", "Swing", "MongoDB"],
    imgAlt: "Movie Review Platform",
    imgSrc: "/projects/IMDBRipOffThumbnail.webp",
    github: "https://github.com/YheChen/IMDBRipOff",
  },
  {
    title: "Player Profile Analyzer",
    category: "Web applications",
    description:
      "Game performance metrics analysis tool for League of Legends.",
    tech: ["Next.js", "React", "TypeScript"],
    imgAlt: "Player Profile Analyzer",
    imgSrc: "/projects/OPGGThumbnail.webp",
    github: "https://github.com/YheChen/leagueplayertrackerv2",
  },
  {
    title: "Health Record Summarizer",
    description: "AI-powered medical record analysis tool.",
    tech: ["React", "Python"],
    imgAlt: "Health Record Summarizer",
    imgSrc: "/projects/MedEasyThumbnail.webp",
    github: "https://github.com/gr125/treehacks24",
  },
  {
    title: "Pokedex Web App",
    category: "Web applications",
    description: "A searchable Pokémon directory built with React.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    imgAlt: "Pokedex Web App",
    imgSrc: "/projects/PokedexThumbnail.webp",
    github: "https://github.com/YheChen/pokedex",
    demo: "https://pokedex-yhechen.vercel.app/",
  },
  {
    title: "Todo List",
    category: "Web applications",
    description: "Simple task management app.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    imgAlt: "Todo List",
    imgSrc: "/projects/TodoListThumbnail.webp",
    github: "https://github.com/YheChen/chentodo",
    demo: "https://chentodo.vercel.app/",
  },
  {
    title: "Grade Calculator",
    category: "Web applications",
    description: "Calculator for course grades that supports multiple courses.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    imgAlt: "Grade Calculator",
    imgSrc: "/projects/GradeCalculatorThumbnail.webp",
    github: "https://github.com/YheChen/GradeCalculator",
    demo: "https://multi-grade-calculator.vercel.app/",
  },
  {
    title: "Job Application Helper",
    description: "A clipboard for recurring job application questions.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    imgAlt: "Job Copy Paste Helper",
    imgSrc: "/projects/JobAppThumbnail.webp",
    github: "https://github.com/YheChen/Job-Application-Copy-Paste",
    demo: "https://job-application-copy-paste.vercel.app/",
  },
  {
    title: "Exam Timer",
    description: "Live countdown for upcoming tests.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    imgAlt: "ExamCountdown",
    imgSrc: "/projects/ExamCountdownThumbnail.webp",
    github: "https://github.com/YheChen/ExamCountdown",
    demo: "https://examcount-down.vercel.app/",
  },
  {
    title: "Graphing Calculator",
    description: "Online graphing calculator.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    imgAlt: "Graphing Calculator",
    imgSrc: "/projects/GraphingCalcThumbnail.webp",
    github: "https://github.com/YheChen/GraphingCalculator",
    demo: "https://yz-graphing-calculator-app.vercel.app/",
  },
  {
    title: "Guess Who Game",
    category: "Games & puzzles",
    description: "A guessing game to play with friends.",
    tech: ["Next.js", "JavaScript", "Tailwind CSS"],
    imgAlt: "Guess Who Game",
    imgSrc: "/projects/GuessWhoThumbnail.webp",
    github: "https://github.com/YheChen/GuessWho",
    demo: "https://cssuguesswho.vercel.app",
  },
];

export const hiddenProjectTitles = new Set<string>([
  "Health Record Summarizer",
  "Job Application Helper",
  "Graphing Calculator",
  "Exam Timer",
]);

export const visibleProjects = projects.filter(
  (project) => !hiddenProjectTitles.has(project.title),
);
