import type { SkillGroup } from "./types";

/** Skill groups and levels from the old Skills section (PostgreSQL was commented out there; it is back now). */
export const skills: SkillGroup[] = [
  {
    title: "Programming Languages",
    items: [
      { title: "JavaScript", level: "Expert", icon: "/skills/javascript.svg" },
      { title: "TypeScript", level: "Intermediate", icon: "/skills/typescript.svg" },
    ],
  },
  {
    title: "Frontend Development",
    items: [
      { title: "Next.js", level: "Expert", icon: "/skills/nextjs.png" },
      { title: "React.js", level: "Expert", icon: "/skills/react.svg" },
    ],
  },
  {
    title: "Backend Development",
    items: [
      { title: "Node.js", level: "Expert", icon: "/skills/nodejs.svg" },
      { title: "Express.js", level: "Expert", icon: "/skills/express.svg" },
    ],
  },
  {
    title: "Database Management",
    items: [
      { title: "PostgreSQL", level: "Intermediate", icon: "/skills/postgresql.svg" },
      { title: "MongoDB", level: "Intermediate", icon: "/skills/mongodb.svg" },
      { title: "MySQL", level: "Beginner", icon: "/skills/mysql.svg" },
    ],
  },
  {
    title: "Nontechnical Skills",
    items: [
      { title: "Problem Solving", level: "Expert", icon: "/images/logical-thinking.png" },
      { title: "Collaboration", level: "Expert", icon: "/images/collaboration.png" },
      { title: "Analytical Skills", level: "Expert", icon: "/images/analytical-skills.png" },
    ],
  },
];

/** Short list for compact chips. */
export const stack = [
  "React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Express", "Laravel",
  "Supabase", "PostgreSQL", "MySQL", "MongoDB", "Figma",
];
