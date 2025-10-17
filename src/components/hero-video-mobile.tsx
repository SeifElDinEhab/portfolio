export function HeroVideoMobile() {
  return (
    <div className="lg:hidden z-40 w-full aspect-[1.85] max-w-xl mx-auto rounded-xl overflow-hidden">
      <video
        className="w-full h-full object-cover"
        autoPlay
        loop
        muted
        playsInline
        src="https://uojfzbkqh6umldym.public.blob.vercel-storage.com/hero-video.mp4"
      />
    </div>
  );
}
