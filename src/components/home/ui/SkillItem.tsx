import type { ISkillListItem } from "@/types";
import Image from "next/image";
import Row from "@/components/core/Row";

const SkillItem = ({ data }: { data: ISkillListItem }) => {
  return (
    <div className="group flex h-full w-full flex-col gap-6 rounded-[var(--borderRadius)] border border-[var(--textColor10)] bg-[var(--bgColor)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--primaryColor50)]">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-xl/7 font-semibold">{data.title}</h3>
        <span className="font-mono-label text-[0.65rem] text-[var(--primaryColor)]">
          {String(data.items.length).padStart(2, "0")}
        </span>
      </div>

      {data.items.length > 0 ? (
        <Row classNames="gap-3 flex-wrap items-start">
          {data.items.map((skill, index) => {
            return (
              <span
                key={`skill-item-${index}`}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--textColor20)] bg-[var(--textColor10)] py-1.5 pl-2 pr-3 text-xs/5 text-[var(--textColor)]"
              >
                {skill.icon ? (
                  <Image
                    src={skill.icon}
                    alt=""
                    aria-hidden
                    width={48}
                    height={48}
                    sizes="24px"
                    loading="lazy"
                    className="h-5 w-5 object-contain"
                  />
                ) : null}
                {skill.title}
              </span>
            );
          })}
        </Row>
      ) : null}
    </div>
  );
};

export default SkillItem;
