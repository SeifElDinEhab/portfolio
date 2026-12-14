"use client";
import { motion } from "motion/react";
import { fadeInUpVariants } from "@/data/utils";
import { Project } from "./project";
import type { ProjectData } from "@/data/contentful";
import type { ProjectDetails } from "@/data/project-details";

export function ProjectsClient({
  projectsData,
}: {
  projectsData: (ProjectData & ProjectDetails)[];
}) {
  const orderedProjects = [...projectsData].sort(
    (projectA, projectB) =>
      Number(!!projectB.featured) - Number(!!projectA.featured),
  );

  return (
    <motion.section
      className="pb-8 md:pb-12 pt-24 max-w-xl w-full mx-auto"
      initial="hidden"
      animate="visible"
      variants={fadeInUpVariants}
      custom={3}
    >
      <div className="relative w-full">
        <h2 className="text-xl md:text-2xl text-neutral-600 font-semibold mb-8 md:mb-12 pl-1">
          Projects
        </h2>
        <ul className="w-full flex flex-col gap-12 md:gap-24">
          {orderedProjects.map((project, index) => (
            <Project
              key={`contentful-${index}`}
              title={project.title}
              isYcBacked={!!project.isYcBacked}
              tagline={project.tagline}
              description={project.description}
              tools={project.tools}
              videoSrc={project.videoSrc}
              imageSrc={project.imageSrc}
              index={index}
            />
          ))}
        </ul>
      </div>
    </motion.section>
  );
}
