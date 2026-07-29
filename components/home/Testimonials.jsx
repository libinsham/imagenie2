"use client";

import { useState } from "react";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { motion } from "framer-motion";

import ImageOrFallback from "@/components/ui/ImageOrFallback";
import ScrollReveal from "@/components/shared/ScrollReveal";
import { siteImages } from "@/lib/site-images";

const TESTIMONIALS = [
  {
    quote: [
      "Imagenie became our ",
      { text: "go-to partner", accent: true },
      " for anything that needed to be both ",
      { text: "strategic and beautifully presented.", bold: true },
    ],
    name: "Head of Marketing",
    company: "B2B SaaS Company",
    initials: "AM",
    imageKey: "headOfMarketing",
    shape: "blob",
  },
  {
    quote: [
      "They understood our GTM faster than most internal hires, and turned it into ",
      { text: "content our sales team actually uses.", bold: true },
    ],
    name: "VP Sales",
    company: "Tech Services Firm",
    initials: "RK",
    imageKey: "vpSales",
    shape: "bubble",
  },
  {
    quote: [
      "From packaging to digital, they gave our brand a ",
      { text: "consistent, premium presence.", bold: true },
    ],
    name: "Founder",
    company: "D2C Wellness Brand",
    initials: "SL",
    imageKey: "founder",
    shape: "hex",
  },
];

const SHAPE_CLASS = {
  blob: "rounded-[2.5rem] rounded-bl-lg",
  bubble: "rounded-[3rem]",
  hex: "rounded-[3rem] rounded-br-lg",
};

function QuoteCard({ item, active }) {
  return (
    <motion.div

animate={{
  scale: active ? 1 : 0.88,
  opacity: active ? 1 : 0.38,
  y: active ? 0 : 18,
}}
transition={{
  duration: 0.7,
  ease: "easeInOut",
}}
      className="relative flex justify-center"
    >
      <div
        className={`relative transition-all duration-500 ${
          active ? "w-full" : "w-[75%]"
        }`}
      >
        <div
  className={`testimonial-card
  relative
  bg-surface
  border
  border-line
  ${
    active
      ? "ring-1 ring-orange/10"
      : ""
  }
  p-8
  pt-10
  ${SHAPE_CLASS[item.shape]}`}
>
          <Quote
            size={28}
            className="text-orange fill-orange/20 mx-auto mb-4"
          />

          <p className="text-center text-[15px] leading-8 text-ink/90">
            {item.quote.map((part, i) =>
              typeof part === "string" ? (
                <span key={i}>{part}</span>
              ) : (
                <span
                  key={i}
                  className={
                    part.accent
                      ? "text-orange font-semibold"
                      : "font-semibold"
                  }
                >
                  {part.text}
                </span>
              )
            )}
          </p>

          <span
            className="
            absolute
            -bottom-3
            left-1/2
            -translate-x-1/2
            w-5
            h-5
            bg-surface
            border-b
            border-r
            border-line
            rotate-45
          "
          />
        </div>

        <div className="flex items-center justify-center gap-3 mt-8">
          <div
            className={`relative rounded-full overflow-hidden transition-all duration-500 ${
              active
? "w-16 h-16 shadow-lg"
: "w-12 h-12"
            }`}
          >
            <ImageOrFallback
              src={siteImages.testimonials[item.imageKey]}
              alt={item.name}
              className="object-cover"
              fallback={
                <span className="w-full h-full bg-orange-pale text-orange font-bold flex items-center justify-center">
                  {item.initials}
                </span>
              }
            />
          </div>

          <div>
            <h4
              className={`font-semibold ${
                active
                  ? "text-[15px]"
                  : "text-[13px]"
              } text-orange`}
            >
              {item.name}
            </h4>

            <p className="text-stone text-sm">
              {item.company}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="testimonial"
      className="relative py-20 md:py-28 overflow-hidden bg-gradient-to-b from-orange-pale/25 to-transparent"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">

        {/* Header */}

        <div className="flex items-center gap-3 mb-4">
          <span className="w-7 h-7 rounded-md bg-orange text-white text-xs font-bold flex items-center justify-center">
            7
          </span>

          <span className="eyebrow">
            What Clients Say
          </span>

          <span className="flex-1 h-px bg-line" />
        </div>

        <h2 className="font-headline font-extrabold text-3xl md:text-5xl text-center mb-12">
          Testimonials
        </h2>

        <ScrollReveal>

          <Swiper
            modules={[
              Navigation,
              Pagination,
              Autoplay,
            ]}

            loop={true}

            centeredSlides={true}

            slidesPerView={2.2}

            spaceBetween={20}

            speed={800}

            autoplay={{
              delay: 5500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}

            pagination={{
              clickable: true,
            }}

            navigation={{
              nextEl: ".testimonial-next",
              prevEl: ".testimonial-prev",
            }}

            breakpoints={{
              768: {
                slidesPerView: 2.2,
                spaceBetween: 25,
              },

              1024: {
                slidesPerView: 2.6,
                spaceBetween: 40,
              },

              1280: {
                slidesPerView: 2.2,
                spaceBetween: 30,
              },
            }}

            onSlideChange={(swiper) =>
              setActiveIndex(swiper.realIndex)
            }

            className="!overflow-visible"
          >
            {TESTIMONIALS.map((item, index) => (
             
             
             <SwiperSlide
  key={item.name}
  className="py-6"
>
  {({ isActive }) => (
    <QuoteCard
      item={item}
      active={isActive}
    />
  )}
</SwiperSlide>

            ))}
          </Swiper>

        </ScrollReveal>

        {/* Navigation */}

        <div className="flex justify-center items-center gap-5 mt-3">

          <button
            className="
              testimonial-prev
              w-12
              h-12
              rounded-full
              border
              border-line
              bg-white
              hover:bg-orange
              hover:text-white
              transition-all
              duration-300
              shadow-sm
            "
          >
            <ChevronLeft
              size={18}
              className="mx-auto"
            />
          </button>

          <button
            className="
              testimonial-next
              w-12
              h-12
              rounded-full
              border
              border-line
              bg-white
              hover:bg-orange
              hover:text-white
              transition-all
              duration-300
              shadow-sm
            "
          >
            <ChevronRight
              size={18}
              className="mx-auto"
            />
          </button>

        </div>

      </div>
    </section>
  );
}