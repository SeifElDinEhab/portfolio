"use client";
import { motion } from "motion/react";

export function ProjectsVideoMobile() {
  return (
    <motion.div className="lg:hidden z-40 w-full aspect-[1.85] max-w-xl mx-auto rounded-xl overflow-hidden">
      <video
        className="w-full h-full object-cover"
        autoPlay
        loop
        muted
        playsInline
        src="/portfolio-projects.mp4"
      />
    </motion.div>
  );
}
