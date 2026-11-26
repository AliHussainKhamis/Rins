import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";
import { useRef } from "react";

import PhoneReel from "./PhoneReel";

gsap.registerPlugin(ScrollTrigger);

// Reel clips in play order (vertical 9:16 videos fit the phone screen best)
const REEL_VIDEOS = [
  "videos/Video_1.mp4",
  "videos/Video_2.mp4",
  "videos/english-story.mp4",
];

const About = () => {
  const sectionRef = useRef(null);

  // The phone rises into place once as they come into view; nothing is pinned
  useGSAP(
    () => {
      const reveal = { trigger: ".about-reel", start: "top 80%", once: true };
      gsap.from(".about-phone", { y: 80, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: reveal });
    },
    { scope: sectionRef }
  );

  return (
    <div id="about" ref={sectionRef} className="relative w-screen overflow-hidden">
      <div className="about-reel relative flex justify-center px-4 py-12 md:pt-16">
        {/* Soft brand glow behind the phone */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 size-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(164,228,0,0.16),transparent_60%)]"
        />

        <div className="about-phone relative">
          <PhoneReel
            videos={REEL_VIDEOS}
            sizeClass="h-[min(74dvh,640px)] md:h-[min(82dvh,780px)]"
          />
        </div>
      </div>

      <span className="mx-auto mb-12 mt-4 block h-0.5 w-full max-w-xl bg-gradient-to-r from-transparent via-lime-300 to-transparent" />
    </div>
  );
};

export default About;
