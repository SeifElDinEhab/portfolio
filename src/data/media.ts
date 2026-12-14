// Large media (videos) lives in the Cloudflare R2 bucket "portfolio-media",
// served and cached at this custom domain. Small assets stay in /public.
export const MEDIA_URL = "https://media.seifelzeiny.com";

/**
 * When a file's content changes, upload it under a new name (e.g. hero-v2.mp4)
 * instead of overwriting it, so cached copies never serve the old version.
 */
export function mediaUrl(file: string) {
  return `${MEDIA_URL}/${file}`;
}

export const heroVideo = mediaUrl("hero.mp4");
export const heroPoster = "/hero-poster.webp"; // frame 0 of the hero video
