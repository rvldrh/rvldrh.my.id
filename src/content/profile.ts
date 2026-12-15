import {
  faGithub,
  faInstagram,
  faLinkedin,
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
  /** "Let's talk" opens an email draft; the address itself is never printed on the page. */
  contactHref: "mailto:rivaldo0347t@gmail.com?subject=Hi%20Rivaldo",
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
    name: "Email",
    handle: "Send me an email",
    url: profile.contactHref,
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
