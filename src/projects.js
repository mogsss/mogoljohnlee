import ordering from "./assets/orderingsystem.png";
import tasks from "./assets/mogstask.png";
import midterm from "./assets/midterm.png";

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
  {
    id: "ordering",
    title: "Ordering System",
    category: "Web",
    label: "WEB APPLICATION",
    year: "Earlier work",
    description:
      "A focused ordering interface for everyday small business operations.",
    tech: ["Laravel", "Tailwind CSS"],
    image: ordering,
    detail:
      "An earlier web project exploring how a clear ordering interface can support small business operations.",
    features: [
      "Order management interface",
      "Responsive page layouts",
      "Business workflow exploration",
    ],
  },
  {
    id: "mogstask",
    title: "MogsTask",
    category: "Mobile",
    label: "MOBILE · PRODUCTIVITY",
    year: "Earlier work",
    description:
      "A simple mobile experience for keeping daily tasks and schedules organized.",
    tech: ["React Native", "JavaScript"],
    image: tasks,
    detail:
      "A mobile productivity project focused on organizing everyday tasks through a straightforward interface.",
    features: [
      "Daily task organization",
      "Mobile interface design",
      "Schedule management",
    ],
  },
  {
    id: "midterm",
    title: "Web Development Study",
    category: "Web",
    label: "WEB · ACADEMIC PROJECT",
    year: "Earlier work",
    description:
      "Putting core web development and database concepts into practice.",
    tech: ["PHP", "MySQL", "Bootstrap"],
    image: midterm,
    detail:
      "An academic project applying foundational web development skills, database concepts, and basic backend logic.",
    features: [
      "PHP fundamentals",
      "Relational database concepts",
      "Responsive Bootstrap layouts",
    ],
  },
];
