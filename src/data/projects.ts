import { IProjectItem, ProjectType, RepoType } from "@/types";

/**
 * Card previews live in /public/gallery/project.
 * Files marked "NEW" below still need a screenshot dropped into that folder.
 * Until then the card falls back to a neutral placeholder instead of a broken image.
 */
const projects: IProjectItem[] = [
  {
    id: "gubuk-property-dashboard",
    title: "Gubuk Property Dashboard",
    description:
      "Internal sales and finance system for a housing developer. Admins run the whole unit sale here: location and house-type master data, sales, installment schedules and payments, commissions, cancellations, construction orders and the cash book.",
    icon: "/skills/nextjs.png",
    repoType: RepoType.Private,
    projectType: ProjectType.Freelance,
    organization: "CV Gubuk Properti",
    period: "Oct 2026 – Present",
    featured: true,
    media: {
      type: "image",
      src: "/gallery/project/gubuk-dashboard.png", // NEW
      alt: "Gubuk Property Dashboard sales table with filters",
    },
    tags: ["Next.js 14", "TypeScript", "Supabase", "PostgreSQL", "Vitest"],
  },
  {
    id: "braciate-2026",
    title: "Brawijaya Festival Appreciate 2026",
    description:
      "Frontend for the Braciate 2026 festival site at Universitas Brawijaya, from the coming-soon and landing pages to the admin side where student organizations send their submissions.",
    icon: "/skills/nextjs.png",
    repoType: RepoType.Private,
    projectType: ProjectType.JobWork,
    organization: "Universitas Brawijaya",
    period: "Jun 2026 – Oct 2026",
    url: "https://braciate.ub.ac.id/",
    media: {
      type: "video",
      src: "/gallery/project/braciate-landing.mp4",
      alt: "Braciate 2026 landing page walkthrough",
    },
    tags: ["Next.js", "Frontend", "Event"],
  },
  {
    id: "carevo",
    title: "Carevo, AI Career Platform",
    description:
      "Career planning app built in a BCC FILKOM team. Users explore career tracks, generate an ATS-friendly CV with AI and get bootcamp and certification picks for UI/UX, frontend or backend. I built the frontend.",
    icon: "/skills/react.svg",
    repoType: RepoType.Private,
    projectType: ProjectType.Personal,
    organization: "BCC FILKOM UB",
    period: "Apr 2026",
    media: {
      type: "video",
      src: "/gallery/project/bcc-2025.mp4",
      alt: "Carevo career platform demo",
    },
    tags: ["React", "Frontend", "AI"],
  },
  {
    id: "bms-marketing-system",
    title: "Marketing Management System",
    description:
      "Full-stack web app the marketing team at PT Berlian Muda Sukses uses to plan daily activities and log customer visits.",
    icon: "/skills/react.svg",
    repoType: RepoType.Private,
    projectType: ProjectType.JobWork,
    organization: "PT Berlian Muda Sukses",
    period: "Jan 2026",
    media: {
      type: "image",
      src: "/gallery/project/bms-marketing.png", // NEW
      alt: "Marketing visit report table",
    },
    tags: ["React", "Node.js", "Full-Stack"],
  },
  {
    id: "dms-bms-frontend",
    title: "Management System",
    description:
      "Internal app for daily admin and operational work at PT Berlian Muda Sukses. React frontend, with a separate Node.js and Express API.",
    icon: "/skills/javascript.svg",
    repoType: RepoType.Public,
    projectType: ProjectType.JobWork,
    organization: "PT Berlian Muda Sukses",
    period: "Dec 2025",
    githubUrl: "https://github.com/rvldrh/DMS_BMS_Frontend",
    media: {
      type: "image",
      src: "/gallery/project/bms-management.png", // NEW
      alt: "Management System daily task table",
    },
    tags: ["React", "JavaScript", "Full-Stack"],
  },
  {
    id: "backend-dms",
    title: "Management System API",
    description:
      "Node.js and Express backend that serves the PT Berlian Muda Sukses Management System.",
    icon: "/skills/nodejs.svg",
    repoType: RepoType.Public,
    projectType: ProjectType.JobWork,
    organization: "PT Berlian Muda Sukses",
    period: "Dec 2025",
    githubUrl: "https://github.com/rvldrh/BackendDMS",
    tags: ["Node.js", "Express", "Backend"],
  },
  {
    id: "berlianmudasukses-web",
    title: "PT Berlian Muda Sukses Company Profile",
    description: "Responsive company profile site for PT Berlian Muda Sukses.",
    icon: "/skills/css.svg",
    repoType: RepoType.Public,
    projectType: ProjectType.JobWork,
    organization: "PT Berlian Muda Sukses",
    githubUrl: "https://github.com/rvldrh/berlianmudasukses.my.id",
    url: "https://berlianmudasukses.my.id/",
    media: {
      type: "image",
      src: "/gallery/project/pt_bms.png",
      alt: "PT Berlian Muda Sukses homepage",
    },
    tags: ["HTML", "CSS", "Company Profile"],
  },
  {
    id: "ukk-kantin-fe",
    title: "Canteen Management System",
    description:
      "Canteen ordering system with admin, history and customer dashboards, built for the grade 12 Competency Assessment Exam (UKK) at SMK Telkom Malang.",
    icon: "/skills/typescript.svg",
    repoType: RepoType.Public,
    projectType: ProjectType.Personal,
    organization: "SMK Telkom Malang",
    period: "Apr 2025",
    githubUrl: "https://github.com/rvldrh/UKK_Kantin_FE",
    media: {
      type: "image",
      src: "/gallery/project/kantin-admin.png",
      alt: "Canteen admin dashboard",
    },
    tags: ["TypeScript", "CRUD", "School Project"],
  },
  {
    id: "react-storybook",
    title: "React Storybook",
    description:
      "Reusable React components, documented in Storybook during the frontend workflow at Machine Vision Indonesia.",
    icon: "/skills/react.svg",
    repoType: RepoType.Public,
    projectType: ProjectType.JobWork,
    organization: "Machine Vision Indonesia",
    period: "Jul 2024 – Oct 2024",
    githubUrl: "https://github.com/rvldrh/ReactStorybook",
    media: {
      type: "image",
      src: "/gallery/project/react-storybook.png",
      alt: "Storybook component preview",
    },
    tags: ["React", "Storybook", "Components"],
  },
  {
    id: "sportlinev3",
    title: "Sportline",
    description:
      "Sports e-commerce site, built with one teammate as the grade 11 final project.",
    icon: "/skills/javascript.svg",
    repoType: RepoType.Public,
    projectType: ProjectType.Personal,
    organization: "SMK Telkom Malang",
    period: "May 2024",
    githubUrl: "https://github.com/rvldrh/sportlinev3",
    media: {
      type: "image",
      src: "/gallery/project/sportline.png",
      alt: "Sportline homepage hero",
    },
    tags: ["JavaScript", "E-commerce", "Frontend"],
  },
  {
    id: "toko-online-rivaldo",
    title: "Toko Online",
    description: "Online shop in native PHP for the grade 11 Level Up Exam.",
    icon: "/skills/php.svg",
    repoType: RepoType.Public,
    projectType: ProjectType.Personal,
    organization: "SMK Telkom Malang",
    githubUrl: "https://github.com/rvldrh/toko_online_rivaldo",
    media: {
      type: "image",
      src: "/gallery/project/toko-online.png",
      alt: "Toko Online product listing",
    },
    tags: ["PHP", "MySQL", "School Project"],
  },
  {
    id: "ukl-day",
    title: "Level Up Exam API",
    description: "Backend-only project for the grade 11 Level Up Exam (UKL).",
    icon: "/skills/javascript.svg",
    repoType: RepoType.Public,
    projectType: ProjectType.Personal,
    organization: "SMK Telkom Malang",
    githubUrl: "https://github.com/rvldrh/UKL_Day",
    tags: ["JavaScript", "Backend", "School Project"],
  },
  {
    id: "olshop-digiup",
    title: "DigiUp Online Shop",
    description: "Online shop exercise from the Telkom Education Foundation DigiUp program.",
    icon: "/skills/javascript.svg",
    repoType: RepoType.Public,
    projectType: ProjectType.Personal,
    githubUrl: "https://github.com/rvldrh/olshop-DIGIUp",
    tags: ["JavaScript", "Online Shop", "Training"],
  },
  {
    id: "mic-2024",
    title: "MIC 2024 UI/UX Design",
    description:
      "App prototype for Moklet Idea Challenge 2024. The team reached demo day.",
    icon: "/skills/figma.png",
    repoType: RepoType.Public,
    projectType: ProjectType.Personal,
    period: "2024",
    url: "https://www.figma.com/design/3qLIVpxsTr2H6f6W4Uh5sE/Prototype?node-id=103-65",
    media: {
      type: "image",
      src: "/gallery/project/mic-2024.png",
      alt: "MIC 2024 Figma prototype screens",
    },
    tags: ["Figma", "UI/UX", "Competition"],
  },
  {
    id: "mic-2022",
    title: "MIC 2022 UI/UX Design",
    description: "App prototype for Moklet Idea Challenge 2022.",
    icon: "/skills/figma.png",
    repoType: RepoType.Public,
    projectType: ProjectType.Personal,
    period: "2022",
    url: "https://www.figma.com/proto/FFYDDRedFjqoTBK8Fbllwg/MIC_Keluarga_Cemara?page-id=0%3A1&node-id=1-19",
    media: {
      type: "image",
      src: "/gallery/project/mic-2022.png",
      alt: "MIC 2022 Figma prototype screens",
    },
    tags: ["Figma", "UI/UX", "Competition"],
  },
];

export default projects;
