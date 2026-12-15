import Column from "@/components/core/Column";
import ConstrainedBox from "@/components/core/constrained-box";
import ResponsiveBox from "@/components/core/ResponsiveBox";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEnvelope,
  faGlobe,
  faLocationDot,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import type { ReactNode } from "react";
import Strings from "@/constants/strings";

type Role = {
  title: string;
  org: string;
  period: string;
  meta?: string;
  points: string[];
};

const work: Role[] = [
  {
    title: "Freelance Web Developer",
    org: "CV Gubuk Properti",
    period: "Oct 2026 – Present",
    meta: "Part-time · Remote",
    points: [
      "Design, build and maintain Gubuk Property Dashboard, the internal app the admin team uses daily for house sales, installments, commissions, cancellations, construction orders and the cash book.",
      "Built the full UI in Next.js 14 (App Router), React and TypeScript: sales wizard, booking detail pages, filterable tables and Excel export.",
      "Designed the Supabase (PostgreSQL) layer with ordered migrations, RPC functions, report views and role-based access for four user roles, plus a \"view as\" mode and developer activity log.",
      "Reduced database memory load by splitting heavy queries, paginating fetches and tuning realtime refresh.",
      "Ship through parity tests, Vitest unit tests and build, lint and typecheck gates; manage client changes with sprint plans and staged releases.",
    ],
  },
  {
    title: "Website Developer",
    org: "PT Berlian Muda Sukses",
    period: "Jun 2023 – Present",
    points: [
      "Built the Management System (Dec 2025) and the Marketing Management System (Jan 2026), full-stack internal apps for daily operations and customer visit tracking.",
      "Built and maintain the company profile website.",
    ],
  },
  {
    title: "Frontend Developer Intern",
    org: "Machine Vision Indonesia",
    period: "Jul 2024 – Oct 2024",
    meta: "Remote",
    points: [
      "Turned UI/UX designs into responsive pages for PT Zeus Kimiatama projects and wired them to backend APIs.",
      "Built and documented reusable React components in Storybook.",
    ],
  },
  {
    title: "Web Development Mentor",
    org: "Machine Vision Indonesia",
    period: "Jul 2024 – Dec 2024",
    points: [
      "Taught React, Next.js, Redux, Storybook and TypeScript to vocational students at SMK Telkom Malang and Sidoarjo.",
      "Guided students through their bootcamp web projects.",
    ],
  },
];

const projects = [
  {
    name: "Gubuk Property Dashboard",
    detail: "Sales and finance system for a housing developer",
    stack: "Next.js · Supabase",
    period: "2026",
  },
  {
    name: "Brawijaya Festival Appreciate 2026",
    detail: "Festival site and submission admin, braciate.ub.ac.id",
    stack: "Next.js",
    period: "2026",
  },
  {
    name: "Carevo",
    detail: "AI career platform, BCC FILKOM team project",
    stack: "React",
    period: "2026",
  },
  {
    name: "Marketing Management System",
    detail: "Marketing plans and customer visits, PT Berlian Muda Sukses",
    stack: "React · Node.js",
    period: "2026",
  },
  {
    name: "Management System",
    detail: "Daily operations app, PT Berlian Muda Sukses",
    stack: "React · Express",
    period: "2025",
  },
  {
    name: "Canteen Management System",
    detail: "UKK project, SMK Telkom Malang",
    stack: "TypeScript",
    period: "2025",
  },
];

const skills = [
  "TypeScript",
  "JavaScript",
  "React",
  "Next.js",
  "Node.js",
  "Express",
  "Supabase",
  "PostgreSQL",
  "MongoDB",
  "Laravel",
  "PHP",
  "Tailwind CSS",
  "Vitest",
  "Storybook",
  "Figma",
  "Git",
];

const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="grid gap-4 border-t border-[var(--textColor10)] pt-8 md:grid-cols-[160px_1fr] md:gap-8">
    <h2 className="font-mono-label text-xs text-[var(--primaryColor)]">
      {title}
    </h2>
    <div>{children}</div>
  </section>
);

export default function CVPage() {
  return (
    <ResponsiveBox classNames="bg-[var(--bgColor)] min-h-screen items-center relative overflow-hidden">
      <ConstrainedBox classNames="px-6 py-16 pt-24 z-20">
        <Column classNames="w-full max-w-4xl mx-auto gap-10 text-[var(--textColor)]">
          {/* Header */}
          <header className="flex flex-col gap-6 md:flex-row md:items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/profile.jpeg"
              alt="Rivaldo Rizky Habibie"
              width={112}
              height={112}
              className="h-28 w-28 rounded-2xl border border-[var(--textColor20)] object-cover"
            />

            <div className="flex-1">
              <h1 className="font-display text-4xl font-bold tracking-tight md:text-5xl">
                Rivaldo Rizky Habibie
              </h1>
              <p className="mt-1 text-lg text-[var(--primaryColor)]">
                Web Developer · IT student at Universitas Brawijaya
              </p>

              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[var(--textColorLight)]">
                <li className="inline-flex items-center gap-2">
                  <FontAwesomeIcon icon={faLocationDot} className="w-3.5" />
                  Malang, Indonesia
                </li>
                <li>
                  <a
                    href="tel:+6289639038020"
                    className="inline-flex items-center gap-2 text-[var(--textColorLight)] hover:text-[var(--primaryColor)]"
                  >
                    <FontAwesomeIcon icon={faPhone} className="w-3.5" />
                    +62 8963 9038 020
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:rivaldo0347t@gmail.com"
                    className="inline-flex items-center gap-2 text-[var(--textColorLight)] hover:text-[var(--primaryColor)]"
                  >
                    <FontAwesomeIcon icon={faEnvelope} className="w-3.5" />
                    rivaldo0347t@gmail.com
                  </a>
                </li>
                <li>
                  <a
                    href="https://rvldrh.my.id/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[var(--textColorLight)] hover:text-[var(--primaryColor)]"
                  >
                    <FontAwesomeIcon icon={faGlobe} className="w-3.5" />
                    rvldrh.my.id
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/rvldrh"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[var(--textColorLight)] hover:text-[var(--primaryColor)]"
                  >
                    <FontAwesomeIcon icon={faGithub} className="w-3.5" />
                    rvldrh
                  </a>
                </li>
                <li>
                  <a
                    href={Strings.linkedInLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[var(--textColorLight)] hover:text-[var(--primaryColor)]"
                  >
                    <FontAwesomeIcon icon={faLinkedin} className="w-3.5" />
                    {Strings.linkedInUsername}
                  </a>
                </li>
              </ul>
            </div>
          </header>

          <Section title="Profile">
            <p className="text-base/7 text-[var(--textColor80)]">
              Web developer who builds internal tools businesses run on every
              day. I work across Next.js, React and TypeScript on the front end
              and Supabase, PostgreSQL and Node.js on the back end. Right now I
              build and maintain a sales and finance system for a housing
              developer while studying Information Technology at Universitas
              Brawijaya.
            </p>
          </Section>

          <Section title="Experience">
            <ol className="flex flex-col gap-8">
              {work.map((role) => (
                <li key={`${role.title}-${role.org}`}>
                  <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between">
                    <h3 className="font-display text-lg font-semibold">
                      {role.title}
                      <span className="font-normal text-[var(--textColorLight)]">
                        {" "}
                        · {role.org}
                      </span>
                    </h3>
                    <span className="shrink-0 font-mono-label text-[0.65rem] text-[var(--textColorLight)]">
                      {role.period}
                    </span>
                  </div>
                  {role.meta ? (
                    <p className="mt-1 text-xs text-[var(--textColorLight)]">
                      {role.meta}
                    </p>
                  ) : null}
                  <ul className="mt-3 flex list-disc flex-col gap-1.5 pl-5 text-sm/6 text-[var(--textColor80)] marker:text-[var(--primaryColor)]">
                    {role.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </Section>

          <Section title="Projects">
            <ul className="divide-y divide-[var(--textColor10)]">
              {projects.map((p) => (
                <li
                  key={p.name}
                  className="flex flex-col gap-1 py-3 first:pt-0 md:flex-row md:items-baseline md:justify-between md:gap-6"
                >
                  <div>
                    <p className="font-semibold">{p.name}</p>
                    <p className="text-sm text-[var(--textColorLight)]">
                      {p.detail}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono-label text-[0.65rem] text-[var(--textColorLight)]">
                    {p.stack} · {p.period}
                  </span>
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Education">
            <ul className="flex flex-col gap-4 text-sm/6">
              <li className="flex flex-col md:flex-row md:justify-between">
                <span>
                  <span className="font-semibold">Universitas Brawijaya</span>
                  <span className="text-[var(--textColorLight)]">
                    {" "}
                    · Bachelor of Information Technology, FILKOM
                  </span>
                </span>
                <span className="font-mono-label text-[0.65rem] text-[var(--textColorLight)]">
                  2025 – Present
                </span>
              </li>
              <li className="flex flex-col md:flex-row md:justify-between">
                <span>
                  <span className="font-semibold">SMK Telkom Malang</span>
                  <span className="text-[var(--textColorLight)]">
                    {" "}
                    · Software Engineering
                  </span>
                </span>
                <span className="font-mono-label text-[0.65rem] text-[var(--textColorLight)]">
                  2022 – 2025
                </span>
              </li>
            </ul>
          </Section>

          <Section title="Skills">
            <ul className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-md border border-[var(--textColor20)] px-2.5 py-1 text-sm text-[var(--textColor80)]"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </Section>
        </Column>
      </ConstrainedBox>
    </ResponsiveBox>
  );
}
