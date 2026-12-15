import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { navItems, profile, socials } from "@/content/profile";

export default function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="no-print border-t border-line">
      <div className="mx-auto flex max-w-site flex-col gap-8 px-6 py-10 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-2">
          <p className="font-display text-lg font-semibold">{profile.name}</p>
          <p className="text-sm text-subtle">
            © {year} · {profile.location}
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-fg">
              {item.label}
            </Link>
          ))}
        </nav>
        <ul className="flex gap-2">
          {socials.map((s) => (
            <li key={s.name}>
              <a
                href={s.url}
                target={s.url.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                aria-label={s.name}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-line text-muted transition-colors hover:border-line-strong hover:text-fg"
              >
                <FontAwesomeIcon icon={s.icon} className="h-4 w-4" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
