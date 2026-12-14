"use client";

import { useEffect, useRef } from "react";
import { motion, useInView } from "motion/react";
import { fadeInUpVariants } from "@/data/utils";
import { useActiveProject } from "@/data/active-project";
import { heroPoster, heroVideo } from "@/data/media";

export function HeroVideoMobile() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const isInView = useInView(containerRef, { initial: true });
  const projectIsOpen = useActiveProject() !== null;

  // Pause the video while it's off screen or a project is open
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isInView && !projectIsOpen) video.play().catch(() => {});
    else video.pause();
  }, [isInView, projectIsOpen]);

  return (
    <motion.div
      ref={containerRef}
      className="lg:hidden z-40 w-full aspect-[1.85] max-w-xl mx-auto rounded-xl overflow-hidden"
      initial="hidden"
      animate="visible"
      variants={fadeInUpVariants}
      custom={2}
    >
      <video
        ref={videoRef}
        className="w-full h-full object-cover"
        autoPlay
        loop
        muted
        playsInline
        src={heroVideo}
        poster={heroPoster}
      />
    </motion.div>
  );
}
