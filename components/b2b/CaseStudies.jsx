"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import ImageOrFallback from "@/components/ui/ImageOrFallback";
import { siteImages } from "@/lib/site-images";

const CASE_STUDIES = [
  {
    client: "Global SaaS Platform",
    category: "GTM Story",
    outcome: "Reframed GTM narrative and a complete sales deck system rolled out across 4 regions.",
    imageKey: "globalSaasPlatform",
    gradient: "linear-gradient(135deg,#2b2b2b,#5a5a5a)",
  },
  {
    client: "Tech Consulting Firm",
    category: "Thought Leadership",
    outcome: "A whitepaper series and report design that elevated their perceived expertise.",
    imageKey: "techConsultingFirm",
    gradient: "linear-gradient(135deg,#1a2a2a,#3a5a5a)",
  },
  {
    client: "RegTech Startup",
    category: "Brand & Experience",
    outcome: "From dense documentation to investor-ready and client-ready storytelling.",
    imageKey: "regtechStartup",
    gradient: "linear-gradient(135deg,#2a1a2a,#5a3a5a)",
  },
];

export default function CaseStudies() {
  return (
    <section className="py-24 md:py-32 bg-surface-2">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="max-w-xl mb-14">
          <div className="eyebrow mb-3">Case Studies</div>
          <h2 className="font-headline font-extrabold text-3xl md:text-[2.6rem] leading-[1.1]">
            Proof, not just <span className="text-orange">promises.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {CASE_STUDIES.map((cs, i) => (
            <motion.div
              key={cs.client}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
              className="group rounded-2xl overflow-hidden border border-line bg-surface"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-110">
                  <ImageOrFallback
                    src={siteImages.caseStudies?.[cs.imageKey]}
                    alt={cs.client}
                    className="object-cover"
                    fallback={<div className="absolute inset-0" style={{ background: cs.gradient }} />}
                  />
                </div>
                <span className="absolute top-4 left-4 text-[10.5px] font-semibold text-white bg-black/50 backdrop-blur-sm rounded-full px-3 py-1.5">
                  {cs.category}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-headline font-bold text-base mb-2">{cs.client}</h3>
                <p className="text-stone text-[13.5px] leading-relaxed mb-4">{cs.outcome}</p>
                <a href="/portfolio" className="inline-flex items-center gap-1.5 text-sm font-medium hover:text-orange transition-colors">
                  Read full case study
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
