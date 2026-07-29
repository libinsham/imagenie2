"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ImageOrFallback from "@/components/ui/ImageOrFallback";
import { siteImages } from "@/lib/site-images";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * B2B hero — same grid/typography contract as the homepage HeroSlider
 * (font-headline extrabold display type, btn-primary, orange accent word)
 * with a right-side floating-card illustration instead of the swiper.
 * GSAP drives a soft scroll parallax on the photo + cards; the counter
 * animates a stat up from 0 once it scrolls into view.
 */
export default function Hero() {
  const photoRef = useRef(null);
  const cardARef = useRef(null);
  const cardBRef = useRef(null);
  const counterRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.to(photoRef.current, {
        yPercent: 8,
        ease: "none",
        scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "bottom top", scrub: 0.6 },
      });
      gsap.to(cardARef.current, {
        yPercent: -14,
        ease: "none",
        scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "bottom top", scrub: 0.6 },
      });
      gsap.to(cardBRef.current, {
        yPercent: 18,
        ease: "none",
        scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "bottom top", scrub: 0.6 },
      });

      // floating idle motion on the cards
      gsap.to(cardARef.current, { y: "+=10", duration: 2.6, ease: "sine.inOut", yoyo: true, repeat: -1 });
      gsap.to(cardBRef.current, { y: "-=10", duration: 3.1, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 0.3 });

      // counter
      const counterObj = { val: 0 };
      gsap.to(counterObj, {
        val: 63,
        duration: 1.6,
        ease: "power2.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 70%", once: true },
        onUpdate: () => {
          if (counterRef.current) counterRef.current.textContent = `+${Math.round(counterObj.val)}%`;
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="b2b-hero" className="relative pt-40 pb-24 md:pt-48 md:pb-32 overflow-hidden">
      {/* ambient orange gradients */}
      <div
        className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full blur-3xl opacity-40 pointer-events-none"
        style={{ background: "radial-gradient(circle, var(--color-orange-soft), transparent 70%)" }}
      />
      <div
        className="absolute top-1/3 -right-32 w-[520px] h-[520px] rounded-full blur-3xl opacity-30 pointer-events-none"
        style={{ background: "radial-gradient(circle, var(--color-orange), transparent 70%)" }}
      />

      <div className="relative max-w-[1600px] mx-auto px-6 md:px-14 grid md:grid-cols-[48%_52%] gap-14 items-center">
        <div>
          <div className="eyebrow mb-4">B2B Storytelling &amp; GTM Support</div>
          <h1 className="font-headline font-extrabold text-[2.5rem] leading-[1.1] md:text-[3.4rem] md:leading-[1.1] tracking-tight">
            Strategic storytelling for <span className="text-orange">complex B2B</span> products and services.
          </h1>
          <p className="mt-7 text-stone text-[15.5px] leading-relaxed max-w-md">
            We turn GTM strategy into clear narratives, content, and design
            that help decision-makers understand, trust, and buy.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a href="#contact" className="btn-primary pl-1.5 pr-6 py-1.5">
              <span className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
                <ArrowUpRight size={16} />
              </span>
              Talk to Our B2B Team
            </a>
          </div>
        </div>

        <div className="relative h-[400px] md:h-[520px]">
          <div ref={photoRef} className="absolute inset-0 rounded-3xl overflow-hidden shadow-2xl">
            <ImageOrFallback
              src={siteImages.b2b?.heroPhoto}
              alt="Enterprise B2B strategy meeting"
              className="object-cover"
              fallback={
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(135deg,#241E1A,#0F0D0C 60%,#4B4239)" }}
                />
              }
            />
            {/* glass overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <div className="absolute inset-0 backdrop-blur-[1px] bg-orange/5" />
          </div>

          {/* floating analytics card A */}
          <div
            ref={cardARef}
            className="absolute top-[8%] left-[-4%] md:left-[-8%] w-52 bg-white/90 backdrop-blur-md rounded-2xl p-4 shadow-2xl border border-white/40 z-10"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-[9px] tracking-widest text-stone">DEAL VELOCITY</span>
              <span className="w-2 h-2 rounded-full bg-orange" />
            </div>
            <div ref={counterRef} className="font-headline font-bold text-2xl text-ink">+0%</div>
            <div className="text-[11px] text-stone mt-1">faster sales cycles</div>
          </div>

          {/* floating analytics card B */}
          <div
            ref={cardBRef}
            className="absolute bottom-[10%] right-[-4%] md:right-[-8%] w-56 bg-ink/90 backdrop-blur-md text-white rounded-2xl p-4 shadow-2xl z-10"
          >
            <div className="text-[9px] tracking-widest text-white/45 mb-3">MESSAGE CLARITY SCORE</div>
            <div className="flex items-end gap-1 h-9 mb-2">
              {[6, 10, 8, 14, 18, 12].map((h, i) => (
                <span
                  key={i}
                  className={`w-2 rounded-sm ${i === 4 ? "bg-orange" : "bg-white/25"}`}
                  style={{ height: `${h * 2}px` }}
                />
              ))}
            </div>
            <div className="text-[11px] text-white/60">Consistent across every team</div>
          </div>
        </div>
      </div>
    </section>
  );
}
