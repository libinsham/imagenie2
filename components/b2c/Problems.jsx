import { Eye, HeartCrack, Shuffle, TrendingDown } from "lucide-react";
import ScrollReveal from "@/components/shared/ScrollReveal";

const PROBLEMS = [
  { icon: Eye, title: "Hard to Stand Out", desc: "The shelf and the feed are crowded — a good product alone doesn't get noticed." },
  { icon: HeartCrack, title: "Weak Brand Connection", desc: "Customers buy once but don't feel anything for the brand, so they don't come back." },
  { icon: Shuffle, title: "Inconsistent Brand Experience", desc: "Packaging, site, and social all feel like different brands instead of one story." },
  { icon: TrendingDown, title: "Lower Impact", desc: "Campaigns launch but don't move the metrics that actually matter for growth." },
];

export default function Problems() {
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="max-w-xl mb-14">
          <div className="eyebrow mb-3">The Challenge</div>
          <h2 className="font-headline font-extrabold text-3xl md:text-[2.6rem] leading-[1.1]">
            Great products need <span className="text-orange">memorable brands.</span>
          </h2>
        </div>

        <ScrollReveal as="div" className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6" stagger={0.12}>
          {PROBLEMS.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="rounded-2xl border border-line bg-surface shadow-sm hover:shadow-lg hover:-translate-y-1.5 transition-all duration-300 p-6 flex flex-col"
              >
                <div className="w-14 h-14 rounded-2xl bg-orange-pale flex items-center justify-center mb-5">
                  <Icon size={24} className="text-orange" />
                </div>
                <h3 className="font-headline font-bold text-base leading-snug">{p.title}</h3>
                <p className="text-stone text-[13.5px] leading-relaxed mt-2.5 flex-1">{p.desc}</p>
              </div>
            );
          })}
        </ScrollReveal>
      </div>
    </section>
  );
}
