import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Tile from "@/components/ui/Tile";
import Counter from "@/components/ui/Counter";
import ButtonLink from "@/components/ui/ButtonLink";
import { ArrowRight, ArrowUpRight } from "@/components/ui/Icons";
import FlipWords from "@/features/home/FlipWords";
import LiveClock from "@/features/home/LiveClock";
import SelectedWork, { type WorkShot } from "@/features/home/SelectedWork";
import StackFlow from "@/features/home/StackFlow";
import ProjectTable from "@/features/home/ProjectTable";
import ExperienceList from "@/features/home/ExperienceList";
import { profile, socials } from "@/content/profile";
import { services } from "@/content/services";
import { skills, stack } from "@/content/skills";
import { experiences } from "@/content/experiences";
import { getCertificates, getGallery, getProjects, getStats } from "@/lib/site-data";

/** Projects that headline the "Selected work" picker, in order, when they have media. */
const FEATURED = [
  "gubuk-property-dashboard",
  "braciate-2026",
  "carevo",
  "canteen-management-system",
  "pt-bms-company-profile",
  "react-storybook",
  "mic-2024",
  "sportline",
];

const levelDots = { Expert: 3, Intermediate: 2, Beginner: 1 } as const;

export default function HomePage() {
  const projects = getProjects();
  const certificates = getCertificates();
  const gallery = getGallery();
  const stats = getStats();

  const shots: WorkShot[] = FEATURED.map((slug) => projects.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => !!p && p.media.length > 0)
    .slice(0, 6)
    .map((p) => ({
      slug: p.slug,
      title: p.title,
      meta: [p.category, p.organization, p.year].filter(Boolean).join(" · "),
      cover: p.media[0],
    }));

  const rows = projects.map((p) => ({ slug: p.slug, title: p.title, category: p.category, year: p.year }));
  const certPreview = certificates.slice(0, 8);
  const galleryPreview = gallery.filter((g) => g.type === "image").slice(0, 6);
  const findMe = socials.filter((s) => ["GitHub", "LinkedIn", "Instagram"].includes(s.name));

  return (
    <div className="mx-auto max-w-site px-4 pb-20 pt-24 sm:px-6 md:pt-28">
      {/* Old anchor targets keep working: /#hero, /#about */}
      <span id="hero" />
      <div id="about" className="grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-4">
        {/* Intro */}
        <Tile className="flex flex-col justify-between gap-8 p-7 md:col-span-2 lg:row-span-2 lg:p-8" interactive={false}>
          <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="relative h-14 w-14 overflow-hidden rounded-2xl border border-line-strong">
              <Image src={profile.photo} alt={profile.name} fill sizes="56px" priority className="object-cover object-top" />
            </div>
            <div>
              <p className="text-[15px] font-semibold">{profile.name}</p>
              <p className="label mt-0.5">{profile.title}</p>
            </div>
          </div>
            <span className="inline-flex items-center gap-2 rounded-full border border-line-strong px-3 py-1.5 text-xs text-muted">
              <span className="h-[7px] w-[7px] animate-pulse-dot rounded-full bg-live" />
              {profile.available}
            </span>
          </div>
          <div className="flex flex-col gap-4">
            <h1 className="text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-5xl lg:text-[3.35rem]">
              I build the web apps teams <span className="text-accent-text">run on every day.</span>
            </h1>
            <p className="max-w-md text-base leading-relaxed text-muted">
              I work as a <FlipWords words={profile.roles} />, {profile.tagline}
            </p>
            <p className="max-w-md text-sm leading-relaxed text-subtle">{profile.intro}</p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <ButtonLink href="/projects">
              See my work <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
            </ButtonLink>
            <ButtonLink href="/cv" variant="secondary">
              View CV
            </ButtonLink>
          </div>
        </Tile>

        {/* Stats */}
        <Tile delay={0.05} className="flex flex-col justify-between gap-6 p-6 md:col-span-2">
          <div className="flex items-center justify-between gap-3">
            <p className="label">At a glance</p>
            <p className="text-xs text-subtle">Since 2022</p>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { n: stats.projects, label: "projects", href: "/projects", accent: true },
            { n: stats.roles, label: "roles", href: "/#experience" },
            { n: stats.certificates, label: "certificates", href: "/certificates" },
            { n: stats.galleryImages + stats.galleryVideos, label: "screens and demos", href: "/gallery" },
          ].map((s) => (
            <Link key={s.label} href={s.href} className="group flex flex-col gap-1">
              <span
                className={`font-display text-[2.6rem] font-semibold leading-none tracking-[-0.03em] ${s.accent ? "text-accent-text" : ""}`}
              >
                <Counter value={s.n} />
              </span>
              <span className="text-[13px] text-muted transition-colors group-hover:text-fg">{s.label}</span>
            </Link>
          ))}
          </div>
        </Tile>

        {/* Now */}
        <Tile delay={0.1} className="flex flex-col justify-between gap-4 p-6">
          <p className="label flex items-center gap-2">
            <span className="h-[7px] w-[7px] animate-pulse-dot rounded-full bg-live" />
            Now · <LiveClock timeZone={profile.timezone} /> WIB
          </p>
          <p className="font-display text-lg font-semibold leading-snug">{profile.now}</p>
        </Tile>

        {/* Find me */}
        <Tile delay={0.15} className="flex flex-col justify-between gap-4 p-6">
          <p className="label">Find me</p>
          <ul className="flex flex-col gap-1.5">
            {findMe.map((s) => (
              <li key={s.name}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[42px] items-center justify-between gap-3 rounded-xl border border-line-strong px-3 text-sm transition-colors hover:border-fg/30 hover:bg-inner"
                >
                  <span className="flex items-center gap-2.5">
                    <FontAwesomeIcon icon={s.icon} className="h-3.5 w-3.5 text-muted" />
                    {s.name}
                  </span>
                  <span className="truncate font-mono text-xs text-subtle">{s.handle}</span>
                </a>
              </li>
            ))}
          </ul>
        </Tile>

        {/* Selected work */}
        <Tile id="projects" delay={0.05} className="p-3.5 md:col-span-2 lg:row-span-2">
          <SelectedWork shots={shots} />
        </Tile>

        {/* Full-stack flow */}
        <Tile delay={0.1} className="p-6 md:col-span-2">
          <StackFlow />
        </Tile>

        {/* Project table */}
        <Tile delay={0.15} className="p-6 md:col-span-2">
          <ProjectTable rows={rows} />
        </Tile>

        {/* Services (old "What I do") */}
        <Tile id="services" className="p-6 md:col-span-2 lg:col-span-4 lg:p-7" interactive={false}>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <p className="label">What I do</p>
            <p className="text-xs text-subtle">Areas where I can help you ship something solid.</p>
          </div>
          <ul className="mt-5 grid gap-3 md:grid-cols-3">
            {services.map((s) => (
              <li
                key={s.id}
                className="group flex flex-col gap-4 rounded-2xl border border-line bg-inner/60 p-5 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-line-strong"
              >
                <div className="flex -space-x-1.5">
                  {s.icons.map((icon) => (
                    <span
                      key={icon}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface p-1.5 transition-transform duration-300 group-hover:translate-x-0.5"
                    >
                      <Image src={icon} alt="" width={24} height={24} className="h-5 w-5 object-contain" />
                    </span>
                  ))}
                </div>
                <div>
                  <h2 className="text-xl font-semibold">{s.title}</h2>
                  <p className="mt-1 text-sm text-fg/90">{s.shortDescription}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{s.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </Tile>

        {/* Certificates */}
        <Tile id="certificates" className="flex flex-col gap-4 p-6 md:col-span-2">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="label">Certificates</p>
              <h2 className="mt-1.5 text-[22px] font-semibold">
                {stats.certificates} certificates, from BNSP to Google
              </h2>
            </div>
            <Link href="/certificates" className="link-accent">
              View all {stats.certificates} <ArrowUpRight />
            </Link>
          </div>
          <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {certPreview.map((c) => (
              <li key={c.id}>
                <Link href={`/certificates?open=${c.id}`} className="group flex flex-col gap-1.5">
                  <span className="relative block aspect-[4/3] overflow-hidden rounded-lg bg-white">
                    <Image
                      src={c.image}
                      alt={`${c.title} certificate`}
                      fill
                      sizes="(min-width:1024px) 130px, 45vw"
                      className="object-cover object-top saturate-[.85] transition-[transform,filter] duration-500 group-hover:-rotate-1 group-hover:scale-[1.04] group-hover:saturate-100"
                    />
                  </span>
                  <span className="text-[11px] leading-snug text-muted">{c.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Tile>

        {/* Gallery */}
        <Tile id="gallery" delay={0.05} className="flex flex-col gap-4 p-6 md:col-span-2">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="label">Gallery</p>
              <h2 className="mt-1.5 text-[22px] font-semibold">
                {stats.galleryImages} screens and {stats.galleryVideos} demo videos
              </h2>
            </div>
            <Link href="/gallery" className="link-accent">
              Open gallery <ArrowUpRight />
            </Link>
          </div>
          <ul className="grid auto-rows-[92px] grid-cols-3 gap-2.5">
            {galleryPreview.map((g) => (
              <li key={g.src} className="relative overflow-hidden rounded-lg bg-inner">
                <Link href="/gallery" aria-label={g.title} className="group block h-full">
                  <Image
                    src={g.src}
                    alt={g.alt}
                    fill
                    sizes="(min-width:1024px) 180px, 30vw"
                    className="object-cover object-top saturate-[.85] transition-[transform,filter] duration-500 group-hover:scale-[1.05] group-hover:saturate-100"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </Tile>

        {/* Experience */}
        <Tile id="experience" className="flex flex-col gap-3 p-6 md:col-span-2" interactive={false}>
          <span id="experiences" className="sr-only" />
          <div className="flex items-center justify-between gap-3">
            <p className="label">Experience · {experiences.length} roles</p>
            <Link href="/cv#experience" className="link-accent">
              Full CV <ArrowUpRight />
            </Link>
          </div>
          <ExperienceList items={experiences} />
        </Tile>

        {/* Skills (old Toolbox section) */}
        <Tile id="skills" delay={0.05} className="flex flex-col gap-4 p-6 md:col-span-2" interactive={false}>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <p className="label">Toolbox</p>
            <p className="flex items-center gap-3 text-[11px] text-subtle">
              {Object.entries(levelDots).map(([k, n]) => (
                <span key={k} className="flex items-center gap-1">
                  <span className="flex gap-0.5">
                    {[1, 2, 3].map((d) => (
                      <span key={d} className={`h-1.5 w-1.5 rounded-full ${d <= n ? "bg-accent-text" : "bg-line-strong"}`} />
                    ))}
                  </span>
                  {k}
                </span>
              ))}
            </p>
          </div>
          <div className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
            {skills.map((g) => (
              <div key={g.title}>
                <p className="mb-2 text-sm font-medium text-fg">{g.title}</p>
                <ul className="flex flex-col gap-1.5">
                  {g.items.map((s) => (
                    <li key={s.title} className="flex items-center justify-between gap-3 text-sm text-muted">
                      <span className="flex items-center gap-2">
                        <Image src={s.icon} alt="" width={20} height={20} className="h-4 w-4 object-contain" />
                        {s.title}
                      </span>
                      <span className="flex gap-0.5" aria-label={s.level}>
                        {[1, 2, 3].map((d) => (
                          <span
                            key={d}
                            className={`h-1.5 w-1.5 rounded-full ${d <= levelDots[s.level] ? "bg-accent-text" : "bg-line-strong"}`}
                          />
                        ))}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Tile>

        {/* Education */}
        <Tile delay={0.1} className="flex flex-col gap-4 p-6 md:col-span-1 lg:col-span-2">
          <p className="label">Education</p>
          <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <p className="font-display text-[17px] font-semibold">Universitas Brawijaya</p>
            <p className="mt-0.5 text-[13px] text-muted">Information Technology, FILKOM · 2025–now</p>
          </div>
          <div>
            <p className="font-display text-[17px] font-semibold">SMK Telkom Malang</p>
            <p className="mt-0.5 text-[13px] text-muted">Software Engineering · 2022–2025</p>
          </div>
          </div>
        </Tile>

        {/* Stack */}
        <Tile delay={0.15} className="flex flex-col gap-4 p-6 md:col-span-1 lg:col-span-2">
          <p className="label">Daily stack</p>
          <ul className="flex flex-wrap gap-1.5">
            {stack.map((s) => (
              <li key={s} className="chip transition-colors hover:border-fg/30 hover:text-fg">
                {s}
              </li>
            ))}
          </ul>
        </Tile>

        {/* Contact (old "Get in touch") */}
        <Tile id="contact" className="p-7 md:col-span-2 lg:col-span-4 lg:p-10" interactive={false}>
          <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <div className="flex flex-col gap-6">
              <p className="label">Get in touch</p>
              <h2 className="max-w-2xl text-4xl font-semibold leading-[1.05] tracking-[-0.03em] md:text-6xl">
                Have a project in mind? Let&apos;s make it <span className="text-accent-text">happen</span>.
              </h2>
              <div className="flex flex-wrap gap-2.5">
                <ButtonLink href={profile.whatsapp} external>
                  Let&apos;s talk <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
                </ButtonLink>
                <ButtonLink href={profile.resumeUrl} variant="secondary" external={profile.resumeUrl.startsWith("http")}>
                  Download CV
                </ButtonLink>
              </div>
            </div>
            <ul className="flex flex-col">
              {socials.map((s) => (
                <li key={s.name} className="border-t border-line last:border-b">
                  <a
                    href={s.url}
                    target={s.url.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="group flex min-h-[52px] items-center justify-between gap-4 py-2"
                  >
                    <span className="flex items-center gap-3 text-sm">
                      <FontAwesomeIcon icon={s.icon} className="h-4 w-4 text-muted transition-colors group-hover:text-accent-text" />
                      {s.name}
                    </span>
                    <span className="flex items-center gap-2 truncate font-mono text-xs text-subtle transition-colors group-hover:text-fg">
                      {s.handle}
                      <ArrowUpRight className="shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Tile>
      </div>
    </div>
  );
}
