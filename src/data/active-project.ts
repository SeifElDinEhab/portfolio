// Tiny shared store: which project (if any) is expanded right now.
// Lets every other video on the page pause while one project is open.
import { useSyncExternalStore } from "react";

let activeProject: string | null = null;
const listeners = new Set<() => void>();

export function setActiveProject(id: string | null) {
  if (activeProject === id) return;
  activeProject = id;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

const getSnapshot = () => activeProject;
export const getActiveProject = getSnapshot;
const getServerSnapshot = () => null;

export function useActiveProject() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
