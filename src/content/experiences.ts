import type { Experience } from "./types";

/** All roles from the old Experience section. */
export const experiences: Experience[] = [
  {
    designation: "Freelance Web Developer",
    company: "CV Gubuk Properti",
    startDate: "Oct 2026",
    isCurrentJob: true,
    location: "Remote",
    employmentType: "Part-time",
    shortDescription:
      "I design, build and maintain Gubuk Property Dashboard, the internal web app the company's admin team uses every day to run house sales: master data, sales, installment schedules and payments, commissions, cancellations, construction orders and the cash book.",
    description: [
      "Built the full dashboard UI with Next.js 14 (App Router), React and TypeScript, including a sales wizard, booking detail pages, filterable data tables and Excel export.",
      "Designed the Supabase (PostgreSQL) data layer: ordered SQL migrations, RPC functions, financial report views and role-based access policies for Superadmin, Developer, Location Admin and Expense Input.",
      "Shipped a complete permission system with a \"view as\" mode for testing roles and an activity log for developers.",
      "Cut database memory load by splitting heavy queries, paginating fetches per page and tuning realtime refresh.",
      "Guard calculation accuracy with parity tests and Vitest unit tests, plus build, lint and typecheck gates before each release.",
      "Handle ongoing client change requests through sprint plans, pull request notes and staged releases that keep the admin team's existing workflow intact.",
    ],
    skills: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL", "Vitest"],
  },
  {
    designation: "React.js Developer Tech Class",
    company: "Telkom Digital Academy",
    startDate: "Dec 2024",
    endDate: "Dec 2024",
    isCurrentJob: false,
    location: "Malang, Indonesia",
    description: [
      "Developed and maintained scalable web applications using Next.js and React.js.",
      "Collaborated with cross-functional teams to implement features and improve application architecture.",
      "Applied responsive design principles to ensure a seamless user experience across different devices.",
    ],
  },
  {
    designation: "UI/UX Design in Moklet Youth Digitalent 2024",
    company: "Telkom Digital Academy",
    startDate: "Dec 2024",
    endDate: "Dec 2024",
    isCurrentJob: false,
    location: "Malang, Indonesia",
    description: [
      "Created UI/UX designs that enhance usability and align with digital branding objectives.",
      "Utilized design tools like Figma to create wireframes, prototypes, and high-fidelity mockups.",
      "Conducted user testing and feedback sessions to iterate and refine interface designs.",
    ],
  },
  {
    designation: "System Analyst Intern",
    company: "Machine Vision Indonesia",
    startDate: "Sep 2024",
    endDate: "Oct 2024",
    isCurrentJob: false,
    location: "Remote",
    description: [
      "Developed backend endpoints and structured data for frontend integration.",
      "Analyzed workflow requirements from PT Zeus Kimitama Indonesia for optimal system design.",
      "Enhanced coordination between system logic and UI requirements.",
    ],
  },
  {
    designation: "Education Mentor",
    company: "Machine Vision Indonesia",
    startDate: "Jul 2024",
    endDate: "Dec 2024",
    isCurrentJob: false,
    location: "SMK Telkom Malang & SMK Telkom Sidoarjo",
    description: [
      "Mentored students in React, Next.js, Redux, and TypeScript during the MVI Bootcamp.",
      "Designed interactive sessions to enhance understanding of modern web technologies.",
      "Promoted collaborative learning and project-based development practices.",
    ],
  },
  {
    designation: "Frontend Developer Intern",
    company: "Machine Vision Indonesia",
    startDate: "Jul 2024",
    endDate: "Oct 2024",
    isCurrentJob: false,
    location: "Remote",
    description: [
      "Developed frontend interfaces and performed slicing for PT Zeus Kimiatama projects.",
      "Applied TypeScript and modern UI frameworks for production-level interfaces.",
      "Worked in an agile environment to deliver functional and aesthetic web components.",
    ],
  },
  {
    designation: "Wordpress Developer Intern",
    company: "Jagoan Hosting Indonesia",
    startDate: "Jan 2024",
    endDate: "Jan 2024",
    isCurrentJob: false,
    location: "Malang, Indonesia",
    description: [
      "Contributed to full-stack web development using WordPress CMS for internal and client projects.",
      "Customized WordPress themes and plugins to meet specific functionality and branding needs.",
      "Integrated REST APIs and optimized website performance for user experience and SEO.",
      "Collaborated with the team to maintain code quality and deliver responsive design implementations.",
    ],
  },
  {
    designation: "Web Developer",
    company: "PT Berlian Muda Sukses",
    startDate: "Jun 2023",
    isCurrentJob: true,
    location: "Remote",
    description: [
      "Built the Management System (Dec 2025) and the Marketing Management System (Jan 2026), two full-stack internal apps for daily operations and customer visit tracking.",
      "Built a fully responsive static website to establish the company's online presence.",
      "Collaborated with internal teams to align content with company branding.",
      "Implemented modern HTML, CSS, and JavaScript for clean and accessible web design.",
    ],
  },
  {
    designation: "UI/UX Design in Moklet Youth Digitalent 2022",
    company: "Telkom Digital Academy",
    startDate: "Dec 2022",
    endDate: "Dec 2022",
    isCurrentJob: false,
    location: "Malang, Indonesia",
    description: [
      "Designed intuitive user interfaces and user experiences for educational digital projects.",
      "Worked collaboratively with peers to apply fundamental UI/UX principles.",
      "Presented design solutions and received feedback in team-based critique sessions.",
    ],
  },
];


