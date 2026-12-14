"use client";

import { FaPlay } from "react-icons/fa";
import { useState, useRef, useEffect } from "react";
import {
  motion,
  useInView,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import { fadeInUpVariants } from "@/data/utils";
import { useActiveProject } from "@/data/active-project";
import { heroPoster, heroVideo } from "@/data/media";

export function HeroVideo() {
  const [isLarge, setIsLarge] = useState(false);
  const videoRef = useRef<HTMLDivElement>(null);
  const videoElementRef = useRef<HTMLVideoElement>(null);
  const isInView = useInView(videoRef, { initial: true });
  const projectIsOpen = useActiveProject() !== null;

  const { scrollYProgress } = useScroll({
    target: videoRef,
    offset: ["center start", "center start"],
  });

  // Reset when scrolled past the trigger point (unsubscribes on unmount)
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (isLarge && latest > 0) {
      setIsLarge(false);
    }
  });

  // Pause the video while it's off screen or a project is open
  useEffect(() => {
    const video = videoElementRef.current;
    if (!video) return;
    if (isInView && !projectIsOpen) video.play().catch(() => {});
    else video.pause();
  }, [isInView, projectIsOpen]);

  // Listen for clicks outside the video when enlarged
  useEffect(() => {
    if (!isLarge) return;

    function handleClick(event: MouseEvent) {
      if (
        videoRef.current &&
        !videoRef.current.contains(event.target as Node)
      ) {
        setIsLarge(false);
      }
    }

    document.addEventListener("mousedown", handleClick);
    return () => {
      document.removeEventListener("mousedown", handleClick);
    };
  }, [isLarge]);

  return (
    <motion.div
      className="w-full"
      initial="hidden"
      animate="visible"
      variants={fadeInUpVariants}
      custom={2}
    >
      <motion.div
        ref={videoRef}
        className="relative hidden lg:block z-40 w-full aspect-[1.8] max-w-xl mx-auto bg-neutral-500 rounded-xl cursor-pointer overflow-hidden"
        initial={{ scale: 1 }}
        animate={{
          scale: isLarge ? 1.5 : 1,
        }}
        whileHover={{ scale: isLarge ? 1.5 : 0.98 }}
        transition={{
          duration: 0.3,
          ease: "easeOut",
        }}
        onClick={() => {
          setIsLarge((prevIsLarge) => !prevIsLarge);
          if (!isLarge && videoRef.current) {
            // Scroll to center the video in the viewport
            videoRef.current.scrollIntoView({
              behavior: "smooth",
              block: "center",
            });
          }
        }}
      >
        <div
          className={`absolute inset-0 flex items-center justify-center ${
            isLarge ? "" : "bg-black/20"
          } transition-colors duration-300 ease-out pointer-events-none`}
        >
          <div
            className={`p-3 bg-neutral-700/10 backdrop-blur-lg rounded-full transition-all ${
              isLarge ? "opacity-0 scale-0" : "opacity-100 scale-100"
            }`}
          >
            <FaPlay stroke="#ffffff" fill="#ffffff" size={16} />
          </div>
        </div>
        <video
          ref={videoElementRef}
          className="w-full h-full object-cover"
          autoPlay
          loop
          muted
          playsInline
          src={heroVideo}
          poster={heroPoster}
        />
      </motion.div>
    </motion.div>
  );
}
