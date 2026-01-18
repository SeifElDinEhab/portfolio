"use client";

import { motion } from "motion/react";
import { fadeInUpVariants } from "@/data/utils";

export function HeroVideoMobile() {
  return (
    <motion.div
      className="lg:hidden z-40 w-full aspect-[1.85] max-w-xl mx-auto rounded-xl overflow-hidden"
      initial="hidden"
      animate="visible"
      variants={fadeInUpVariants}
      custom={2}
    >
      <video
        className="w-full h-full object-cover"
        autoPlay
        loop
        muted
        playsInline
        src="https://uojfzbkqh6umldym.public.blob.vercel-storage.com/hero-video.mp4"
      />
    </motion.div>
  );
}
