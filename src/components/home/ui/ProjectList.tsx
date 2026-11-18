import { IProjectItem } from "@/types";
import ProjectItem from "./ProjectItem";

const ProjectList = ({ projects }: Readonly<{ projects: IProjectItem[] }>) => {
  return (
    <div className="mt-14 grid w-full grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((item, index) => {
        return (
          <ProjectItem
            key={`project-item-${index}`}
            project={item}
            index={index}
          />
        );
      })}
    </div>
  );
};

export default ProjectList;
