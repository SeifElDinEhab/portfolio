// Tracks which project video is closest to the viewport's vertical centre,
// so only that one plays. One shared, rAF-throttled scroll listener for all
// projects; subscribers only re-render when the winner changes.
import { useSyncExternalStore } from "react";

const elements = new Map<string, HTMLElement>();
const listeners = new Set<() => void>();
let centeredId: string | null = null;
let frame = 0;

function computeCentered() {
  frame = 0;
  const viewportCentre = window.innerHeight / 2;
  let bestId: string | null = null;
  let bestDistance = Infinity;

  elements.forEach((element, id) => {
    const rect = element.getBoundingClientRect();
    // Only videos that are at least partly on screen can win.
    if (rect.bottom <= 0 || rect.top >= window.innerHeight) return;
    const distance = Math.abs(rect.top + rect.height / 2 - viewportCentre);
    if (distance < bestDistance) {
      bestDistance = distance;
      bestId = id;
    }
  });

  if (bestId !== centeredId) {
    centeredId = bestId;
    listeners.forEach((listener) => listener());
  }
}

function scheduleCompute() {
  if (!frame) frame = requestAnimationFrame(computeCentered);
}

export function registerProjectVideo(id: string, element: HTMLElement) {
  if (elements.size === 0) {
    window.addEventListener("scroll", scheduleCompute, { passive: true });
    window.addEventListener("resize", scheduleCompute);
  }
  elements.set(id, element);
  scheduleCompute();

  return () => {
    elements.delete(id);
    if (elements.size === 0) {
      window.removeEventListener("scroll", scheduleCompute);
      window.removeEventListener("resize", scheduleCompute);
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
    }
    scheduleCompute();
  };
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** True when this project's video is the one closest to the viewport centre. */
export function useIsCenteredProject(id: string) {
  return useSyncExternalStore(
    subscribe,
    () => centeredId === id,
    () => false,
  );
}
