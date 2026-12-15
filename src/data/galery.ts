export type GalleryCategory = "Client work" | "Campus" | "School" | "Design";

export interface IGalleryItem {
  type: "image" | "video";
  src: string;
  alt: string;
  title: string;
  description: string;
  category: GalleryCategory;
  year?: string;
}

// Files marked NEW still need to be added to /public/gallery/project.
export const galleryItems: IGalleryItem[] = [
  {
    type: "image",
    src: "/gallery/project/gubuk-dashboard.png", // NEW
    alt: "Gubuk Property Dashboard sales overview",
    title: "Gubuk Property Dashboard",
    description:
      "Sales and finance dashboard for CV Gubuk Properti. Admins track unit sales, installments, commissions and the cash book in one place.",
    category: "Client work",
    year: "2026",
  },
  {
    type: "image",
    src: "/gallery/project/gubuk-sales-wizard.png", // NEW
    alt: "Gubuk Property Dashboard sales wizard",
    title: "Gubuk Property: Sales Wizard",
    description:
      "Step-by-step flow for recording a house sale, from buyer data to the payment schedule.",
    category: "Client work",
    year: "2026",
  },
  {
    type: "image",
    src: "/gallery/project/gubuk-booking-detail.png", // NEW
    alt: "Gubuk Property Dashboard booking detail page",
    title: "Gubuk Property: Booking Detail",
    description:
      "Detail page for one booking with installment status, commissions and the activity history.",
    category: "Client work",
    year: "2026",
  },
  {
    type: "image",
    src: "/gallery/project/bms-marketing.png", // NEW
    alt: "Marketing Management System visit table",
    title: "Marketing Management System",
    description:
      "Daily marketing plans and customer visit tracking for PT Berlian Muda Sukses.",
    category: "Client work",
    year: "2026",
  },
  {
    type: "image",
    src: "/gallery/project/bms-management.png", // NEW
    alt: "Management System daily task table",
    title: "Management System",
    description:
      "Internal app for daily admin and operational work at PT Berlian Muda Sukses.",
    category: "Client work",
    year: "2025",
  },
  {
    type: "video",
    src: "/gallery/project/braciate-landing.mp4",
    alt: "Braciate 2026 landing page walkthrough",
    title: "Braciate 2026: Landing Page",
    description:
      "Landing page for Brawijaya Festival Appreciate 2026 at Universitas Brawijaya.",
    category: "Campus",
    year: "2026",
  },
  {
    type: "video",
    src: "/gallery/project/braciate-coming-soon.mp4",
    alt: "Braciate 2026 coming soon page",
    title: "Braciate 2026: Coming Soon",
    description: "Countdown page that ran before the festival site launched.",
    category: "Campus",
    year: "2026",
  },
  {
    type: "video",
    src: "/gallery/project/bcc-2025.mp4",
    alt: "Carevo career planning platform demo",
    title: "Carevo",
    description:
      "AI career platform from the BCC FILKOM selection. Users explore career tracks, generate an ATS-friendly CV and get bootcamp picks.",
    category: "Campus",
    year: "2026",
  },
  {
    type: "video",
    src: "/gallery/project/final-ddap.mp4",
    alt: "UniFind lost and found prototype demo",
    title: "UniFind",
    description:
      "Lost-and-found concept app, the final project for the UI Design Fundamentals course. A prototype for testing flows, not a production build.",
    category: "Design",
    year: "2025",
  },
  {
    type: "video",
    src: "/gallery/project/myd-2024.mp4",
    alt: "Up-Chise app prototype demo",
    title: "Up-Chise",
    description: "Prototype walkthrough of Up-Chise, a franchise app concept.",
    category: "Design",
    year: "2024",
  },
  {
    type: "image",
    src: "/gallery/project/pt_bms.png",
    alt: "PT Berlian Muda Sukses homepage",
    title: "PT Berlian Muda Sukses",
    description: "Company profile website for PT Berlian Muda Sukses.",
    category: "Client work",
    year: "2023",
  },
  {
    type: "image",
    src: "/gallery/project/kantin-admin.png",
    alt: "Canteen admin dashboard",
    title: "Canteen: Admin Dashboard",
    description: "Grade 12 Competency Assessment Exam (UKK) project.",
    category: "School",
    year: "2025",
  },
  {
    type: "image",
    src: "/gallery/project/kantin-history.png",
    alt: "Canteen order history page",
    title: "Canteen: Order History",
    description: "Grade 12 Competency Assessment Exam (UKK) project.",
    category: "School",
    year: "2025",
  },
  {
    type: "image",
    src: "/gallery/project/kantin-user.png",
    alt: "Canteen customer dashboard",
    title: "Canteen: Customer View",
    description: "Grade 12 Competency Assessment Exam (UKK) project.",
    category: "School",
    year: "2025",
  },
  {
    type: "image",
    src: "/gallery/project/react-storybook.png",
    alt: "React Storybook component preview",
    title: "React Storybook",
    description:
      "Component library documented in Storybook during the industry class with Machine Vision Indonesia.",
    category: "Client work",
    year: "2024",
  },
  {
    type: "image",
    src: "/gallery/project/sportline.png",
    alt: "Sportline homepage",
    title: "Sportline",
    description: "Grade 11 final project, a sports e-commerce site.",
    category: "School",
    year: "2024",
  },
  {
    type: "image",
    src: "/gallery/project/toko-online.png",
    alt: "Toko Online product listing",
    title: "Toko Online",
    description: "Native PHP online store for the grade 11 Level Up Exam.",
    category: "School",
  },
  {
    type: "image",
    src: "/gallery/project/mic-2024.png",
    alt: "MIC 2024 Figma prototype",
    title: "MIC 2024",
    description: "UI/UX entry for Moklet Idea Challenge 2024. Reached demo day.",
    category: "Design",
    year: "2024",
  },
  {
    type: "image",
    src: "/gallery/project/mic-2022.png",
    alt: "MIC 2022 Figma prototype",
    title: "MIC 2022",
    description: "UI/UX entry for Moklet Idea Challenge 2022.",
    category: "Design",
    year: "2022",
  },
];
