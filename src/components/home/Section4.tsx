import ConstrainedBox from "@/components/core/constrained-box";
import ResponsiveBox from "@/components/core/ResponsiveBox";
import GridBox from "@/components/core/GridBox";
import SectionTitle from "@/components/common/SectionTitle";
import SkillItem from "./ui/SkillItem";
import skills from "@/data/skills";

const HomeSection4 = ({ id }: { id: string }) => {
  return (
    <ResponsiveBox
      classNames="bg-[var(--dialogColor)] border-t border-[var(--textColor10)] items-center"
      id={id}
    >
      <ConstrainedBox classNames="px-6 py-24">
        <SectionTitle
          index="03 — Toolbox"
          caption="Languages, frameworks and tools I reach for most."
        >
          Skills
        </SectionTitle>

        <GridBox classNames="grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-14 gap-5">
          {skills.map((skill, index) => {
            return <SkillItem key={`skill-${index}`} data={skill} />;
          })}
        </GridBox>
      </ConstrainedBox>
    </ResponsiveBox>
  );
};

export default HomeSection4;
