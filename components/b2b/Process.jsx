import { Search, PenTool, LayoutTemplate, Rocket, ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/shared/ScrollReveal";

const STEPS = [
  { icon: Search, title: "Understand GTM", desc: "We dig into your market, buyers, and current pitch." },
  { icon: PenTool, title: "Define Story", desc: "We shape the narrative, messaging, and positioning." },
  { icon: LayoutTemplate, title: "Design System", desc: "We build the brand and content system around it." },
  { icon: Rocket, title: "Scale Execution", desc: "We roll it out across sales, marketing, and content." },
];

export default function Process() {
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="max-w-xl mb-16">
          <div className="eyebrow mb-3">How We Work</div>
          <h2 className="font-headline font-extrabold text-3xl md:text-[2.6rem] leading-[1.1]">
            A clear path from <span className="text-orange">strategy</span> to story.
          </h2>
        </div>

        <ScrollReveal as="div" className="grid md:grid-cols-4 gap-6 md:gap-4 relative" stagger={0.15}>
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            return (
              <div key={s.title} className="relative flex flex-col items-center text-center md:items-start md:text-left">
                <div className="flex items-center gap-3 md:gap-0 md:flex-col md:items-start w-full">
                  <div className="w-16 h-16 rounded-2xl bg-orange-pale flex items-center justify-center shrink-0 hover:scale-105 hover:rotate-3 transition-transform duration-300">
                    <Icon size={26} className="text-orange" />
                  </div>
                  {i < STEPS.length - 1 && (
                    <ArrowRight size={18} className="text-line md:hidden shrink-0" />
                  )}
                </div>
                <div className="font-mono text-[11px] tracking-widest text-orange mt-4 md:mt-6">
                  STEP {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="font-headline font-bold text-lg mt-1.5">{s.title}</h3>
                <p className="text-stone text-[13.5px] leading-relaxed mt-2 max-w-[220px]">{s.desc}</p>

                {i < STEPS.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-[calc(100%-0.5rem)] w-[calc(100%-4rem)] border-t border-dashed border-line" aria-hidden="true" />
                )}
              </div>
            );
          })}
        </ScrollReveal>
      </div>
    </section>
  );
}
