export const projects = [
  {
    id: "diskartech",
    title: "DiskarTech",
    category: "Mobile",
    label: "FEATURED · MOBILE APPLICATION",
    year: "2026",
    description:
      "Connecting working students with flexible opportunities and local employers.",
    tech: ["React Native", "Expo", "TypeScript"],
    website: "https://diskartech.world",
    github: "https://github.com/mogsss/diskartech-frontend",
    detail:
      "A mobile job matching platform built around the needs of working students. The app brings job discovery, application tracking, employer tools, messaging, and interview scheduling into one experience.",
    features: [
      "Student and employer experiences",
      "Job discovery and application tracking",
      "Messaging and interview scheduling",
    ],
    visual: "phones",
  },
  {
    id: "diskartech-api",
    title: "DiskarTech API",
    category: "Web",
    label: "BACKEND · API DEVELOPMENT",
    year: "2026",
    description:
      "The Laravel backend behind job applications, accounts, and employer workflows.",
    tech: ["Laravel", "PHP", "MySQL"],
    github: "https://github.com/mogsss/diskartech-backend",
    detail:
      "A Laravel API supporting the DiskarTech platform, with authenticated routes for students and employers. Its workflows cover job posts, applications, account verification, and interview coordination.",
    features: [
      "Sanctum authenticated API routes",
      "Job posting and application workflows",
      "Student and employer account management",
    ],
    visual: "api",
  },
];
