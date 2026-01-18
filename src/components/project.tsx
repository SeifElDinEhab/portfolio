"use client";
import Link from "next/link";
import Image from "next/image";
import { motion, useInView } from "motion/react";
import { IoIosArrowRoundForward } from "react-icons/io";
import { useEffect, useRef, useState } from "react";

interface ProjectProps {
  title: string;
  videoSrc: string;
  imageSrc: string;
  url: string;
  index: number;
}

export function Project({
  title,
  videoSrc,
  imageSrc,
  url,
  index,
}: ProjectProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { amount: 0.5 });
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [showVideo, setShowVideo] = useState(false);

  // Load video when component comes into view
  useEffect(() => {
    if (isInView && !videoLoaded) {
      setVideoLoaded(true);
    }
  }, [isInView, videoLoaded]);

  // Handle video play/pause based on viewport visibility
  useEffect(() => {
    if (videoRef.current && showVideo) {
      if (isInView) {
        videoRef.current.play();
      } else {
        videoRef.current.pause();
      }
    }
  }, [isInView, showVideo]);

  // Show video once it can play through
  const handleCanPlayThrough = () => {
    setShowVideo(true);
  };

  return (
    <li className="w-full text-neutral-500">
      <motion.div
        ref={containerRef}
        className="z-40 w-full aspect-[1.77] max-w-xl mx-auto rounded-xl overflow-hidden relative"
      >
        {/* Thumbnail image - always visible initially */}
        <Image
          src={imageSrc}
          alt={`${title} website preview`}
          width={1920}
          height={1080}
          className={`w-full h-full object-cover absolute inset-0 transition-opacity delay-300 duration-150 ${
            showVideo ? "opacity-0" : "opacity-100"
          }`}
          priority={index === 0 ? true : false}
          loading={index === 0 ? "eager" : "lazy"}
        />

        {/* Video - loaded only when in view */}
        {videoLoaded && (
          <video
            ref={videoRef}
            className="w-full h-full object-cover absolute inset-0"
            loop
            muted
            playsInline
            src={videoSrc}
            onCanPlayThrough={handleCanPlayThrough}
          />
        )}
      </motion.div>
      <div className="flex justify-between text-sm mt-2 pl-1">
        <h3 className="font-medium">{title}</h3>
        <Link
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs underline flex items-center"
        >
          Visit Site
          <IoIosArrowRoundForward size={14} className="-rotate-45" />
        </Link>
      </div>
    </li>
  );
}
