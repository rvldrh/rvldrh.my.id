import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faGlobe, faLocationDot, faPhone } from "@fortawesome/free-solid-svg-icons";
import Reveal from "@/components/ui/Reveal";
import PrintButton from "@/features/cv/PrintButton";
import { profile, socials } from "@/content/profile";
import { experiences } from "@/content/experiences";
import { projects } from "@/content/projects";
import { certificates } from "@/content/certificates";
import { skills, stack } from "@/content/skills";

export const metadata: Metadata = {
  title: "CV",
  description: `Curriculum vitae of ${profile.name}: experience, projects, education, skills and certificates.`,
  alternates: { canonical: "/cv" },
};

const CV_PROJECTS = [
  "gubuk-property-dashboard",
  "braciate-2026",
  "carevo",
  "bms-marketing-system",
  "bms-management-system",
  "canteen-management-system",
  "react-storybook",
  "mic-2024",
];

function Section({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <Reveal as="section" className="grid gap-4 border-t border-line pt-8 md:grid-cols-[170px_1fr] md:gap-10 print:break-inside-avoid-page">
      <h2 id={id} className="label pt-1">
        {title}
      </h2>
      <div>{children}</div>
    </Reveal>
  );
}

const period = (start: string, end: string | undefined, current: boolean) =>
  `${start} – ${current ? "Present" : end ?? start}`;

export default function CVPage() {
  const cvProjects = CV_PROJECTS.map((s) => projects.find((p) => p.slug === s)).filter(
    (p): p is NonNullable<typeof p> => !!p
  );
  const linkedIn = socials.find((s) => s.name === "LinkedIn");
  const github = socials.find((s) => s.name === "GitHub");

  return (
    <div className="mx-auto max-w-4xl px-5 pb-24 pt-28 sm:px-6 md:pt-36 print:max-w-none print:p-0">
      <header className="flex flex-col gap-6 md:flex-row md:items-center">
        <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl border border-line-strong">
          <Image src={profile.photo} alt={profile.name} fill sizes="112px" priority className="object-cover object-top" />
        </div>
        <div className="flex-1">
          <h1 className="text-4xl font-semibold tracking-[-0.03em] md:text-5xl">{profile.name}</h1>
          <p className="mt-1 text-lg text-accent-text">Web Developer · {profile.title}</p>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
            <li className="inline-flex items-center gap-2">
              <FontAwesomeIcon icon={faLocationDot} className="h-3.5 w-3.5" /> {profile.location}
            </li>
            <li>
              <a href={profile.phoneHref} className="inline-flex items-center gap-2 hover:text-fg">
                <FontAwesomeIcon icon={faPhone} className="h-3.5 w-3.5" /> {profile.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 hover:text-fg">
                <FontAwesomeIcon icon={faEnvelope} className="h-3.5 w-3.5" /> {profile.email}
              </a>
            </li>
            <li>
              <a href={profile.website} className="inline-flex items-center gap-2 hover:text-fg">
                <FontAwesomeIcon icon={faGlobe} className="h-3.5 w-3.5" /> rvldrh.my.id
              </a>
            </li>
            {github ? (
              <li>
                <a href={github.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-fg">
                  <FontAwesomeIcon icon={github.icon} className="h-3.5 w-3.5" /> {github.handle}
                </a>
              </li>
            ) : null}
            {linkedIn ? (
              <li>
                <a href={linkedIn.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-fg">
                  <FontAwesomeIcon icon={linkedIn.icon} className="h-3.5 w-3.5" /> {linkedIn.handle}
                </a>
              </li>
            ) : null}
          </ul>
        </div>
        <PrintButton />
      </header>

      <div className="mt-12 flex flex-col gap-10">
        <Section title="Profile">
          <p className="text-[15px] leading-relaxed text-fg/90">{profile.summary}</p>
        </Section>

        <Section id="experience" title={`Experience · ${experiences.length}`}>
          <ol className="flex flex-col gap-8">
            {experiences.map((e) => (
              <li key={`${e.designation}-${e.company}-${e.startDate}`} className="print:break-inside-avoid">
                <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between md:gap-6">
                  <h3 className="text-lg font-semibold">
                    {e.designation}
                    <span className="font-normal text-muted"> · {e.company}</span>
                  </h3>
                  <span className="shrink-0 font-mono text-xs text-subtle">
                    {period(e.startDate, e.endDate, e.isCurrentJob)}
                  </span>
                </div>
                <p className="mt-1 text-xs text-subtle">{[e.employmentType, e.location].filter(Boolean).join(" · ")}</p>
                {e.shortDescription ? <p className="mt-2 text-sm leading-relaxed text-muted">{e.shortDescription}</p> : null}
                <ul className="mt-2 flex list-disc flex-col gap-1.5 pl-5 text-sm leading-relaxed text-muted marker:text-accent-text">
                  {e.description.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </Section>

        <Section title="Projects">
          <ul className="divide-y divide-line">
            {cvProjects.map((p) => (
              <li key={p.slug} className="flex flex-col gap-1 py-3 first:pt-0 md:flex-row md:items-baseline md:justify-between md:gap-6">
                <div>
                  <p className="font-semibold">{p.title}</p>
                  <p className="text-sm text-muted">
                    {[p.organization, p.category].filter(Boolean).join(" · ")}
                  </p>
                </div>
                <span className="shrink-0 font-mono text-xs text-subtle">
                  {p.stack.slice(0, 3).join(" · ")} · {p.year}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-subtle">
            {projects.length} projects in total at rvldrh.my.id/projects
          </p>
        </Section>

        <Section title="Education">
          <ul className="flex flex-col gap-4 text-sm">
            <li className="flex flex-col md:flex-row md:justify-between">
              <span>
                <span className="font-semibold">Universitas Brawijaya</span>
                <span className="text-muted"> · Bachelor of Information Technology, FILKOM</span>
              </span>
              <span className="font-mono text-xs text-subtle">2025 – Present</span>
            </li>
            <li className="flex flex-col md:flex-row md:justify-between">
              <span>
                <span className="font-semibold">SMK Telkom Malang</span>
                <span className="text-muted"> · Software Engineering</span>
              </span>
              <span className="font-mono text-xs text-subtle">2022 – 2025</span>
            </li>
          </ul>
        </Section>

        <Section title="Skills">
          <div className="grid gap-4 sm:grid-cols-2">
            {skills.map((g) => (
              <div key={g.title}>
                <p className="text-sm font-medium">{g.title}</p>
                <p className="mt-1 text-sm text-muted">
                  {g.items.map((s) => `${s.title} (${s.level.toLowerCase()})`).join(", ")}
                </p>
              </div>
            ))}
          </div>
          <ul className="mt-5 flex flex-wrap gap-1.5">
            {stack.map((s) => (
              <li key={s} className="chip">
                {s}
              </li>
            ))}
          </ul>
        </Section>

        <Section title={`Certificates · ${certificates.length}`}>
          <ul className="grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2">
            {certificates.map((c) => (
              <li key={c.id} className="flex items-baseline justify-between gap-3 border-b border-line pb-2">
                <span>
                  {c.title}
                  <span className="text-subtle"> · {c.issuer}</span>
                </span>
                {c.year ? <span className="shrink-0 font-mono text-xs text-subtle">{c.year}</span> : null}
              </li>
            ))}
          </ul>
        </Section>
      </div>
    </div>
  );
}
