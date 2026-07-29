"use client";

import { useRef, useState, useCallback } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { AnimatePresence, motion } from "framer-motion";
import { Play, ArrowRight, ArrowLeft, RotateCcw } from "lucide-react";
import "swiper/css";

import ImageOrFallback from "@/components/ui/ImageOrFallback";
import { siteImages } from "@/lib/site-images";
import VideoModal from "@/components/shared/VideoModal";

/**
 * Manual-only slider (no autoplay, by design).
 *
 * Behavior:
 * - Only the RIGHT image slides horizontally (driven by Swiper, loop mode).
 * - The LEFT content never moves horizontally — it fades out/in via
 *   Framer Motion's AnimatePresence whenever the active slide changes.
 * - Loop mode means the deck rotates continuously: 1→2→3→4→5→1... and
 *   5←4←3←2←1←5... on Previous. Restart always returns to slide 1.
 * - Navigation (dots, prev, restart, next) lives inside the rounded card,
 *   bottom-right.
 */
const SLIDES = [
  {
    id: 1,
    tag: "Strategy, UI/UX",
    title: "Go-To-Market Strategy",
    description:
      "A global brand entrusted us with a unique challenge: crafting an internal platform that communicates its story across every employee touchpoint.",
    imageKey: "slide1",
  },
  {
    id: 2,
    tag: "Creative Design",
    title: "Creative Intelligence",
    description:
      "Premium brand systems, digital products and customer experiences built for ambitious companies.",
    imageKey: "slide2",
  },
  {
    id: 3,
    tag: "Brand Identity",
    title: "Northline Studio",
    description:
      "Complete branding, website and digital experience designed for modern businesses that demand clarity and impact.",
    imageKey: "slide3",
  },
  {
    id: 4,
    tag: "Brand Identity",
    title: "Northline Studio",
    description:
      "Complete branding, website and digital experience designed for modern businesses that demand clarity and impact.",
    imageKey: "slide4",
  },
  {
    id: 5,
    tag: "Brand Identity",
    title: "Northline Studio",
    description:
      "Complete branding, website and digital experience designed for modern businesses that demand clarity and impact.",
    imageKey: "slide5",
  },
];

export default function WorksShowcase() {
  const swiperRef = useRef(null);
  const [videoOpen, setVideoOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  // realIndex (not activeIndex) is the correct index to use with loop mode,
  // since Swiper clones slides internally to make the loop seamless.
  const handleSlideChange = useCallback((swiper) => {
    setActiveIndex(swiper.realIndex);
  }, []);

  const goPrev = () => swiperRef.current?.slidePrev();
  const goNext = () => swiperRef.current?.slideNext();
  const restart = () => swiperRef.current?.slideToLoop(0);
  const goTo = (index) => swiperRef.current?.slideToLoop(index);

  const activeSlide = SLIDES[activeIndex];

  return (
    <section className="relative py-20 overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="relative rounded-[36px] overflow-hidden bg-[#F5F2ED]">
          {/* Vertical WORKS label */}
          <div className="hidden xl:flex absolute left-6 top-1/2 -translate-y-1/2 z-30">
            <span
              className="
                text-[72px] text-orange-100/60 left-8 font-black
                text-orange-100 rotate-180 [writing-mode:vertical-rl] select-none
              "
            >
              WORKS
            </span>
          </div>

         <div className="grid lg:grid-cols-[1fr_0.85fr] items-center gap-16 px-10 lg:px-16 py-12">
            {/* Left content — fade only, no horizontal movement, Play button fixed */}
            <div className="relative">
              <button
                onClick={() => setVideoOpen(true)}
                aria-label="Play project video"
                className="w-16 h-16 rounded-full bg-white shadow-xl flex items-center justify-center hover:scale-105 transition-all duration-300"
              >
                <Play size={20} className="fill-black ml-1" />
              </button>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                >
                  <p className="mt-10 uppercase tracking-[0.28em] text-orange text-sm font-semibold">
                    {activeSlide.tag}
                  </p>

                  <h2 className="mt-5 text-3xl lg:text-[46px] leading-[1.1] tracking-[-0.02em] font-black">
                    {activeSlide.title}
                  </h2>

                  <p className="mt-8 max-w-md leading-8 text-stone-500">
                    {activeSlide.description}
                  </p>

                  <button className="group mt-10 inline-flex items-center gap-3 font-semibold text-black">
                    Show Project
                    <ArrowRight
                      size={18}
                      className="transition-transform duration-300 group-hover:translate-x-2"
                    />
                  </button>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right image — the ONLY element that slides */}
            <div className="relative w-full max-w-[500px] mx-auto lg:ml-auto">
              <Swiper
                onSwiper={(swiper) => (swiperRef.current = swiper)}
                onSlideChange={handleSlideChange}
                loop={true}
                slidesPerView={1}
                speed={800}
                className="w-full"
              >
                {SLIDES.map((slide) => (
                  <SwiperSlide key={slide.id}>
                    <div className="relative h-[260px] lg:h-[300px] w-full rounded-[20px] overflow-hidden group shadow-xl">
                      {/* ============================================================
                          🖼️  PHOTO GOES HERE
                          lib/site-images.js → worksShowcase.slide1/2/3.photoFront
                         ============================================================ */}
                      <ImageOrFallback
                        src={siteImages.worksShowcase[slide.imageKey]?.photoFront}
                        alt={slide.title}
                        className="absolute inset-0 object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                        fallback={
                          <div className="absolute inset-0 bg-gradient-to-br from-stone-300 to-stone-400" />
                        }
                      />

                      <div className="absolute inset-0 bg-black/0 transition-all duration-500 group-hover:bg-black/55" />

                      <div className="absolute inset-0 z-20 flex items-end p-8">
                        <div
                          className="
                            bg-white rounded-2xl p-5 max-w-[320px] shadow-2xl
                            opacity-0 translate-y-6 scale-95
                            transition-all duration-500 ease-out
                            group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100
                          "
                        >
                          <span className="inline-block px-3 py-1 rounded-full bg-stone-100 text-xs tracking-widest font-semibold uppercase text-gray-700">
                            {slide.tag}
                          </span>

                          <h3 className="mt-5 text-3xl font-bold leading-tight text-black">
                            {slide.title}
                          </h3>

                          <div className="w-10 h-[3px] bg-orange rounded-full mt-4 mb-5" />

                          <p className="text-gray-600 leading-7">{slide.description}</p>

                          <button className="mt-6 inline-flex items-center gap-2 font-semibold text-black hover:text-orange">
                            View Case Study
                            <ArrowRight size={18} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>

          {/* Controls — inside the rounded card, bottom-right */}
          <div className="relative z-30 flex flex-col items-end gap-4 px-10 lg:px-16 pb-10">
            <div className="flex items-center gap-3">
              {SLIDES.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goTo(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  className={`h-2 rounded-full transition-all duration-500 ${
                    activeIndex === index
                      ? "w-12 bg-orange"
                      : "w-2 bg-stone-300 hover:bg-stone-500"
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={goPrev}
                aria-label="Previous slide"
                className="h-10 w-10 rounded-full border border-stone-300 bg-white flex items-center 
                justify-center transition-all duration-300 hover:bg-black hover:text-white"
              >
                <ArrowLeft size={16} />
              </button>

             

              <button
                onClick={goNext}
                aria-label="Next slide"
                className="h-10 w-10 rounded-full bg-black text-white flex items-center 
                justify-center transition-all duration-300 hover:bg-orange"
              >
                <ArrowRight size={16} />
              </button>
            </div>
          </div>

          {/* Decorative background blur circles */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-orange/5 blur-3xl" />
            <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-stone-200/30 blur-3xl" />
          </div>
        </div>
      </div>

      {/* Video modal — no videoSrc passed, so it falls back to
          testimonialVideo.videoSrc (or the sample placeholder) by default.
          Add a dedicated worksShowcase.videoSrc key in site-images.js and
          pass it here if this section needs its own separate video. */}
      <VideoModal open={videoOpen} onClose={() => setVideoOpen(false)} />
    </section>
  );
}
