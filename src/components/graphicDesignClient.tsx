"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { MdGridView, MdViewAgenda } from "react-icons/md";
import { GraphicDesignPieceComponent } from "./graphicDesignPiece";
import { GraphicDesignPiece } from "@/data/graphicDesignPieces";
import { fadeInUpVariants } from "@/data/utils";

interface GraphicDesignClientProps {
  pieces: GraphicDesignPiece[];
}

export function GraphicDesignClient({ pieces }: GraphicDesignClientProps) {
  const [view, setView] = useState<"grid" | "list">("grid");

  return (
    <motion.section
      className="pb-8 md:pb-12 pt-24 max-w-4xl w-full mx-auto px-6 md:px-0"
      initial="hidden"
      animate="visible"
      variants={fadeInUpVariants}
      custom={0}
    >
      <div className="relative w-full">
        {/* Header with toggle */}
        <div className="flex items-center justify-between mb-8 md:mb-12">
          <motion.h1
            className="text-2xl md:text-3xl text-neutral-700 font-semibold"
            initial="hidden"
            animate="visible"
            variants={fadeInUpVariants}
            custom={1}
          >
            Graphic Design
          </motion.h1>

          {/* View toggle */}
          <motion.div
            className="flex items-center gap-2 bg-neutral-100 rounded-lg p-1"
            initial="hidden"
            animate="visible"
            variants={fadeInUpVariants}
            custom={2}
          >
            <button
              onClick={() => setView("grid")}
              className={`p-2 rounded-md transition-colors duration-200 ${
                view === "grid"
                  ? "bg-white text-neutral-700 nice-shadow"
                  : "text-neutral-500 hover:text-neutral-700"
              }`}
              aria-label="Grid view"
              title="Grid view"
            >
              <MdGridView className="size-5" />
            </button>
            <button
              onClick={() => setView("list")}
              className={`p-2 rounded-md transition-colors duration-200 ${
                view === "list"
                  ? "bg-white text-neutral-700 nice-shadow"
                  : "text-neutral-500 hover:text-neutral-700"
              }`}
              aria-label="List view"
              title="List view"
            >
              <MdViewAgenda className="size-5" />
            </button>
          </motion.div>
        </div>

        {/* Pieces grid/list */}
        <ul
          className={`w-full ${
            view === "grid"
              ? "grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
              : "flex flex-col"
          }`}
        >
          {pieces.map((piece, index) => (
            <GraphicDesignPieceComponent
              key={piece.id}
              piece={piece}
              index={index}
              view={view}
            />
          ))}
        </ul>

        {/* Empty state */}
        {pieces.length === 0 && (
          <motion.div
            className="text-center py-16"
            initial="hidden"
            animate="visible"
            variants={fadeInUpVariants}
            custom={3}
          >
            <p className="text-neutral-500">
              No graphic design pieces yet. Check back soon!
            </p>
          </motion.div>
        )}
      </div>
    </motion.section>
  );
}
