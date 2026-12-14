import { getProjects } from "@/data/contentful";
import { getProjectDetails } from "@/data/project-details";
import { mediaUrl } from "@/data/media";
import { ProjectsClient } from "./projectsClient";

export async function Projects() {
  const projectsData = await getProjects();
  const projects = projectsData.map((project) => {
    const { video, ...details } = getProjectDetails(project.title);
    return {
      ...project,
      ...details,
      // Prefer the optimized video on R2; fall back to Contentful's.
      videoSrc: video ? mediaUrl(video) : project.videoSrc,
    };
  });
  return <ProjectsClient projectsData={projects} />;
}
