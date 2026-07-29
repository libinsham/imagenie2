"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import ImageOrFallback from "@/components/ui/ImageOrFallback";
import { siteImages } from "@/lib/site-images";

const STORIES = [
  {
    client: "Open Secret",
    category: "FMCG",
    outcome: "Packaging and brand refresh that helped a clean-label snack brand stand out on shelf and online.",
    imageKey: "openSecret",
    gradient: "linear-gradient(135deg,#FFC9B0,#FF9F73)",
  },
  {
    client: "Plum",
    category: "Beauty",
    outcome: "Content and campaign system that grew everyday brand love beyond the product itself.",
    imageKey: "plum",
    gradient: "linear-gradient(135deg,#E8DFD3,#C9B896)",
  },
  {
    client: "Sleep Company",
    category: "Consumer Durables",
    outcome: "A digital experience and brand story that turned a commodity category into a lifestyle choice.",
    imageKey: "sleepCompany",
    gradient: "linear-gradient(135deg,#FF4D2E,#FF9600 60%,#FFD9A0)",
  },
  {
    client: "Bewakoof",
    category: "Fashion",
    outcome: "Always-on social and campaign creative that kept a fast-moving fashion brand culturally relevant.",
    imageKey: "bewakoof",
    gradient: "linear-gradient(135deg,#241E1A,#4B4239)",
  },
];

export default function SuccessStories() {
  return (
    <section className="py-24 md:py-32 bg-surface-2">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="max-w-xl mb-14">
          <div className="eyebrow mb-3">Consumer Success Stories</div>
          <h2 className="font-headline font-extrabold text-3xl md:text-[2.6rem] leading-[1.1]">
            Brands people <span className="text-orange">actually choose.</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {STORIES.map((s, i) => (
            <motion.div
              key={s.client}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" }}
              className="group rounded-2xl overflow-hidden border border-line bg-surface"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-110">
                  <ImageOrFallback
                    src={siteImages.b2c?.successStories?.[s.imageKey]}
                    alt={s.client}
                    className="object-cover"
                    fallback={<div className="absolute inset-0" style={{ background: s.gradient }} />}
                  />
                </div>
                <span className="absolute top-4 left-4 text-[10.5px] font-semibold text-white bg-black/50 backdrop-blur-sm rounded-full px-3 py-1.5">
                  {s.category}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-headline font-bold text-lg mb-2">{s.client}</h3>
                <p className="text-stone text-[13.5px] leading-relaxed mb-4">{s.outcome}</p>
                <a href="/portfolio" className="inline-flex items-center gap-1.5 text-sm font-medium hover:text-orange transition-colors">
                  See the work
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
