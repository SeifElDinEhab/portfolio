import { getProjects } from "@/data/contentful";
import { ProjectsClient } from "./projectsClient";

export async function Projects() {
  const projectsData = await getProjects();
  return <ProjectsClient projectsData={projectsData} />;
}
