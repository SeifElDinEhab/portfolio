# seifelzeiny.com

My portfolio site: a single page where each project is a short video that expands in place.

**Live:** [seifelzeiny.com](https://www.seifelzeiny.com)

<!-- Add a short GIF of a project opening here, e.g. ![Opening a project](docs/demo.gif) -->

## Stack

- [Next.js](https://nextjs.org) (App Router), React, TypeScript
- [Tailwind CSS](https://tailwindcss.com)
- [Motion](https://motion.dev) for animations
- Cloudflare R2 for video hosting, Vercel for the site
- Vercel Analytics, Speed Insights and Google Tag Manager

## How the projects work

Each project shows a thumbnail. Clicking it scales the video up in place, scrolls the page so it's centred, and shows the description and tools underneath. Scrolling, pressing Escape or resizing the window shrinks it back.

Details that keep it fast and smooth:

- **Videos load on intent.** A project's `<video>` is only created once someone hovers over it (for 150 ms), taps it or focuses it with the keyboard. Nothing downloads on page load.
- **One video plays at a time.** Closing a project pauses its video on the current frame, and reopening resumes from there.
- **Blur after movement.** The backdrop blur fades in only after the scroll and scale animation have settled. Blurring a page that's still moving is expensive and made opening feel heavy.
- **Layout measured once.** The expanded size is calculated so the video and its details fit the viewport, with the DOM reads batched to avoid repeated layout passes.
- **Videos on R2.** Project videos were re-encoded (33 MB → 23 MB in total) and are served from a Cloudflare R2 bucket on a custom domain. Thumbnails are frame 0 of each video, so there's no visual jump when playback starts.

## Project structure

```
src/
├── app/            layout, page, global styles
├── components/     hero, projects, services, footer, …
└── data/
    ├── projects.ts all project content, in display order
    ├── media.ts    R2 media URLs
    ├── tools.ts    tool badges
    └── info.ts     role and availability date
public/
└── projects/       thumbnails (<slug>.webp)
```

### Adding a project

1. Add an entry to `src/data/projects.ts` with a new `slug`.
2. Put the thumbnail at `public/projects/<slug>.webp` (frame 0 of the video, 1920×1080).
3. Upload `<slug>.mp4` to the R2 bucket. If you replace a video, upload it under a new name so cached copies never serve the old one.

## Running locally

```bash
pnpm install
pnpm dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Contact

[contact@seifelzeiny.com](mailto:contact@seifelzeiny.com) · [LinkedIn](https://www.linkedin.com/in/seif-eldin/)
