// All project content lives here, in display order.
// Each project's media is found by its slug:
//   thumbnail  /public/projects/<slug>.webp  (frame 0 of the video, 1920x1080)
//   video      <slug>.mp4 in the R2 media bucket (see media.ts)
import type { ToolId } from "./tools";

export interface Project {
  slug: string;
  title: string;
  /** Short line next to the title, in the list and the details view. */
  tagline?: string;
  /** Shown only in the details view when the project video is clicked. */
  description?: string;
  /** Badges shown under the description. */
  tools?: ToolId[];
  isYcBacked?: boolean;
}

export const projects: Project[] = [
  {
    slug: "phonely",
    title: "Phonely",
    isYcBacked: true,
    // tagline: "AI phone agents",
    description:
      "I shipped comparison pages for competitors in one week, built on a CMS template so the marketing team could add the content themselves. I also implemented the homepage redesign from the design team's files.",
    tools: ["framer", "figma"],
  },
  {
    slug: "studioshot",
    title: "Studioshot",
    tagline: "AI headshot service",
    description:
      "I built the marketing site from a blank Framer project, working from their Figma designs. I set up the CMS and blog, localized the site into two languages and wrote custom code components. It grew to 23K monthly visitors. As the product evolved, I shipped a redesign on the live site and handled SEO and page speed.",
    tools: ["framer", "figma", "react"],
  },
  {
    slug: "figmaker",
    title: "Figmaker",
    tagline: "AI-made 3D figures from your photos",
    description:
      "Figmaker uses AI to turn people's photos into 3D figures and ships them out. I built the site from scratch in Framer from Figma designs, animated throughout. I optimized a Spline 3D model for the web and added custom code where Framer couldn't do something natively.",
    tools: ["framer", "figma", "spline", "react"],
  },
  {
    slug: "hireinc",
    title: "Hire.inc",
    tagline: "AI recruitment platform",
    description:
      "I implemented the site redesign end to end and built the animated components the team had been stuck on. I also set up the CMS blog pages, wrote custom code components where Framer needed them, and handled ongoing fixes as their Framer developer.",
    tools: ["framer", "figma", "react"],
  },
  {
    slug: "starpilot",
    title: "Starpilot",
    tagline: "Applied robotics lab",
    description:
      "I built the site from scratch in Framer from desktop-only Figma designs. The centrepiece is a pinned section that changes as you scroll, with the image, title and description animating together from one state to the next. I also designed and built the entire phone and tablet experience.",
    tools: ["framer", "figma", "react"],
  },
  {
    slug: "oka",
    title: "OKA",
    tagline: "AI-coded marketing applets for SEO",
    description:
      "OKA helps high-growth teams drive traffic with AI-coded applets, sites and lead magnets. I built their site from scratch in Framer, with animations, code components and code overrides. With no mobile designs to follow, I decided how every section and animation behaves on smaller screens.",
    tools: ["framer", "figma", "react"],
  },
  // Needs public/projects/seallynx.webp and seallynx.mp4 on R2 before enabling.
  // {
  //   slug: "seallynx",
  //   title: "Seal Lynx",
  //   tagline: "Design agency",
  //   description:
  //     "The agency's site was weighed down by very large images and other performance issues. I tracked them down and fixed them, raising its PageSpeed performance score from 52 to 92.",
  //   tools: ["framer"],
  // },
];

export const projectThumbnail = (slug: string) => `/projects/${slug}.webp`;
