export type ProjectCategory = "Work" | "Campus" | "School" | "Design";

export interface Media {
  type: "image" | "video";
  src: string;
  alt: string;
}

export interface Project {
  slug: string;
  title: string;
  /** One or two sentences for cards. */
  summary: string;
  category: ProjectCategory;
  organization?: string;
  period?: string;
  year: string;
  role?: string;
  stack: string[];
  highlights?: string[];
  /** First item is the cover. Missing files are dropped at build time. */
  media: Media[];
  repoUrl?: string;
  liveUrl?: string;
  isPrivate?: boolean;
  icon: string;
}

export type CertificateCategory = "Competency" | "Training" | "Event" | "Other";

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  year?: string;
  category: CertificateCategory;
  description: string;
  image: string;
  /** Back side, for certificates printed on both sides. */
  back?: string;
}

export type GalleryCategory = "Client work" | "Campus" | "School" | "Design";

export interface GalleryItem {
  type: "image" | "video";
  src: string;
  alt: string;
  title: string;
  description: string;
  category: GalleryCategory;
  year?: string;
  project?: string;
}

export interface Experience {
  designation: string;
  company: string;
  startDate: string;
  endDate?: string;
  isCurrentJob: boolean;
  location: string;
  employmentType?: string;
  shortDescription?: string;
  description: string[];
  skills?: string[];
}

export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  icons: string[];
}

export type SkillLevel = "Expert" | "Intermediate" | "Beginner";

export interface SkillGroup {
  title: string;
  items: { title: string; level: SkillLevel; icon: string }[];
}
