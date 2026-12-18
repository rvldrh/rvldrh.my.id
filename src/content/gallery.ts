import type { GalleryItem } from "./types";

const P = "/gallery/project";

/** Every item from the old gallery. Items whose file isn't in /public yet are hidden at build time. */
export const gallery: GalleryItem[] = [
  { type: "image", src: `${P}/gubuk-dashboard.png`, alt: "Gubuk Property Dashboard sales overview", title: "Gubuk Property Dashboard", description: "Sales and finance dashboard for CV Gubuk Properti. Admins track unit sales, installments, commissions and the cash book in one place.", category: "Client work", year: "2026", project: "gubuk-property-dashboard" },
  { type: "image", src: `${P}/gubuk-sales-wizard.png`, alt: "Gubuk Property Dashboard sales wizard", title: "Gubuk Property: Sales Wizard", description: "Step-by-step flow for recording a house sale, from buyer data to the payment schedule.", category: "Client work", year: "2026", project: "gubuk-property-dashboard" },
  { type: "image", src: `${P}/gubuk-booking-detail.png`, alt: "Gubuk Property Dashboard booking detail page", title: "Gubuk Property: Booking Detail", description: "Detail page for one booking with installment status, commissions and the activity history.", category: "Client work", year: "2026", project: "gubuk-property-dashboard" },
  { type: "image", src: `${P}/bms-marketing.png`, alt: "Marketing Management System visit table", title: "Marketing Management System", description: "Daily marketing plans and customer visit tracking for PT Berlian Muda Sukses.", category: "Client work", year: "2026", project: "bms-marketing-system" },
  { type: "image", src: `${P}/bms-management.png`, alt: "Management System daily task table", title: "Management System", description: "Internal app for daily admin and operational work at PT Berlian Muda Sukses.", category: "Client work", year: "2025", project: "bms-management-system" },
  { type: "video", src: `${P}/braciate-landing.mp4`, alt: "Braciate 2026 landing page walkthrough", title: "Braciate 2026: Landing Page", description: "Landing page for Brawijaya Festival Appreciate 2026 at Universitas Brawijaya.", category: "Campus", year: "2026", project: "braciate-2026" },
  { type: "video", src: `${P}/braciate-coming-soon.mp4`, alt: "Braciate 2026 coming soon page", title: "Braciate 2026: Coming Soon", description: "Countdown page that ran before the festival site launched.", category: "Campus", year: "2026", project: "braciate-2026" },
  { type: "video", src: `${P}/bcc-2025.mp4`, alt: "Carevo career planning platform demo", title: "Carevo", description: "Frontend selection project for BCC FILKOM. Users explore career tracks, generate an ATS-friendly CV with AI and get bootcamp and certification picks.", category: "Campus", year: "2026", project: "carevo" },
  { type: "video", src: `${P}/final-ddap.mp4`, alt: "UniFind lost and found prototype demo", title: "UniFind", description: "Lost-and-found concept app, the final project for the Fundamentals of User Interface Design course. A prototype for exploring flows, not a production build.", category: "Design", year: "2025", project: "unifind" },
  { type: "video", src: `${P}/myd-2024.mp4`, alt: "Up-Chise app demo", title: "Up-Chise", description: "Demo video of the Up-Chise app prototype.", category: "Design", year: "2024" },
  { type: "image", src: `${P}/pt_bms.png`, alt: "PT Berlian Muda Sukses homepage", title: "PT Berlian Muda Sukses", description: "Company profile website for PT Berlian Muda Sukses.", category: "Client work", year: "2023", project: "pt-bms-company-profile" },
  { type: "image", src: `${P}/kantin-admin.png`, alt: "Canteen admin dashboard", title: "Canteen: Admin Dashboard", description: "Grade 12 Competency Assessment Exam (UKK) project.", category: "School", year: "2025", project: "canteen-management-system" },
  { type: "image", src: `${P}/kantin-history.png`, alt: "Canteen order history page", title: "Canteen: Order History", description: "Grade 12 Competency Assessment Exam (UKK) project.", category: "School", year: "2025", project: "canteen-management-system" },
  { type: "image", src: `${P}/kantin-user.png`, alt: "Canteen customer dashboard", title: "Canteen: Customer View", description: "Grade 12 Competency Assessment Exam (UKK) project.", category: "School", year: "2025", project: "canteen-management-system" },
  { type: "image", src: `${P}/react-storybook.png`, alt: "React Storybook component preview", title: "React Storybook", description: "Component library documented in Storybook during the industry class with Machine Vision Indonesia.", category: "Client work", year: "2024", project: "react-storybook" },
  { type: "image", src: `${P}/sportline.png`, alt: "Sportline homepage", title: "Sportline", description: "Grade 11 final project, a sports e-commerce site.", category: "School", year: "2024", project: "sportline" },
  { type: "image", src: `${P}/toko-online.png`, alt: "Toko Online product listing", title: "Toko Online", description: "Native PHP online store for the grade 11 Level Up Exam.", category: "School", year: "2024", project: "toko-online" },
  { type: "image", src: `${P}/mic-2024.png`, alt: "MIC 2024 Figma prototype", title: "MIC 2024", description: "UI/UX entry for Moklet Idea Challenge 2024. Reached demo day.", category: "Design", year: "2024", project: "mic-2024" },
  { type: "image", src: `${P}/mic-2022.png`, alt: "MIC 2022 Figma prototype", title: "MIC 2022", description: "UI/UX entry for Moklet Idea Challenge 2022.", category: "Design", year: "2022", project: "mic-2022" },
];

export const galleryCategories = ["Client work", "Campus", "School", "Design"] as const;
