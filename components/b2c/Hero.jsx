"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ImageOrFallback from "@/components/ui/ImageOrFallback";
import { siteImages } from "@/lib/site-images";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * B2C hero — same typography/button contract as the homepage hero, with
 * a lifestyle-photo collage (beauty / fashion / food / FMCG) and organic
 * floating circles on the right instead of the analytics-card treatment
 * used on /b2b. GSAP gives the collage a gentle scroll parallax.
 */
export default function Hero() {
  const sectionRef = useRef(null);
  const photoARef = useRef(null);
  const photoBRef = useRef(null);
  const photoCRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.to(photoARef.current, {
        yPercent: 10,
        ease: "none",
        scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "bottom top", scrub: 0.6 },
      });
      gsap.to(photoBRef.current, {
        yPercent: -12,
        ease: "none",
        scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "bottom top", scrub: 0.6 },
      });
      gsap.to(photoCRef.current, {
        yPercent: 16,
        ease: "none",
        scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "bottom top", scrub: 0.6 },
      });

      gsap.to(photoARef.current, { y: "+=8", duration: 3, ease: "sine.inOut", yoyo: true, repeat: -1 });
      gsap.to(photoCRef.current, { y: "-=8", duration: 2.6, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 0.2 });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="b2c-hero" className="relative pt-40 pb-24 md:pt-48 md:pb-32 overflow-hidden">
      {/* organic floating circles */}
      <div
        className="absolute top-10 left-[6%] w-40 h-40 rounded-full opacity-60 pointer-events-none"
        style={{ background: "radial-gradient(circle at 32% 28%, #FFC57A, #FF9600 55%, #E35800 85%)" }}
      />
      <div className="absolute bottom-16 left-[18%] w-10 h-10 rounded-full bg-orange/70 pointer-events-none" />
      <div className="absolute top-1/2 -right-16 w-72 h-72 rounded-full blur-3xl opacity-30 pointer-events-none"
        style={{ background: "radial-gradient(circle, var(--color-orange-soft), transparent 70%)" }}
      />

      <div className="relative max-w-[1600px] mx-auto px-6 md:px-14 grid md:grid-cols-[48%_52%] gap-14 items-center">
        <div>
          <div className="eyebrow mb-4">B2C Storytelling &amp; Brand Building</div>
          <h1 className="font-headline font-extrabold text-[2.5rem] leading-[1.1] md:text-[3.4rem] md:leading-[1.1] tracking-tight">
            We create <span className="text-orange">brands people love.</span>
          </h1>
          <p className="mt-7 text-stone text-[15.5px] leading-relaxed max-w-md">
            From strategy to storytelling, design to campaigns — we build
            brands that connect, inspire, and grow people's everyday lives.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a href="#contact" className="btn-primary pl-1.5 pr-6 py-1.5">
              <span className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
                <ArrowUpRight size={16} />
              </span>
              Talk to Our B2C Team
            </a>
            <a href="/portfolio" className="btn-secondary pl-1.5 pr-6 py-1.5">
              <span className="w-9 h-9 rounded-full bg-[#D9D9D9] flex items-center justify-center">
                <ArrowRight size={15} />
              </span>
              View Our Work
            </a>
          </div>
        </div>

        {/* lifestyle collage */}
        <div className="relative h-[420px] md:h-[540px]">
          <div
            ref={photoARef}
            className="absolute top-0 left-[8%] w-[54%] h-[58%] rounded-3xl overflow-hidden shadow-2xl ring-4 ring-white/60"
          >
            <ImageOrFallback
              src={siteImages.b2c?.heroPhotoBeauty}
              alt="Beauty and lifestyle brand photography"
              className="object-cover"
              fallback={<div className="absolute inset-0" style={{ background: "linear-gradient(135deg,#FFE7D2,#FF9600)" }} />}
            />
          </div>
          <div
            ref={photoBRef}
            className="absolute top-[6%] right-0 w-[42%] h-[38%] rounded-3xl overflow-hidden shadow-2xl ring-4 ring-white/60"
          >
            <ImageOrFallback
              src={siteImages.b2c?.heroPhotoFashion}
              alt="Fashion brand photography"
              className="object-cover"
              fallback={<div className="absolute inset-0" style={{ background: "linear-gradient(135deg,#241E1A,#4B4239)" }} />}
            />
          </div>
          <div
            ref={photoCRef}
            className="absolute bottom-0 left-0 w-[46%] h-[36%] rounded-3xl overflow-hidden shadow-2xl ring-4 ring-white/60"
          >
            <ImageOrFallback
              src={siteImages.b2c?.heroPhotoFood}
              alt="Food and FMCG brand photography"
              className="object-cover"
              fallback={<div className="absolute inset-0" style={{ background: "linear-gradient(135deg,#FF4D2E,#FF9600)" }} />}
            />
          </div>
          <div className="absolute bottom-[4%] right-[6%] w-[36%] h-[40%] rounded-3xl overflow-hidden shadow-2xl ring-4 ring-white/60">
            <ImageOrFallback
              src={siteImages.b2c?.heroPhotoConsumer}
              alt="Consumer product photography"
              className="object-cover"
              fallback={<div className="absolute inset-0" style={{ background: "linear-gradient(135deg,#E8DFD3,#C9B896)" }} />}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
