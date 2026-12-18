import { profile, socials } from "@/content/profile";
import { experiences } from "@/content/experiences";
import { projects } from "@/content/projects";
import { certificates } from "@/content/certificates";
import { skills } from "@/content/skills";

/**
 * Print-only, ATS-friendly resume: one column, plain text, standard headings,
 * no icons, photos or tables. Hidden on screen; shown by window.print().
 */
const PRINT_PROJECTS = [
  "gubuk-property-dashboard",
  "braciate-2026",
  "carevo",
  "bms-marketing-system",
  "canteen-management-system",
];

const MAX_BULLETS = 3;

const host = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

export default function PrintResume() {
  const linkedIn = socials.find((s) => s.name === "LinkedIn");
  const github = socials.find((s) => s.name === "GitHub");
  const picked = PRINT_PROJECTS.map((s) => projects.find((p) => p.slug === s)).filter(
    (p): p is NonNullable<typeof p> => !!p
  );
  const keyCerts = certificates.filter((c) => c.category === "Competency" || c.category === "Training").slice(0, 10);

  return (
    <article className="resume hidden print:block">
      <header>
        <h1>{profile.name}</h1>
        <p className="resume-title">Web Developer | Frontend and Full-Stack</p>
        <p className="resume-contact">
          {[profile.location, host(profile.website), linkedIn ? host(linkedIn.url) : null, github ? host(github.url) : null]
            .filter(Boolean)
            .join(" | ")}
        </p>
      </header>

      <section>
        <h2>Summary</h2>
        <p>{profile.summary}</p>
      </section>

      <section>
        <h2>Experience</h2>
        {experiences.map((e) => (
          <div key={`${e.designation}-${e.company}-${e.startDate}`} className="resume-item">
            <p className="resume-row">
              <strong>
                {e.designation}, {e.company}
              </strong>
              <span>
                {e.startDate} – {e.isCurrentJob ? "Present" : e.endDate ?? e.startDate}
              </span>
            </p>
            <ul>
              {e.description.slice(0, MAX_BULLETS).map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section>
        <h2>Projects</h2>
        {picked.map((p) => (
          <div key={p.slug} className="resume-item">
            <p className="resume-row">
              <strong>
                {p.title}
                {p.organization ? `, ${p.organization}` : ""}
              </strong>
              <span>{p.year}</span>
            </p>
            <p>
              {p.summary} Stack: {p.stack.join(", ")}.
            </p>
          </div>
        ))}
      </section>

      <section>
        <h2>Education</h2>
        <p className="resume-row">
          <strong>Universitas Brawijaya, Bachelor of Information Technology (FILKOM)</strong>
          <span>2025 – Present</span>
        </p>
        <p className="resume-row">
          <strong>SMK Telkom Malang, Software Engineering</strong>
          <span>2022 – 2025</span>
        </p>
      </section>

      <section>
        <h2>Skills</h2>
        {skills.map((g) => (
          <p key={g.title}>
            <strong>{g.title}:</strong> {g.items.map((s) => s.title).join(", ")}
          </p>
        ))}
      </section>

      <section>
        <h2>Certifications</h2>
        <ul>
          {keyCerts.map((c) => (
            <li key={c.id}>
              {c.title}, {c.issuer}
              {c.year ? ` (${c.year})` : ""}
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
