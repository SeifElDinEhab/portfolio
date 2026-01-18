"use client";

import Link from "next/link";
import { FaTelegramPlane } from "react-icons/fa";
import { IoIosArrowRoundForward } from "react-icons/io";
import { CopyTooltip } from "./copy-tooltip";
// import { availabilityDate } from "@/data/info";

export function CTA() {
  return (
    <div className="w-full max-w-4xl mx-auto py-12 flex flex-col items-center gap-6">
      {/* <p className="flex items-center gap-2 px-3 py-1 bg-emerald-50/50 border border-emerald-100 rounded-full text-neutral-500 text-xs">
        <span className="relative flex size-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-200 opacity-75"></span>
          <span className="relative inline-flex size-2 rounded-full bg-emerald-200"></span>
        </span>
        Accepting Projects {availabilityDate.month}, {availabilityDate.year}
      </p> */}
      <p className="flex items-center gap-2 px-3 py-1 bg-red-50/50 border border-red-100 rounded-full text-neutral-500 text-xs">
        <span className="relative flex size-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-200 opacity-75"></span>
          <span className="relative inline-flex size-2 rounded-full bg-red-200"></span>
        </span>
        Unavailable for projects at the moment
      </p>
      <h2 className="text-2xl text-center font-medium text-neutral-700">
        Your designs deserve to feel as good as they look
      </h2>

      <div className="w-full flex flex-col items-center mt-4 md:mt-0 text-neutral-500 text-sm font-medium">
        <div className="flex items-center gap-2">
          {/* Telegram */}
          <Link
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
              <button className="py-1">
                <span className="text-neutral-700">hi@seifelzeiny.com</span>
              </button>
            </CopyTooltip>
          </div>
        </div>
      </div>
    </div>
  );
}
