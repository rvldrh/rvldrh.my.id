"use client";

import { useState } from "react";
import { IProjectItem } from "@/types";
import ProjectItem from "./ProjectItem";

const INITIAL_COUNT = 7;

const ProjectList = ({ projects }: Readonly<{ projects: IProjectItem[] }>) => {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? projects : projects.slice(0, INITIAL_COUNT);
  const hiddenCount = projects.length - INITIAL_COUNT;

  return (
    <div className="mt-14 flex w-full flex-col items-center gap-10">
      <div className="grid w-full grid-flow-row-dense grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((item, index) => (
          <ProjectItem
            key={`project-item-${item.id}`}
            project={item}
            index={index}
          />
        ))}
      </div>

      {hiddenCount > 0 ? (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className="app__outlined_btn min-h-[44px] !px-6"
        >
          {expanded ? "Show fewer projects" : `Show ${hiddenCount} more projects`}
        </button>
      ) : null}
    </div>
  );
};

export default ProjectList;
