import { Search, Target, Palette, Rocket, TrendingUp, ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/shared/ScrollReveal";

const STEPS = [
  { icon: Search, title: "Discover", desc: "Research into your audience, category, and culture." },
  { icon: Target, title: "Define", desc: "Sharpen the positioning and brand story." },
  { icon: Palette, title: "Design", desc: "Build the identity and brand experience." },
  { icon: Rocket, title: "Launch", desc: "Bring the brand to market across channels." },
  { icon: TrendingUp, title: "Grow", desc: "Iterate on campaigns based on real performance." },
];

export default function Process() {
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="max-w-xl mb-16">
          <div className="eyebrow mb-3">How We Work</div>
          <h2 className="font-headline font-extrabold text-3xl md:text-[2.6rem] leading-[1.1]">
            Five steps <span className="text-orange">from idea to icon.</span>
          </h2>
        </div>

        <ScrollReveal as="div" className="grid sm:grid-cols-2 md:grid-cols-5 gap-6 md:gap-4 relative" stagger={0.12}>
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            return (
              <div key={s.title} className="relative flex flex-col items-center text-center md:items-start md:text-left">
                <div className="flex items-center gap-3 md:gap-0 md:flex-col md:items-start w-full">
                  <div className="w-14 h-14 rounded-2xl bg-orange-pale flex items-center justify-center shrink-0 hover:scale-105 hover:-rotate-3 transition-transform duration-300">
                    <Icon size={22} className="text-orange" />
                  </div>
                  {i < STEPS.length - 1 && (
                    <ArrowRight size={16} className="text-line md:hidden shrink-0" />
                  )}
                </div>
                <div className="font-mono text-[10.5px] tracking-widest text-orange mt-4 md:mt-5">
                  STEP {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="font-headline font-bold text-base mt-1.5">{s.title}</h3>
                <p className="text-stone text-[13px] leading-relaxed mt-2 max-w-[180px]">{s.desc}</p>

                {i < STEPS.length - 1 && (
                  <div className="hidden md:block absolute top-7 left-[calc(100%-0.5rem)] w-[calc(100%-3.5rem)] border-t border-dashed border-line" aria-hidden="true" />
                )}
              </div>
            );
          })}
        </ScrollReveal>
      </div>
    </section>
  );
}
