"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { IoIosArrowRoundForward } from "react-icons/io";
import { GraphicDesignPiece } from "@/data/graphicDesignPieces";

interface GraphicDesignPieceProps {
  piece: GraphicDesignPiece;
  index: number;
  view: "grid" | "list";
}

export function GraphicDesignPieceComponent({
  piece,
  index,
  view,
}: GraphicDesignPieceProps) {
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.3,
        delay: custom * 0.05,
        ease: [0.215, 0.61, 0.355, 1.0] as const,
      },
    }),
  };

  if (view === "list") {
    return (
      <motion.li
        className="w-full text-neutral-500 py-6 border-b border-neutral-200 last:border-b-0"
        initial="hidden"
        animate="visible"
        variants={itemVariants}
        custom={index}
      >
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
          <div className="relative w-full md:w-32 h-32 flex-shrink-0 rounded-lg overflow-hidden bg-neutral-100">
            <Image
              src={piece.imageSrc}
              alt={piece.title}
              width={256}
              height={256}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="flex-grow flex flex-col justify-between">
            <h3 className="text-lg md:text-xl font-semibold text-neutral-700 mb-2">
              {piece.title}
            </h3>
            <Link
              href={piece.instagramPostUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-neutral-500 hover:text-neutral-700 transition-colors duration-200 w-fit"
            >
              <span className="text-sm font-medium">View on Instagram</span>
              <IoIosArrowRoundForward className="size-4" />
            </Link>
          </div>
        </div>
      </motion.li>
    );
  }

  // Grid view
  return (
    <motion.li
      className="w-full text-neutral-500"
      initial="hidden"
      animate="visible"
      variants={itemVariants}
      custom={index}
    >
      <div className="group relative w-full aspect-square rounded-xl overflow-hidden bg-neutral-100">
        <Image
          src={piece.imageSrc}
          alt={piece.title}
          width={512}
          height={512}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <h3 className="text-white font-semibold mb-3 line-clamp-2">
            {piece.title}
          </h3>
          <Link
            href={piece.instagramPostUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-white hover:text-neutral-200 transition-colors duration-200"
          >
            <span className="text-sm font-medium">View Post</span>
            <IoIosArrowRoundForward className="size-4" />
          </Link>
        </div>
      </div>
    </motion.li>
  );
}
