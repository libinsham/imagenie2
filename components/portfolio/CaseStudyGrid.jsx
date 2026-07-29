"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import ImageOrFallback from "@/components/ui/ImageOrFallback";
import { siteImages } from "@/lib/site-images";

const CASE_STUDIES = [
  { client: "Global SaaS Platform", categories: ["B2B", "Reports & Docs"], outcome: "Reframed GTM narrative and complete sales deck system across 4 regions.", imageKey: "globalSaasPlatform", gradient: "linear-gradient(135deg,#2b2b2b,#5a5a5a)" },
  { client: "Tech Consulting Firm", categories: ["B2B", "Reports & Docs"], outcome: "Whitepaper series and report design that elevated their perceived expertise.", imageKey: "techConsultingFirm", gradient: "linear-gradient(135deg,#1a2a2a,#3a5a5a)" },
  { client: "Regtech Startup", categories: ["B2B", "Reports & Docs"], outcome: "From dense documentation to investor-ready and client-ready storytelling.", imageKey: "regtechStartup", gradient: "linear-gradient(135deg,#2a1a2a,#5a3a5a)" },
  { client: "D2C Wellness Brand", categories: ["B2C", "Web & Digital"], outcome: "Full identity, packaging system and Shopify store, ready for paid and influencer marketing.", imageKey: "d2cWellnessBrand", gradient: "linear-gradient(135deg,#FFC9B0,#FF9F73)" },
  { client: "Hospitality Brand", categories: ["B2C", "Web & Digital"], outcome: "Visual refresh, website and content that moved direct bookings away from OTAs.", imageKey: "hospitalityBrand", gradient: "linear-gradient(135deg,#E8DFD3,#C9B896)" },
  { client: "Lifestyle Retailer", categories: ["B2C", "Web & Digital"], outcome: "Social-first creative system and campaigns that drove consistent online engagement.", imageKey: "lifestyleRetailer", gradient: "linear-gradient(135deg,#FF4D2E,#FF9600 60%,#FFD9A0)" },
];

const FILTERS = ["All", "B2B", "B2C", "Reports & Docs", "Web & Digital"];

export default function CaseStudyGrid() {
  const [active, setActive] = useState("All");
  const visible = active === "All" ? CASE_STUDIES : CASE_STUDIES.filter((c) => c.categories.includes(active));

  return (
    <section className="pb-24 md:pb-32">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex flex-wrap justify-center gap-3 mb-14">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
                active === f ? "bg-ink text-white border-ink" : "border-line text-stone hover:border-orange hover:text-orange"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {visible.map((cs) => (
              <motion.div
                key={cs.client}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="rounded-2xl overflow-hidden border border-line bg-surface"
              >
                <div className="relative aspect-[4/3]">
                  <ImageOrFallback
                    src={siteImages.caseStudies[cs.imageKey]}
                    alt={cs.client}
                    className="object-cover"
                    fallback={<div className="absolute inset-0" style={{ background: cs.gradient }} />}
                  />
                </div>
                <div className="p-6">
                  <div className="flex gap-2 mb-3">
                    {cs.categories.map((cat) => (
                      <span key={cat} className="text-[10.5px] font-semibold text-orange bg-orange-pale rounded-full px-2.5 py-1">
                        {cat}
                      </span>
                    ))}
                  </div>
                  <h3 className="font-headline font-bold text-base mb-2">{cs.client}</h3>
                  <p className="text-stone text-[13.5px] leading-relaxed mb-4">{cs.outcome}</p>
                  <a href="#" className="inline-flex items-center gap-1.5 text-sm font-medium hover:text-orange transition-colors">
                    Read full case study
                    <ArrowRight size={14} />
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {visible.length === 0 && (
          <p className="text-center text-stone text-sm mt-10">No case studies tagged "{active}" yet.</p>
        )}
      </div>
    </section>
  );
}
