import type { IExperienceItem } from "@/types";
import Column from "@/components/core/Column";
import BulletedText from "@/components/common/bulleted-text";

const ExperienceItem = ({ data }: { data: IExperienceItem }) => {
  const meta = [data.employmentType, data.location].filter(Boolean);

  return (
    <Column classNames="justify-between w-full h-full gap-2">
      <Column classNames="justify-start gap-1">
        <div className="flex flex-wrap items-center gap-3">
          <p className="text-lg/6 font-semibold">{data.designation}</p>
          {data.isCurrentJob ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--successColor50)] px-2 py-0.5 font-mono-label text-[0.6rem] text-[var(--successColor)]">
              <span
                aria-hidden
                className="h-1.5 w-1.5 rounded-full bg-[var(--successColor)]"
              />
              Current
            </span>
          ) : null}
        </div>

        <p className="text-[var(--textColorLight)] text-base/6 font-medium">
          @{data.company}
        </p>

        {meta.length > 0 ? (
          <p className="font-mono-label text-[0.65rem] text-[var(--textColorLight)]">
            {meta.join(" · ")}
          </p>
        ) : null}
      </Column>

      {data.shortDescription ? (
        <p className="mt-4 max-w-2xl text-base/7 text-[var(--textColor80)]">
          {data.shortDescription}
        </p>
      ) : null}

      <div className="w-full flex flex-col gap-2 relative mt-4 md:mt-6">
        {data.description.map((desc, i) => {
          return (
            <BulletedText key={`exp-desc-${i}`}>
              <p className="text-base/6 font-normal">{desc}</p>
            </BulletedText>
          );
        })}
      </div>

      {data.skills && data.skills.length > 0 ? (
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Skills used">
          {data.skills.map((skill) => (
            <li
              key={skill}
              className="rounded-md bg-[var(--textColor10)] px-2 py-1 font-mono-label text-[0.65rem] text-[var(--textColor80)]"
            >
              {skill}
            </li>
          ))}
        </ul>
      ) : null}
    </Column>
  );
};

export default ExperienceItem;
