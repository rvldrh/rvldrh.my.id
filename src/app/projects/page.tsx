import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import ProjectsGrid from "@/features/projects/ProjectsGrid";
import { getProjects } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Every project by Rivaldo Rizky Habibie: client dashboards, campus platforms, school builds and UI/UX design work.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  const projects = getProjects();
  return (
    <div className="mx-auto max-w-site px-4 pb-24 sm:px-6">
      <PageHeader eyebrow={`Work · ${projects.length} projects`} title="Things I've built and designed.">
        Client systems, campus platforms, school projects and design entries, newest first. Open any card for the
        details behind it.
      </PageHeader>
      <ProjectsGrid projects={projects} />
    </div>
  );
}
