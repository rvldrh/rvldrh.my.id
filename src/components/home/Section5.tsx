import ConstrainedBox from "@/components/core/constrained-box";
import ResponsiveBox from "@/components/core/ResponsiveBox";
import SectionTitle from "@/components/common/SectionTitle";
import ProjectList from "./ui/ProjectList";
import projects from "@/data/projects";

const HomeSection5 = ({ id }: { id: string }) => {
  return (
    <ResponsiveBox
      classNames="bg-[var(--bgColor)] border-t border-[var(--textColor10)] items-center"
      id={id}
    >
      <ConstrainedBox classNames="px-6 py-24">
        <SectionTitle
          index="04 — Selected work"
          caption="Things I've built recently, from client work to side projects."
        >
          Projects
        </SectionTitle>

        <ProjectList projects={projects} />
      </ConstrainedBox>
    </ResponsiveBox>
  );
};

export default HomeSection5;
