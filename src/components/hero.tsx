"use client";

import { CopyTooltip } from "./copy-tooltip";
import { IoIosArrowRoundForward } from "react-icons/io";
import Link from "next/link";
import Image from "next/image";
import { FaTelegramPlane } from "react-icons/fa";
import { role } from "@/data/info";
import { motion } from "motion/react";
import { fadeInUpVariants } from "@/data/utils";
import { availabilityDate } from "@/data/info";
import { AvatarOverlay } from "./avatar-overlay";

export function Hero() {
  return (
    <div className="relative max-w-xl mx-auto pt-12 md:pt-16 pb-6 md:pb-8">
      <motion.div
        className="flex items-end justify-between mb-6"
        initial="hidden"
        animate="visible"
        variants={fadeInUpVariants}
        custom={0}
      >
        <div className="flex gap-2">
          {/* Logo */}
          <div className="size-10 md:size-12 pt-0.5 bg-neutral-200 rounded-lg nice-shadow relative overflow-hidden">
            <Image
              src="/me.webp"
              alt="Seif Elzeiny Avatar"
              width={144}
              height={144}
              className="object-cover rounded-lg"
              loading="eager"
            />
            {/* Blink and glasses glint, laid over the image (which sits 2px down via pt-0.5) */}
            <AvatarOverlay className="absolute left-0 top-0.5 w-full aspect-square" />
            <div className="size-10 md:size-12 bg-neutral-500" />
          </div>
          <div className="font-medium text-neutral-500 flex flex-col justify-end">
            {/* Name and Title */}
            <p className="text-xs md:text-sm">Seif ElZeiny</p>
            <p className="text-xs">{role}</p>
          </div>
        </div>
        <div className="text-neutral-500 font-medium flex flex-col justify-end">
          {/* Status and Date */}
          <p className="text-xs md:text-sm">Accepting Projects</p>
          <p className="flex items-center gap-0.5 text-xs">
            <Image
              src="/calender.webp"
              alt="Calendar Icon"
              width={48}
              height={48}
              className="object-cover rounded-lg size-4"
              priority
            />
            {availabilityDate.month}, {availabilityDate.year}
          </p>
        </div>
      </motion.div>
      {/* Heading */}
      <motion.h1
        initial="hidden"
        animate="visible"
        variants={fadeInUpVariants}
        custom={1}
        className="font-medium text-lg md:text-2xl leading-tight text-neutral-500 mb-4"
      >
        Hey there, I’m Seif - a
        <span className="text-neutral-700 lowercase"> {role} </span> that
        partners with <span className="text-neutral-700"> founders </span> to
        build high-impact
        <span className="text-neutral-700"> websites </span> and interactive
        <span className="text-neutral-700"> web applications</span>
      </motion.h1>

      {/* Contact */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeInUpVariants}
        custom={2}
        className="w-full text-neutral-500 text-sm font-medium"
      >
        <div className="flex items-center gap-2">
          {/* Telegram */}
          <Link
            id="contact-hero-telegram"
            className="w-fit flex gap-1 items-center py-2 px-4 bg-neutral-700 rounded-full hover:bg-neutral-700/95 hover:scale-[0.96] transition-all ease-out duration-200"
            href="https://t.me/seifelzeiny"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with me on Telegram"
          >
            <FaTelegramPlane size={14} className="text-white" />
            <span className="text-white">Chat Now</span>
          </Link>
          <div className="flex items-center">
            {/* Email */}
            <span className="text-neutral-400 flex items-center">
              Or <IoIosArrowRoundForward size={18} />
            </span>
            <CopyTooltip>
              <button id="contact-hero-email" className="py-1">
                <span className="text-neutral-700">hi@seifelzeiny.com</span>
              </button>
            </CopyTooltip>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
