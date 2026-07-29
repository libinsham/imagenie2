import { Compass, BookOpen, Layers } from "lucide-react";
import ScrollReveal from "@/components/shared/ScrollReveal";

const DELIVERABLES = [
  {
    n: "01",
    icon: Compass,
    title: "GTM Story & Positioning",
    bullets: ["Category & competitive framing", "Messaging house & buyer narratives", "Sales pitch & deck architecture"],
    iconBg: "bg-gradient-to-br from-orange-pale to-orange-soft/30",
  },
  {
    n: "02",
    icon: BookOpen,
    title: "Thought Leadership & Content",
    bullets: ["Research-led whitepapers & reports", "Executive bylines & POV content", "Sales enablement assets that get used"],
    iconBg: "bg-ink",
    dark: true,
  },
  {
    n: "03",
    icon: Layers,
    title: "B2B Brand & Experience",
    bullets: ["Enterprise-grade visual identity", "Website & product experience design", "Consistent story across every touchpoint"],
    iconBg: "bg-gradient-to-br from-orange to-orange-soft",
  },
];

export default function Deliverables() {
  return (
    <section className="py-24 md:py-32 bg-surface-2">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="max-w-xl mb-14">
          <div className="eyebrow mb-3">What We Deliver</div>
          <h2 className="font-headline font-extrabold text-3xl md:text-[2.6rem] leading-[1.1]">
            Everything your GTM story needs <span className="text-orange">to land.</span>
          </h2>
        </div>

        <ScrollReveal as="div" className="grid md:grid-cols-3 gap-6" stagger={0.14}>
          {DELIVERABLES.map((d) => {
            const Icon = d.icon;
            return (
              <div
                key={d.n}
                className="relative rounded-3xl border border-line bg-surface shadow-sm hover:shadow-xl transition-shadow p-8 pt-9 flex flex-col"
              >
                <span className="absolute top-0 left-0 w-11 h-11 bg-orange text-white text-xs font-bold flex items-start justify-start pl-2 pt-1.5 rounded-tl-3xl rounded-br-2xl">
                  {d.n}
                </span>

                <div className={`w-20 h-20 rounded-2xl ${d.iconBg} flex items-center justify-center mb-6 mt-2`}>
                  <Icon size={32} className={d.dark ? "text-orange-soft" : "text-orange"} />
                </div>

                <h3 className="font-headline font-bold text-xl leading-snug mb-4">{d.title}</h3>
                <ul className="space-y-2.5 flex-1">
                  {d.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-stone text-[13.5px] leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-orange mt-1.5 shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </ScrollReveal>
      </div>
    </section>
  );
}
