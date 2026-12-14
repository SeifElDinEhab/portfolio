import { getProjects } from "@/data/contentful";
import { getProjectDetails } from "@/data/project-details";
import { ProjectsClient } from "./projectsClient";

export async function Projects() {
  const projectsData = await getProjects();
  const projects = projectsData.map((project) => ({
    ...project,
    ...getProjectDetails(project.title),
  }));
  return <ProjectsClient projectsData={projects} />;
}
