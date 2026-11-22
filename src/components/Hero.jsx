import Button from "./Button";
import { useLanguage } from "../utils/i18n";

// The landing photo (694 × 868). On phones it is shown whole, full width above the text.
// On desktop it fills the left half from the menu bar down, with a curved inner edge,
// cropping a little top or bottom when the window is wider than the photo.
const HERO_IMAGE = "/img/hero-pocket.jpg";

const Hero = () => {
  const { t } = useLanguage();

  return (
    <section
      id="home"
      className="relative flex w-screen flex-col overflow-hidden bg-navy-900 pt-24 lg:h-dvh lg:min-h-[640px] lg:flex-row"
    >
      {/* Kept for screen readers and search engines; not shown on screen */}
      <h1 className="sr-only">{t("hero.heading").replace(/<[^>]+>/g, "")}</h1>

      <div className="relative aspect-[694/868] w-full shrink-0 overflow-hidden lg:aspect-auto lg:h-full lg:w-1/2 lg:[clip-path:ellipse(100%_130%_at_0%_50%)] lg:rtl:[clip-path:ellipse(100%_130%_at_100%_50%)]">
        <img
          src={HERO_IMAGE}
          alt={t("hero.alt")}
          width={694}
          height={868}
          className="size-full object-cover object-[50%_55%]"
        />
      </div>

      <div className="flex flex-1 flex-col items-center justify-center px-6 py-12 text-center lg:px-12 lg:py-0">
        <h2 className="max-w-xl font-zentry text-3xl font-black uppercase leading-[1.1] text-white md:text-4xl xl:text-5xl rtl:leading-[1.4]">
          {t("hero.title")}
        </h2>
        <Button
          title={t("hero.button")}
          href="/products"
          containerClass="mt-8 !px-10 !py-4 md:mt-10"
        />
      </div>
    </section>
  );
};

export default Hero;
