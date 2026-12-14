// Local, hand-written details layered on top of the CMS project data.
// Keyed by project title (case/punctuation-insensitive), so it works with
// whatever source the base project list comes from (Contentful today).
import type { ToolId } from "./tools";

export interface ProjectDetails {
  /** Short line next to the title, in the list and the details view. */
  tagline?: string;
  /** Shown only in the details view when the project video is clicked. */
  description?: string;
  /** Badges shown under the description. */
  tools?: ToolId[];
  /** Video file in the R2 media bucket; overrides the Contentful video. */
  video?: string;
  isYcBacked?: boolean;
  /** Pin to the top of the list. */
  featured?: boolean;
}

const projectDetails: Record<string, ProjectDetails> = {
  phonely: {
    video: "phonely.mp4",
    isYcBacked: true,
    featured: true,
    // tagline: "AI phone agents",
    description:
      "I shipped comparison pages for competitors in one week, built on a CMS template so the marketing team could add the content themselves. I also implemented the homepage redesign from the design team's files.",
    tools: ["framer", "figma"],
  },
  studioshot: {
    video: "studioshot.mp4",
    tagline: "AI headshot service",
    description:
      "I built the marketing site from a blank Framer project, working from their Figma designs. I set up the CMS and blog, localized the site into two languages and wrote custom code components. It grew to 23K monthly visitors. As the product evolved, I shipped a redesign on the live site and handled SEO and page speed.",
    tools: ["framer", "figma", "react"],
  },
  hireinc: {
    video: "hireinc.mp4",
    tagline: "AI recruitment platform",
    description:
      "I implemented the site redesign end to end and built the animated components the team had been stuck on. I also set up the CMS blog pages, wrote custom code components where Framer needed them, and handled ongoing fixes as their Framer developer.",
    tools: ["framer", "figma", "react"],
  },
  figmaker: {
    video: "figmaker.mp4",
    tagline: "AI-made 3D figures from your photos",
    description:
      "Figmaker uses AI to turn people's photos into 3D figures and ships them out. I built the site from scratch in Framer from Figma designs, animated throughout. I optimized a Spline 3D model for the web and added custom code where Framer couldn't do something natively.",
    tools: ["framer", "figma", "spline", "react"],
  },
  starpilot: {
    video: "starpilot.mp4",
    tagline: "Applied robotics lab",
    description:
      "I built the site from scratch in Framer from desktop-only Figma designs. The centrepiece is a pinned section that changes as you scroll, with the image, title and description animating together from one state to the next. I also designed and built the entire phone and tablet experience.",
    tools: ["framer", "figma", "react"],
  },
  oka: {
    video: "oka.mp4",
    tagline: "AI-coded marketing applets for SEO",
    description:
      "OKA helps high-growth teams drive traffic with AI-coded applets, sites and lead magnets. I built their site from scratch in Framer, with animations, code components and code overrides. With no mobile designs to follow, I decided how every section and animation behaves on smaller screens.",
    tools: ["framer", "figma", "react"],
  },
  seallynx: {
    tagline: "Design agency",
    description:
      "The agency's site was weighed down by very large images and other performance issues. I tracked them down and fixed them, raising its PageSpeed performance score from 52 to 92.",
    tools: ["framer"],
  },
};

function toKey(title: string) {
  return title.toLowerCase().replace(/[^a-z0-9]/g, "");
}

export function getProjectDetails(title: string): ProjectDetails {
  return projectDetails[toKey(title)] ?? {};
}
