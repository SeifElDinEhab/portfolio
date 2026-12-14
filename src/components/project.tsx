"use client";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { FaPlay } from "react-icons/fa";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";
import type { ToolId } from "@/data/tools";
import { getActiveProject, setActiveProject } from "@/data/active-project";
import { ToolBadge } from "./tool-badge";

const ycLogoWidthPx = 81;
const ycLogoHeightPx = 23;

// Expanded view: the video scales up in place (like the hero video) as far
// as the viewport allows, with this much room kept around the whole thing.
const MAX_SCALE = 1.2;
const VIEWPORT_MARGIN_X = 12;
const VIEWPORT_MARGIN_Y = 24;
const TITLE_GAP = 8; // mt-2 between video and title row
const EXTRA_GAP = 8; // mt-2 between title row and description
const INFO_INSET = 4; // pl-1 / left-1 on the title row and description

// Same feel as the hero video.
const OPEN_DURATION_MS = 300;
const transition = {
  duration: OPEN_DURATION_MS / 1000,
  ease: "easeOut",
} as const;
// The open scroll counts as finished once scrollY hasn't moved for this many
// frames (~150ms), in case it stops short of its target.
const SCROLL_STILL_FRAMES = 9;

// Videos only download once someone shows intent: hovering this long (mouse),
// or pressing/focusing the card (touch, keyboard), which loads immediately.
// Set to 0 to compare against loading on the very first hover.
const HOVER_LOAD_DELAY_MS = 150;

// Keys that scroll the page: treat them as "dismiss" while expanded.
const SCROLL_KEYS = new Set([
  "ArrowUp",
  "ArrowDown",
  "PageUp",
  "PageDown",
  "Home",
  "End",
  " ",
]);

// The backdrop is portalled to <body>, which only exists on the client.
const subscribeNoop = () => () => {};
function useIsClient() {
  return useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false,
  );
}

interface ExpandedLayout {
  scale: number;
  videoY: number;
  infoX: number;
  infoY: number;
  width: number;
}

interface ProjectProps {
  title: string;
  isYcBacked: boolean;
  tagline?: string;
  description?: string;
  tools?: ToolId[];
  videoSrc: string;
  imageSrc: string;
  index: number;
}

function ProjectInfo({
  title,
  tagline,
  isYcBacked,
}: {
  title: string;
  tagline?: string;
  isYcBacked: boolean;
}) {
  return (
    <>
      {title}
      {tagline && (
        <>
          <span
            aria-hidden
            className="mx-0.5 size-[3px] shrink-0 rounded-full bg-current opacity-60"
          />
          <span className="font-normal opacity-60">{tagline}</span>
        </>
      )}
      {isYcBacked && <YcBacked />}
    </>
  );
}

function ProjectExtra({
  description,
  tools,
}: {
  description?: string;
  tools?: ToolId[];
}) {
  return (
    <>
      {description && <p className="max-w-prose text-pretty">{description}</p>}
      {tools && tools.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Tools used">
          {tools.map((tool) => (
            <ToolBadge key={tool} id={tool} />
          ))}
        </ul>
      )}
    </>
  );
}

function YcBacked() {
  return (
    <>
      <span className="font-normal opacity-60">backed by</span>
      <Image
        src="/y-combinator-logo.png"
        alt="Y Combinator"
        width={324}
        height={92}
        sizes={`${ycLogoWidthPx}px`}
        style={{ width: ycLogoWidthPx, height: ycLogoHeightPx }}
        className="inline-block object-contain"
      />
    </>
  );
}

export function Project({
  title,
  isYcBacked,
  tagline,
  description,
  tools,
  videoSrc,
  imageSrc,
  index,
}: ProjectProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const placeholderRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const extraRef = useRef<HTMLDivElement>(null);
  const hoverTimerRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  // The <video> is only mounted once someone shows intent to open (hover /
  // press / focus), so nothing downloads on page load.
  const [videoRequested, setVideoRequested] = useState(false);
  // The video has painted a frame: hide the thumbnail for good. After closing,
  // the paused frame stays visible instead of the thumbnail.
  const [showVideo, setShowVideo] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  // Last computed expanded layout. Kept after closing so the description
  // keeps its width while it fades out.
  const [expanded, setExpanded] = useState<ExpandedLayout | null>(null);
  // Keeps this project above the others while it shrinks back.
  const [isReturning, setIsReturning] = useState(false);
  // Backdrop blur is added only after the open scroll/animation settles.
  const [blurReady, setBlurReady] = useState(false);
  const scrollPendingRef = useRef(false);
  const targetYRef = useRef(0);
  const openedAtRef = useRef(0);

  const id = useId();
  const isClient = useIsClient();

  const hasExtra = !!description || (tools?.length ?? 0) > 0;

  const open = useCallback(() => {
    const box = placeholderRef.current;
    const titleRow = titleRef.current;
    if (!box || !titleRow) return;
    const extra = extraRef.current;
    setVideoRequested(true);

    // All plain reads first, so they share a single layout pass.
    const rect = box.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;
    const vw = document.documentElement.clientWidth;
    const vh = window.innerHeight;
    const scrollY = window.scrollY;
    const maxScrollY = document.documentElement.scrollHeight - vh;
    const titleBelow = TITLE_GAP + titleRow.offsetHeight;

    // Largest scale where video + details fit the viewport.
    const maxByWidth = (vw - VIEWPORT_MARGIN_X * 2) / w;
    const fitScale = (below: number) =>
      Math.max(
        1,
        Math.min(
          maxByWidth,
          (vh - VIEWPORT_MARGIN_Y * 2 - below) / h,
          MAX_SCALE,
        ),
      );

    // The description's height depends on its width (= the scaled video
    // width), so measure it twice: at the widest candidate, then at the
    // width that gives. Each pass is one write + one read (one forced layout).
    let scale = Math.min(maxByWidth, MAX_SCALE);
    let below = titleBelow;
    if (extra) {
      for (let pass = 0; pass < 2; pass++) {
        extra.style.width = `${w * scale - INFO_INSET}px`;
        below = titleBelow + EXTRA_GAP + extra.offsetHeight;
        scale = fitScale(below);
      }
    } else {
      scale = fitScale(below);
    }

    // Centre video + details on the video's original centre (which the page
    // scrolls to the middle of the viewport).
    setExpanded({
      scale,
      videoY: -(below - TITLE_GAP) / 2,
      infoX: (-w * (scale - 1)) / 2,
      infoY: (h * (scale - 1)) / 2 - (below - TITLE_GAP) / 2,
      width: w * scale,
    });
    setIsOpen(true);
    setIsReturning(true);
    setBlurReady(false);
    setActiveProject(id);

    const targetY = Math.min(
      Math.max(0, scrollY + rect.top + h / 2 - vh / 2),
      Math.max(0, maxScrollY),
    );
    targetYRef.current = targetY;
    scrollPendingRef.current = Math.abs(targetY - scrollY) > 1;
    openedAtRef.current = performance.now();
    if (scrollPendingRef.current) {
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  }, [id]);

  const close = useCallback(() => {
    setIsOpen(false);
    setBlurReady(false);
    setActiveProject(null);
  }, []);

  // Never leave the page thinking a project is open after unmount.
  useEffect(
    () => () => {
      if (getActiveProject() === id) setActiveProject(null);
    },
    [id],
  );

  // Fade the blur in only once the page has stopped scrolling and the video
  // has finished growing: blurring a moving page is what made opening heavy.
  // Settling is detected by watching scrollY each frame (works in every
  // browser, unlike `scrollend`, which older Android browsers lack).
  useEffect(() => {
    if (!isOpen || blurReady) return;

    let frame = 0;
    let settleTimer: ReturnType<typeof setTimeout> | undefined;
    let lastY = window.scrollY;
    let stillFrames = 0;

    const onSettled = () => {
      const elapsed = performance.now() - openedAtRef.current;
      settleTimer = setTimeout(
        () => setBlurReady(true),
        Math.max(0, OPEN_DURATION_MS - elapsed),
      );
    };
    const tick = () => {
      const y = window.scrollY;
      stillFrames = y === lastY ? stillFrames + 1 : 0;
      lastY = y;
      const reachedTarget = Math.abs(y - targetYRef.current) < 2;
      // Stopped short of the target (e.g. the user grabbed the page)
      const stalled = stillFrames >= SCROLL_STILL_FRAMES;
      if (reachedTarget || stalled) onSettled();
      else frame = requestAnimationFrame(tick);
    };

    if (scrollPendingRef.current) frame = requestAnimationFrame(tick);
    else onSettled();

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(settleTimer);
    };
  }, [isOpen, blurReady]);

  // Start downloading the video once someone looks likely to open it.
  const requestVideo = useCallback(() => {
    clearTimeout(hoverTimerRef.current);
    setVideoRequested(true);
  }, []);
  const onHoverStart = (event: React.PointerEvent) => {
    if (event.pointerType !== "mouse" || videoRequested) return;
    clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = setTimeout(requestVideo, HOVER_LOAD_DELAY_MS);
  };
  const onHoverEnd = () => clearTimeout(hoverTimerRef.current);
  useEffect(() => () => clearTimeout(hoverTimerRef.current), []);

  // Only the open project's video ever plays. On close it pauses and keeps
  // showing the frame it stopped on; reopening resumes from there.
  // play() is called straight away (not after canplay): it also starts the
  // download where the browser ignored preload (iOS), and simply begins
  // once enough has loaded. The thumbnail stays up until a frame is painted.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isOpen) {
      // play() rejects if a pause() interrupts it; that's expected here.
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isOpen, videoRequested]);

  // While expanded, scrolling (wheel, touch, keys), Escape or a width change
  // closes it. The page still scrolls, and the video shrinks back as it does.
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" || SCROLL_KEYS.has(event.key)) close();
    };
    // Mobile browsers fire resize when the address bar shows/hides during
    // scrolling (height only); that must not close the project mid-open.
    const openedWidth = window.innerWidth;
    const onResize = () => {
      if (window.innerWidth !== openedWidth) close();
    };

    window.addEventListener("wheel", close, { passive: true });
    window.addEventListener("touchmove", close, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("wheel", close);
      window.removeEventListener("touchmove", close);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [isOpen, close]);

  const layout = isOpen ? expanded : null;
  const scale = layout?.scale ?? 1;

  return (
    <li
      className="relative w-full text-neutral-500"
      // Above the page's progressive blur bars (z-[100]) while open or shrinking back
      style={{ zIndex: isOpen || isReturning ? 110 : "auto" }}
    >
      {/* Backdrop lives on <body>, not inside this <li>: a fixed element inside
          a z-indexed list item can lag or flicker on mobile while the page
          scrolls. z-[105] sits under this open project (z 110) and above
          everything else. */}
      {isClient &&
        createPortal(
          <AnimatePresence>
            {/* Blur layer: only once things stop moving; leaves quickly on close */}
            {isOpen && blurReady && (
              <motion.div
                key="backdrop-blur"
                className="fixed inset-0 z-[105] backdrop-blur-md pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.15 } }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              />
            )}
            {/* Tint layer: cheap, fades with the open/close animation */}
            {isOpen && (
              <motion.div
                key="backdrop-tint"
                className="fixed inset-0 z-[105] bg-neutral-100/70"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={transition}
                onClick={close}
              />
            )}
          </AnimatePresence>,
          document.body,
        )}

      <div
        ref={placeholderRef}
        className="relative z-50 w-full aspect-[1.77] max-w-xl mx-auto"
      >
        <motion.div
          className="absolute inset-0 rounded-xl overflow-hidden cursor-pointer"
          initial={false}
          animate={{ scale, y: layout?.videoY ?? 0 }}
          whileHover={{ scale: isOpen ? scale : 0.98 }}
          transition={transition}
          onAnimationComplete={() => {
            if (!isOpen) setIsReturning(false);
          }}
          role="button"
          tabIndex={0}
          aria-expanded={isOpen}
          aria-label={`${isOpen ? "Close" : "Open"} ${title} details`}
          onClick={isOpen ? close : open}
          onPointerEnter={onHoverStart}
          onPointerLeave={onHoverEnd}
          onPointerDown={requestVideo}
          onFocus={requestVideo}
          onKeyDown={(event) => {
            if (event.key === "Enter" || (!isOpen && event.key === " ")) {
              event.preventDefault();
              if (isOpen) close();
              else open();
            }
          }}
        >
          {/* Thumbnail image - always visible initially */}
          <Image
            src={imageSrc}
            alt={`${title} website preview`}
            width={1920}
            height={1080}
            className={`w-full h-full object-cover absolute inset-0 z-10 transition-opacity duration-150 ${
              showVideo ? "opacity-0" : "opacity-100"
            }`}
            // Shown at most 576px wide (max-w-xl); without sizes the browser
            // assumes 100vw and can fetch a 3840px-wide file on retina.
            sizes="(max-width: 640px) 100vw, 576px"
            loading={index === 0 ? "eager" : "lazy"}
          />

          {/* Video - mounted on hover/press intent, plays only when open */}
          {videoRequested && (
            <video
              ref={videoRef}
              className="w-full h-full object-cover absolute inset-0"
              loop
              muted
              playsInline
              preload="auto"
              src={videoSrc}
              onPlaying={() => setShowVideo(true)}
            />
          )}

          {/* Play icon, same as the hero video; hidden while open */}
          <div
            className={`absolute inset-0 z-20 flex items-center justify-center ${
              isOpen ? "" : "bg-black/20"
            } transition-colors duration-300 ease-out pointer-events-none`}
          >
            <div
              className={`p-3 bg-neutral-700/10 backdrop-blur-lg rounded-full transition-all ${
                isOpen ? "opacity-0 scale-0" : "opacity-100 scale-100"
              }`}
            >
              <FaPlay stroke="#ffffff" fill="#ffffff" size={16} />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Title row: follows the video's bottom-left corner when expanded */}
      <motion.div
        className="relative z-50 mt-2 pl-1 text-sm"
        initial={false}
        animate={{ x: layout?.infoX ?? 0, y: layout?.infoY ?? 0 }}
        transition={transition}
      >
        <h3
          ref={titleRef}
          className="font-medium flex w-fit flex-wrap items-center gap-1"
        >
          <ProjectInfo
            title={title}
            tagline={tagline}
            isYcBacked={isYcBacked}
          />
        </h3>

        {hasExtra && (
          // Always rendered (so it can be measured), only visible when open
          <motion.div
            ref={extraRef}
            aria-hidden={!isOpen}
            className={`absolute left-1 top-full mt-2 ${
              isOpen ? "" : "pointer-events-none"
            }`}
            style={
              expanded ? { width: expanded.width - INFO_INSET } : undefined
            }
            initial={false}
            animate={{ opacity: isOpen ? 1 : 0 }}
            transition={transition}
          >
            <ProjectExtra description={description} tools={tools} />
          </motion.div>
        )}
      </motion.div>
    </li>
  );
}
