import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";

import PhoneReel from "./PhoneReel";
import { useLanguage } from "../utils/i18n";

// Reel clips in play order (vertical 9:16 videos fit the phone screen best)
const REEL_VIDEOS = [
  "videos/Video_1.mp4",
  "videos/Video_2.mp4",
  "videos/english-story.mp4",
];

const Hero = () => {
  const { t } = useLanguage();
  const sectionRef = useRef(null);

  // The phone rises into place once when the page loads
  useGSAP(
    () => {
      gsap.from(".hero-phone", { y: 80, opacity: 0, duration: 1, delay: 0.2, ease: "power3.out" });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex w-screen flex-col items-center overflow-hidden bg-navy-700 px-4 pb-8 pt-28 text-center"
    >
      <h1 className="sr-only">
        {t("about.title").replace(/<br\s*\/?>/g, " ").replace(/<[^>]+>/g, "")}
      </h1>
      <p className="font-general text-base font-semibold uppercase tracking-[0.2em] text-lime-300 md:text-lg lg:text-xl">
        {t("about.eyebrow")}
      </p>

      <div className="relative mt-10 flex justify-center">
        {/* Soft brand glow behind the phone */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 size-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(164,228,0,0.16),transparent_60%)]"
        />
        <div className="hero-phone relative">
          <PhoneReel
            videos={REEL_VIDEOS}
            sizeClass="h-[min(74dvh,640px)] md:h-[min(82dvh,780px)]"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
