import HeroSlider from "./HeroSlider";

export default function Hero({ activeSlide, onSlideChange, onManualAdvance, swiperRef }) {
  return (
    <section id="hero" className="relative pt-40 pb-24 md:pt-48 md:pb-32 overflow-hidden">
      {/* Slide indicator: intentionally NOT fixed — it scrolls away with the
          hero, unlike the light/dark + scroll-to-top rail which stays sticky. */}
     

      <HeroSlider onSlideChange={onSlideChange} swiperRef={swiperRef} />
    </section>
  );
}
