import type { SkillGroup } from "./types";

/** Skill groups from the old Skills section, without self-rated levels. */
export const skills: SkillGroup[] = [
  {
    title: "Programming Languages",
    items: [
      { title: "JavaScript", icon: "/skills/javascript.svg" },
      { title: "TypeScript", icon: "/skills/typescript.svg" },
    ],
  },
  {
    title: "Frontend Development",
    items: [
      { title: "Next.js", icon: "/skills/nextjs.png" },
      { title: "React.js", icon: "/skills/react.svg" },
    ],
  },
  {
    title: "Backend Development",
    items: [
      { title: "Node.js", icon: "/skills/nodejs.svg" },
      { title: "Express.js", icon: "/skills/express.svg" },
    ],
  },
  {
    title: "Database Management",
    items: [
      { title: "PostgreSQL", icon: "/skills/postgresql.svg" },
      { title: "MongoDB", icon: "/skills/mongodb.svg" },
      { title: "MySQL", icon: "/skills/mysql.svg" },
    ],
  },
  {
    title: "Nontechnical Skills",
    items: [
      { title: "Problem Solving", icon: "/images/logical-thinking.png" },
      { title: "Collaboration", icon: "/images/collaboration.png" },
      { title: "Analytical Skills", icon: "/images/analytical-skills.png" },
    ],
  },
];

/** Short list for compact chips. */
export const stack = [
  "React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Express", "Laravel",
  "Supabase", "PostgreSQL", "MySQL", "MongoDB", "Figma",
];
