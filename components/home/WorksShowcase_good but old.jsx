"use client";

import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { motion } from "framer-motion";
import { Play, ArrowRight, ArrowLeft, RotateCcw } from "lucide-react";
import "swiper/css";

import ImageOrFallback from "@/components/ui/ImageOrFallback";
import { siteImages } from "@/lib/site-images";
import VideoModal from "@/components/shared/VideoModal";

/**
 * Manual-only slider (no autoplay, by design — see the conversation this
 * was built in). Prev/next/restart at the bottom drive it. Each slide's
 * right-hand image is a full-bleed photo that reveals title/description/
 * CTA on hover, over a darkening overlay.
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
  const [activeSlide, setActiveSlide] = useState(0);

  const goPrev = () => swiperRef.current?.slidePrev();
  const goNext = () => swiperRef.current?.slideNext();
  const restart = () => swiperRef.current?.slideTo(0);

  return (
    <section className="relative py-20 overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="relative rounded-[36px] overflow-hidden bg-[#F5F2ED]">
          {/* Vertical WORKS label */}
          <div className="hidden xl:flex absolute left-6 top-1/2 -translate-y-1/2 z-30">
            <span className="text-[72px]
text-orange-100/60
left-8 font-black text-orange-100 rotate-180 [writing-mode:vertical-rl] select-none">
              WORKS
            </span>
          </div>

          <Swiper
            onSwiper={(swiper) => (swiperRef.current = swiper)}
            onSlideChange={(swiper) => setActiveSlide(swiper.activeIndex)}
            slidesPerView={1}
            speed={800}
            className="w-full"
          >
            {SLIDES.map((slide) => (
              <SwiperSlide key={slide.id}>
<div className="grid lg:grid-cols-[0.9fr_1.1fr] items-center gap-12 px-10 lg:px-16 py-12">                  {/* Left content */}
                 
                 
                  <motion.div
                    initial={{ opacity: 0, x: -60 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false }}
                    transition={{ duration: 0.8, delay: 0.15 }}
                  >
                    <button
                      onClick={() => setVideoOpen(true)}
                      aria-label="Play project video"
                      className="w-16 h-16 rounded-full bg-white shadow-xl flex items-center justify-center hover:scale-105 transition-all duration-300"
                    >
                      <Play size={20} className="fill-black ml-1" />
                    </button>

                    <p className="mt-10 uppercase tracking-[0.28em] text-orange text-sm font-semibold">
                      {slide.tag}
                    </p>

                  <h2
  className="
    mt-5
    text-3xl
    lg:text-[46px]
    leading-[1.1]
    tracking-[-0.02em]
    font-black
  "
>
  {slide.title}
</h2>

                    <p className="mt-8 max-w-md leading-8 text-stone-500">
                      {slide.description}
                    </p>

                    <button className="group mt-10 inline-flex items-center gap-3 font-semibold text-black">
                      Show Project
                      <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-2" />
                    </button>
                  </motion.div>

                  {/* Right image, hover-reveal content */}
                  <motion.div



                    initial={{ opacity: 0, x: 70 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false }}
                    transition={{ duration: 0.8, delay: 0.25 }}
className="relative h-[350px] lg:h-[380px] max-w-[650px] w-full ml-auto rounded-[24px] overflow-hidden group shadow-xl"                >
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

           <div
  className="
    absolute inset-0
    bg-black/0
    transition-all
    duration-500
    group-hover:bg-black/55
"
/>

                <div className="absolute inset-0 z-20 flex items-end p-8">

  <div
    className="
      bg-white
      rounded-2xl
      p-7
      max-w-[380px]
      shadow-2xl

     opacity-0
translate-y-6
scale-95
transition-all
duration-500
ease-out
group-hover:opacity-100
group-hover:translate-y-0
group-hover:scale-100

    "
  >

    <span className="inline-block px-3 py-1 rounded-full bg-stone-100 text-xs tracking-widest font-semibold uppercase text-gray-700">
      {slide.tag}
    </span>

<h3 className="mt-5 text-3xl font-bold leading-tight text-black">
  {slide.title}
</h3>

    <div className="w-10 h-[3px] bg-orange rounded-full mt-4 mb-5" />

    <p className="text-gray-600 leading-7">
      {slide.description}
    </p>

    <button className="mt-6 inline-flex items-center gap-2 font-semibold text-black hover:text-orange">
      View Case Study
      <ArrowRight size={18} />
    </button>

  </div>

</div>


                  </motion.div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Slide indicator dots */}
          <div className="pb-8 flex justify-center gap-3">
            {SLIDES.map((_, index) => (
              <button
                key={index}
                onClick={() => swiperRef.current?.slideTo(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`h-2 rounded-full transition-all duration-500 ${
                  activeSlide === index ? "w-12 bg-orange" : "w-2 bg-stone-300 hover:bg-stone-500"
                }`}
              />
            ))}
          </div>


          {/* Decorative background blur circles */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-orange/5 blur-3xl" />
            <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-stone-200/30 blur-3xl" />
          </div>
        </div>

        {/* Navigation */}
       <div className="flex justify-end mt-6 gap-3">
          <button
            onClick={goPrev}
            aria-label="Previous slide"
            className="h-14 w-14 rounded-full border border-stone-300 flex items-center justify-center transition-all duration-300 hover:bg-black hover:text-white"
          >
            <ArrowLeft size={18} />
          </button>

          <button
            onClick={restart}
            className="px-7 h-14 rounded-full border border-stone-300 font-medium flex items-center gap-3 transition-all duration-300 hover:bg-orange hover:text-white hover:border-orange"
          >
            <RotateCcw size={16} />
            Restart
          </button>

          <button
            onClick={goNext}
            aria-label="Next slide"
            className="h-14 w-14 rounded-full bg-black text-white flex items-center justify-center transition-all duration-300 hover:bg-orange"
          >
            <ArrowRight size={18} />
          </button>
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
