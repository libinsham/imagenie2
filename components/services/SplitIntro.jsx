import { Target, Palette, BarChart3, Handshake } from "lucide-react";
import ScrollReveal from "@/components/shared/ScrollReveal";

const POINTS = [
  { icon: Target, text: "Business-focused strategy" },
  { icon: Palette, text: "Creative execution" },
  { icon: BarChart3, text: "Data-driven decisions" },
  { icon: Handshake, text: "Long-term partnership" },
];

export default function SplitIntro() {
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-16 items-start">
        <h2 className="font-display font-semibold text-3xl md:text-[2.9rem] leading-[1.12]">
          Where Strategy Meets <span className="text-orange">Creative Excellence.</span>
        </h2>

        <div>
          <p className="text-stone text-[15.5px] leading-relaxed max-w-md">
            We pair rigorous business thinking with craft-led creative work —
            so every strategy is expressed well, and every idea is grounded
            in what actually moves the business forward.
          </p>

          <ScrollReveal as="div" className="grid sm:grid-cols-2 gap-6 mt-10" stagger={0.1}>
            {POINTS.map((p) => {
              const Icon = p.icon;
              return (
                <div key={p.text} className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-full bg-orange-pale flex items-center justify-center shrink-0">
                    <Icon size={18} className="text-orange" />
                  </div>
                  <span className="font-headline font-semibold text-[14.5px]">{p.text}</span>
                </div>
              );
            })}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
