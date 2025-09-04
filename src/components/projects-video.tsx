"use client";

import { FaPlay } from "react-icons/fa";
import { useState, useRef } from "react";
import { motion, useScroll } from "motion/react";

export function ProjectsVideo() {
  const [isClicked, setIsClicked] = useState(false);
  const videoRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: videoRef,
    offset: ["center start", "center start"],
  });

  // Reset when scrolled past the trigger point
  scrollYProgress.on("change", (latest) => {
    if (isClicked && latest > 0) {
      setIsClicked(false);
    }
  });

  return (
    <motion.div
      ref={videoRef}
      className="hidden lg:block z-40 w-full aspect-[1.8] max-w-xl mx-auto bg-neutral-500 rounded-xl transition-transform duration-300 ease-out cursor-pointer overflow-hidden"
      initial={{ scale: 1, position: "relative" }}
      animate={{
        scale: isClicked ? 1.5 : 1,
      }}
      whileHover={{ scale: isClicked ? 1.5 : 0.98 }}
      transition={{
        duration: 0.3,
        ease: "easeOut",
      }}
      onClick={() => {
        setIsClicked(!isClicked);
        if (!isClicked && videoRef.current) {
          // Scroll to center the video in the viewport
          videoRef.current.scrollIntoView({
            behavior: "smooth",
            block: "center",
          });
        }
      }}
    >
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className={`p-3 bg-neutral-700/10 backdrop-blur-lg rounded-full transition-all ${
            isClicked ? "opacity-0 scale-0" : "opacity-100 scale-100"
          }`}
        >
          <FaPlay stroke="#ffffff" fill="#ffffff" size={16} />
        </div>
      </div>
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
