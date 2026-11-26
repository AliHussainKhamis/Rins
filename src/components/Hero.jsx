import AnimatedTitle from "./AnimatedTitle";
import Button from "./Button";
import { useLanguage } from "../utils/i18n";

const Hero = () => {
  const { t } = useLanguage();

  return (
    <section
      id="home"
      className="relative flex min-h-[70dvh] w-screen flex-col items-center justify-center overflow-hidden bg-navy-700 px-4 pb-16 pt-28 text-center"
    >
      <h1 className="sr-only">
        {t("about.title").replace(/<br\s*\/?>/g, " ").replace(/<[^>]+>/g, "")}
      </h1>
      <p className="font-general text-base font-semibold uppercase tracking-[0.2em] text-lime-300 md:text-lg lg:text-xl">
        {t("about.eyebrow")}
      </p>
      <div className="mt-8 w-full max-w-6xl">
        <AnimatedTitle
          title={t("about.title")}
          containerClass="!px-0 !text-[9vw] !text-white text-center sm:!text-7xl md:!text-[6rem]"
        />
      </div>
      <div className="mt-8">
        <Button
          title={t("hero.button")}
          href="/products"
          containerClass="!px-10 !py-4"
        />
      </div>
    </section>
  );
};

export default Hero;
