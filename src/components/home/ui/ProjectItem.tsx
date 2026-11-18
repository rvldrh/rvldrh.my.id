import { RepoType, type IProjectItem } from "@/types";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import Image from "next/image";
import Link from "next/link";

const ProjectItem = ({
  project,
  index,
}: {
  project: IProjectItem;
  index: number;
}) => {
  const isPrivate = project.repoType === RepoType.Private;

  return (
    <article className="group relative flex h-full flex-col justify-between gap-8 overflow-hidden rounded-[var(--borderRadius)] border border-[var(--textColor10)] bg-[var(--dialogColor)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--primaryColor50)]">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[var(--primaryColor20)] opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
      />

      <div className="relative flex flex-col gap-5">
        <div className="flex items-start justify-between">
          <span className="font-mono-label text-xs text-[var(--textColorLight)]">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span
            className={`rounded-full border px-2.5 py-0.5 font-mono-label text-[0.6rem] ${
              isPrivate
                ? "border-[var(--textColor30)] text-[var(--textColorLight)]"
                : "border-[var(--primaryColor50)] text-[var(--primaryColor)]"
            }`}
          >
            {isPrivate ? "Private" : "Open source"}
          </span>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[var(--textColor10)] p-2">
            <Image
              src={project.icon}
              alt={`project-${project.title}`}
              width={100}
              height={100}
              sizes="48px"
              loading="lazy"
              className="h-full w-full object-contain"
            />
          </div>
          <h3 className="font-display text-xl/6 font-semibold tracking-tight">
            {project.title}
          </h3>
        </div>

        <p className="text-sm/6 text-[var(--textColorLight)]">
          {project.description}
        </p>
      </div>

      <div className="relative flex flex-col gap-5">
        {project.tags && project.tags.length > 0 ? (
          <ul className="flex flex-wrap gap-2">
            {project.tags.map((tag, i) => (
              <li
                key={`tag-${i}`}
                className="rounded-md bg-[var(--textColor10)] px-2 py-1 font-mono-label text-[0.6rem] text-[var(--textColor80)]"
              >
                {tag}
              </li>
            ))}
          </ul>
        ) : null}

        <div className="flex items-center gap-3 border-t border-[var(--textColor10)] pt-4">
          {project.githubUrl ? (
            <Link
              href={project.githubUrl}
              aria-label={`${project.title} GitHub URL`}
              target="_blank"
              className="inline-flex min-h-[44px] items-center gap-2 text-sm text-[var(--textColor)] transition-colors hover:text-[var(--primaryColor)]"
            >
              <FontAwesomeIcon icon={faGithub} />
              Code
            </Link>
          ) : null}

          {project.url ? (
            <Link
              href={project.url}
              aria-label={`${project.title} Project URL`}
              target="_blank"
              className="ml-auto inline-flex min-h-[44px] items-center gap-2 text-sm text-[var(--textColor)] transition-colors hover:text-[var(--primaryColor)]"
            >
              Live
              <FontAwesomeIcon
                icon={faArrowUpRightFromSquare}
                className="text-xs"
              />
            </Link>
          ) : null}
        </div>
      </div>
    </article>
  );
};

export default ProjectItem;
