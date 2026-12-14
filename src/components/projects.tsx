"use client";
import { motion } from "motion/react";
import { fadeInUpVariants } from "@/data/utils";
import { projects, projectThumbnail } from "@/data/projects";
import { mediaUrl } from "@/data/media";
import { Project } from "./project";

export function Projects() {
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
        <ul className="w-full flex flex-col gap-24 md:gap-32">
          {projects.map((project, index) => (
            <Project
              key={project.slug}
              title={project.title}
              isYcBacked={!!project.isYcBacked}
              tagline={project.tagline}
              description={project.description}
              tools={project.tools}
              videoSrc={mediaUrl(`${project.slug}.mp4`)}
              imageSrc={projectThumbnail(project.slug)}
              index={index}
            />
          ))}
        </ul>
      </div>
    </motion.section>
  );
}
