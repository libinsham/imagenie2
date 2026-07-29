"use client";

import { useState } from "react";
import { Play, ArrowRight } from "lucide-react";
import ImageOrFallback from "@/components/ui/ImageOrFallback";
import { siteImages } from "@/lib/site-images";
import VideoModal from "@/components/shared/VideoModal";

const META_FIELDS = [
  { label: "Approach", value: "Strategy + Creative" },
  { label: "Studio Of", value: "DigitalFabric® Group" },
  { label: "Focus", value: "B2B & B2C Growth" },
];

export default function AboutHero() {
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <section className="pt-32 pb-16 md:pt-40 md:pb-20">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="relative rounded-3xl overflow-hidden grid md:grid-cols-2 min-h-[420px] md:min-h-[500px]">
          <div className="relative bg-ink text-white p-8 md:p-10 flex flex-col justify-between">
            <ImageOrFallback
              src={siteImages.aboutHero.videoPoster}
              alt=""
              className="object-cover opacity-30"
              fallback={null}
            />

            <div className="relative flex items-center gap-3">
              <button
                onClick={() => setVideoOpen(true)}
                aria-label="Watch our story"
                className="w-14 h-14 rounded-full bg-white/10 border border-white/20 flex items-center justify-center hover:bg-white/20 transition-colors shrink-0"
              >
                <Play size={18} className="text-white fill-white ml-0.5" />
              </button>
              <span className="text-white/70 text-sm">
                Studio & Culture <span className="mx-1.5">·</span> Watch our story
              </span>
            </div>

            <div className="relative grid grid-cols-3 gap-4 mt-10">
              {META_FIELDS.map((f) => (
                <div key={f.label}>
                  <div className="text-white/45 text-[11px] tracking-wide mb-1">{f.label}</div>
                  <div className="text-[13px] font-medium leading-snug">{f.value}</div>
                </div>
              ))}
            </div>

            <button
              onClick={() => setVideoOpen(true)}
              className="relative inline-flex items-center gap-2 text-sm font-medium mt-8 hover:text-orange-soft transition-colors self-start"
            >
              Watch Our Story
              <ArrowRight size={15} />
            </button>
          </div>

          <div className="relative min-h-[260px] md:min-h-0">
            <ImageOrFallback
              src={siteImages.aboutHero.photo}
              alt="The Imagenie team at work"
              className="object-cover"
              fallback={
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(135deg, #FFE7D2, #FF9600)" }}
                />
              }
            />
          </div>

          <div className="absolute inset-0 flex items-center pointer-events-none px-8 md:px-10">
            <h1 className="font-display font-semibold text-white text-5xl md:text-7xl leading-none drop-shadow-[0_4px_24px_rgba(0,0,0,0.35)]">
              Who We Are
            </h1>
          </div>
        </div>
      </div>

      <VideoModal
        open={videoOpen}
        onClose={() => setVideoOpen(false)}
        videoSrc={siteImages.aboutHero.videoSrc}
      />
    </section>
  );
}
