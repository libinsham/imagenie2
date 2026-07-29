import { Search, Compass, Palette, Hammer, Rocket, TrendingUp } from "lucide-react";
import ScrollReveal from "@/components/shared/ScrollReveal";

const STEPS = [
  { icon: Search, title: "Discover" },
  { icon: Compass, title: "Strategy" },
  { icon: Palette, title: "Design" },
  { icon: Hammer, title: "Build" },
  { icon: Rocket, title: "Launch" },
  { icon: TrendingUp, title: "Scale" },
];

export default function Process() {
  return (
    <section className="py-24 md:py-32 bg-surface-2">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="max-w-xl mb-16">
          <div className="eyebrow mb-3">Our Process</div>
          <h2 className="font-headline font-extrabold text-3xl md:text-[2.6rem] leading-[1.1]">
            Six steps. <span className="text-orange">One clear path.</span>
          </h2>
        </div>

        <ScrollReveal as="div" className="grid sm:grid-cols-3 md:grid-cols-6 gap-6 md:gap-3 relative" stagger={0.1}>
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            return (
              <div key={s.title} className="relative flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full border-2 border-orange flex items-center justify-center bg-surface hover:scale-105 hover:bg-orange-pale transition-all duration-300">
                  <Icon size={24} className="text-orange" strokeWidth={1.75} />
                </div>
                <div className="font-mono text-[10.5px] tracking-widest text-orange mt-4">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="font-headline font-bold text-base mt-1.5">{s.title}</h3>

                {i < STEPS.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-[calc(50%+2.5rem)] w-[calc(100%-5rem)] border-t border-dashed border-line" aria-hidden="true" />
                )}
              </div>
            );
          })}
        </ScrollReveal>
      </div>
    </section>
  );
}
