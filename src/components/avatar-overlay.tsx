// Blink and glasses-glint overlay for the pixel-art avatar (/me.webp).
// Drawn in the avatar's own 144x144 pixel space, so it scales with the image.
// Timing lives in globals.css (.avatar-lids, .avatar-glint): one 7s loop,
// with the glint early and the blinks later so they never overlap.
export function AvatarOverlay({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 144 144"
      className={`pointer-events-none ${className}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <defs>
        <clipPath id="avatar-lens">
          <rect x="47" y="58" width="16" height="19" />
          <rect x="80" y="58" width="16" height="19" />
        </clipPath>
      </defs>
      <g className="avatar-lids">
        <rect x="49" y="61" width="11" height="6" fill="#d99a64" />
        <rect x="80" y="61" width="12" height="6" fill="#d7955e" />
        <rect x="50" y="64" width="9" height="2" fill="#5a2e1a" />
        <rect x="81" y="64" width="10" height="2" fill="#5a2e1a" />
      </g>
      <g clipPath="url(#avatar-lens)">
        <g className="avatar-glint" fill="#ffffff">
          <polygon points="0,77 4,77 15,58 11,58" opacity=".55" />
          <polygon points="6,77 7.5,77 18.5,58 17,58" opacity=".4" />
        </g>
      </g>
    </svg>
  );
}
