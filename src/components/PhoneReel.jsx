import { useEffect, useRef, useState } from "react";

import { useLanguage } from "../utils/i18n";

const HeartIcon = () => (
  <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
    <path d="M12 20.5s-7.5-4.6-9.3-9.2C1.5 8 3.6 4.5 7.2 4.5c2 0 3.6 1.1 4.8 2.8 1.2-1.7 2.8-2.8 4.8-2.8 3.6 0 5.7 3.5 4.5 6.8-1.8 4.6-9.3 9.2-9.3 9.2Z" />
  </svg>
);

const CommentIcon = () => (
  <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
    <path d="M20.5 12a8.5 8.5 0 0 1-12.4 7.5L3.5 20.5l1-4.4A8.5 8.5 0 1 1 20.5 12Z" />
  </svg>
);

const SendIcon = () => (
  <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
    <path d="M21.5 3 10 14.5M21.5 3l-7 18-4.5-6.5L3.5 10l18-7Z" />
  </svg>
);

// A phone that plays vertical clips one after another, like a social media reel.
// Tap the right side to skip ahead, the left side to go back.
const PhoneReel = ({
  videos,
  sizeClass = "h-[min(64dvh,620px)] sm:h-[min(70dvh,640px)]",
  className = "",
}) => {
  const { t } = useLanguage();
  const [index, setIndex] = useState(0);
  const [isReady, setIsReady] = useState(false);

  const videoRef = useRef(null);
  const progressRef = useRef(null);
  const screenRef = useRef(null);

  const goTo = (next) => {
    setIsReady(false);
    setIndex((next + videos.length) % videos.length);
  };

  // Drive the active progress bar from the video's playback position
  useEffect(() => {
    let frame;
    const tick = () => {
      const video = videoRef.current;
      if (video && progressRef.current && video.duration) {
        progressRef.current.style.transform = `scaleX(${video.currentTime / video.duration})`;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [index]);

  // Play only while the phone is on screen
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      const video = videoRef.current;
      if (!video) return;
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    observer.observe(screenRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`relative aspect-[9/17.5] ${sizeClass} rounded-[2.6rem] bg-black p-2 shadow-[0_30px_80px_-20px_rgba(164,228,0,0.35)] ring-1 ring-white/15 sm:p-2.5 ${className}`}
    >
      {/* Side buttons */}
      <span aria-hidden="true" className="absolute left-[-3px] top-24 h-8 w-[3px] rounded-l bg-neutral-700" />
      <span aria-hidden="true" className="absolute left-[-3px] top-36 h-14 w-[3px] rounded-l bg-neutral-700" />
      <span aria-hidden="true" className="absolute right-[-3px] top-32 h-20 w-[3px] rounded-r bg-neutral-700" />

      <div
        ref={screenRef}
        dir="ltr"
        role="region"
        aria-roledescription="carousel"
        aria-label={t("reel.label")}
        className="relative size-full overflow-hidden rounded-[2.1rem] bg-navy-950"
      >
        <video
          ref={videoRef}
          key={videos[index]}
          src={videos[index]}
          muted
          playsInline
          preload="auto"
          onLoadedData={(event) => {
            setIsReady(true);
            // Start right away if the phone is already on screen
            const { top, bottom } = event.currentTarget.getBoundingClientRect();
            if (bottom > 0 && top < window.innerHeight) event.currentTarget.play().catch(() => {});
          }}
          onEnded={() => goTo(index + 1)}
          className={`absolute inset-0 size-full object-cover transition-opacity duration-500 ${
            isReady ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Loads the next clip in the background so the switch is instant */}
        <video
          aria-hidden="true"
          src={videos[(index + 1) % videos.length]}
          muted
          preload="auto"
          className="hidden"
        />

        {!isReady && (
          <div className="flex-center absolute inset-0">
            <span className="size-8 animate-spin rounded-full border-2 border-lime-300/30 border-t-lime-300" />
          </div>
        )}

        {/* Dynamic island */}
        <span aria-hidden="true" className="absolute left-1/2 top-2 z-20 h-5 w-20 -translate-x-1/2 rounded-full bg-black sm:h-6 sm:w-24" />

        {/* Reel progress bars */}
        <div className="absolute inset-x-3 top-9 z-20 flex gap-1 sm:top-10">
          {videos.map((src, i) => (
            <span key={`${src}-${i === index}`} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/30">
              <span
                ref={i === index ? progressRef : null}
                className="block h-full origin-left rounded-full bg-white"
                style={{ transform: `scaleX(${i < index ? 1 : 0})` }}
              />
            </span>
          ))}
        </div>

        <button
          type="button"
          aria-label={t("reel.previous")}
          onClick={() => goTo(index - 1)}
          className="absolute inset-y-0 left-0 z-10 w-1/3"
        />
        <button
          type="button"
          aria-label={t("reel.next")}
          onClick={() => goTo(index + 1)}
          className="absolute inset-y-0 right-0 z-10 w-2/3"
        />

        {/* Reel overlay: account and actions (decorative) */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/70 via-black/20 to-transparent px-4 pb-6 pt-24 text-white">
          <div className="flex items-end justify-between gap-3">
            <div className="flex items-center gap-2">
              <img src="/img/logo-rins.png" alt="" className="size-8 rounded-full ring-2 ring-white/80" />
              <span className="font-general text-sm font-bold">rins</span>
              <span className="rounded-md border border-white/70 px-2 py-0.5 text-[11px] font-semibold">
                {t("reel.follow")}
              </span>
            </div>
            <div className="flex flex-col items-center gap-4">
              <HeartIcon />
              <CommentIcon />
              <SendIcon />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhoneReel;
