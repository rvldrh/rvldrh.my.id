import {
  faGithub,
  faInstagram,
  faLinkedin,
  faWhatsapp,
} from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";

export const profile = {
  name: "Rivaldo Rizky Habibie",
  shortName: "Rivaldo",
  handle: "rvldrh",
  title: "Frontend & full-stack developer",
  headline: "I build the web apps teams run on every day.",
  /** Carried over from the old hero. */
  roles: ["Web Developer", "Frontend Developer", "System Analyst"],
  tagline: "turning ideas into clean, fast and thoughtful interfaces.",
  intro:
    "Client dashboards, campus platforms and company sites, from the first screen down to the database. IT student at Universitas Brawijaya, based in Malang.",
  summary:
    "Web developer with hands-on experience building responsive websites and web applications with JavaScript, TypeScript, React, Next.js and Node.js. Skilled on both the front end and the back end, with internship and mentoring experience, and growing as a full-stack developer.",
  location: "Malang, Indonesia",
  timezone: "Asia/Jakarta",
  email: "rivaldo0347t@gmail.com",
  phone: "+62 8963 9038 020",
  phoneHref: "tel:+6289639038020",
  whatsapp:
    "https://api.whatsapp.com/send?phone=6289639038020&text=Haiii%20Rivaldoooo",
  website: "https://rvldrh.my.id",
  photo: "/profile.jpeg",
  resumeUrl: process.env.NEXT_PUBLIC_RESUME_LINK || "/cv",
  now: "Freelancing at CV Gubuk Properti while studying IT at Universitas Brawijaya.",
  available: "Open for freelance & collaboration",
} as const;

export interface SocialLink {
  name: string;
  handle: string;
  url: string;
  icon: IconDefinition;
}

export const socials: SocialLink[] = [
  {
    name: "GitHub",
    handle: "rvldrh",
    url: "https://github.com/rvldrh",
    icon: faGithub,
  },
  {
    name: "LinkedIn",
    handle: "rivaldo rizky",
    url: "https://www.linkedin.com/in/rivaldo-rizky-09982024a/",
    icon: faLinkedin,
  },
  {
    name: "Instagram",
    handle: "rvldrh",
    url: "https://www.instagram.com/rvldrh/",
    icon: faInstagram,
  },
  {
    name: "WhatsApp",
    handle: "+62 8963 9038 020",
    url: profile.whatsapp,
    icon: faWhatsapp,
  },
  {
    name: "Email",
    handle: profile.email,
    url: `mailto:${profile.email}`,
    icon: faEnvelope,
  },
];

export const navItems = [
  { label: "Work", href: "/projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Certificates", href: "/certificates" },
  { label: "Gallery", href: "/gallery" },
  { label: "CV", href: "/cv" },
] as const;
