// Tools shown as small badges in a project's details view.
// Icons live in /public/tools. A badge shows just the name until its icon exists.

export const tools = {
  framer: { name: "Framer", icon: "/tools/framer.svg" },
  figma: { name: "Figma", icon: "/tools/figma.svg" },
  react: { name: "React", icon: "/tools/react.svg" },
  spline: { name: "Spline", icon: "/tools/spline.png" },
} as const;

export type ToolId = keyof typeof tools;
