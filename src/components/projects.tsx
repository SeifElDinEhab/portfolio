import { getProjects } from "@/data/contentful";
import { Project } from "./project";
// import { projects as ProjectsInfo } from "@/data/projects";

export async function Projects() {
  const projectsData = await getProjects();

  return (
    <section className="pb-8 md:pb-12 pt-24 max-w-xl w-full mx-auto">
      <div className="relative w-full">
        <h2 className="text-xl md:text-2xl text-neutral-600 font-semibold mb-8 md:mb-12 pl-1">
          Projects
        </h2>
        {/* Old projects from local data (kept for reference) */}
        {/* <ul className="w-full flex flex-col gap-12 md:gap-24">
          {ProjectsInfo.map((project, index) => (
            <Project
              key={`local-${index}`}
              title={project.title}
              videoSrc={project.videoSrc}
              url={project.url}
            />
          ))}
        </ul> */}
        {/* New projects from Contentful */}
        <ul className="w-full flex flex-col gap-12 md:gap-24">
          {projectsData.map((project, index) => (
            <Project
              key={`contentful-${index}`}
              title={project.title}
              videoSrc={project.videoSrc}
              imageSrc={project.imageSrc}
              url={project.url || "#"}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
