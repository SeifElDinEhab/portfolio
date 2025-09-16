"use client";
import Link from "next/link";
import { motion, useInView } from "motion/react";
import { IoIosArrowRoundForward } from "react-icons/io";
import { useEffect, useRef } from "react";

export function Project({
  title,
  videoSrc,
  url,
}: {
  title: string;
  videoSrc: string;
  url: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { amount: 0.5 });

  useEffect(() => {
    if (videoRef.current) {
      if (isInView) {
        videoRef.current.play();
      } else {
        videoRef.current.pause();
      }
    }
  }, [isInView]);

  return (
    <li className="w-full text-neutral-500">
      <motion.div
        ref={containerRef}
        className="z-40 w-full aspect-[1.77] max-w-xl mx-auto rounded-xl overflow-hidden"
      >
        <video
          ref={videoRef}
          className="w-full h-full object-cover"
          autoPlay
          loop
          muted
          playsInline
          src={videoSrc}
        />
      </motion.div>
      <div className="flex justify-between text-sm mt-2 pl-1">
        <h3 className="font-medium">{title}</h3>
        <Link href={url} className="text-xs underline flex items-center">
          Visit Site
          <IoIosArrowRoundForward size={14} className="-rotate-45" />
        </Link>
      </div>
    </li>
  );
}
