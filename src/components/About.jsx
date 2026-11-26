import AnimatedTitle from "./AnimatedTitle";
import Button from "./Button";
import { useLanguage } from "../utils/i18n";

const About = () => {
  const { t } = useLanguage();

  return (
    <section id="about" className="relative flex w-screen flex-col items-center overflow-hidden px-4 pb-12 pt-12 text-center">
      <div className="w-full max-w-6xl">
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

      <span className="mx-auto mt-16 block h-0.5 w-full max-w-xl bg-gradient-to-r from-transparent via-lime-300 to-transparent" />
    </section>
  );
};

export default About;
