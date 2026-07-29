import { Compass, PenTool, Palette, LayoutTemplate, TrendingUp } from "lucide-react";
import ScrollReveal from "@/components/shared/ScrollReveal";

const SYSTEM = [
  {
    n: "01",
    icon: Compass,
    title: "Strategy",
    bullets: ["Market Research", "Brand Positioning", "GTM Strategy", "Competitive Analysis", "Brand Architecture"],
    iconBg: "bg-gradient-to-br from-orange-pale to-orange-soft/30",
  },
  {
    n: "02",
    icon: PenTool,
    title: "Storytelling",
    bullets: ["Brand Messaging", "Thought Leadership", "Content Strategy", "Whitepapers", "Copywriting"],
    iconBg: "bg-ink",
    dark: true,
  },
  {
    n: "03",
    icon: Palette,
    title: "Creative",
    bullets: ["Brand Identity", "Packaging", "Campaign Design", "Motion Graphics", "Illustration"],
    iconBg: "bg-gradient-to-br from-orange-pale to-orange-soft/30",
  },
  {
    n: "04",
    icon: LayoutTemplate,
    title: "Digital",
    bullets: ["UX/UI Design", "Website Design", "Landing Pages", "Digital Products", "Product Experience"],
    iconBg: "bg-ink",
    dark: true,
  },
  {
    n: "05",
    icon: TrendingUp,
    title: "Growth",
    bullets: ["SEO", "Performance Marketing", "Analytics", "Campaign Optimization"],
    iconBg: "bg-gradient-to-br from-orange to-orange-soft",
  },
];

export default function GrowthSystem() {
  return (
    <section id="growth-system" className="py-24 md:py-32 bg-surface-2">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="max-w-xl mb-14">
          <div className="eyebrow mb-3">What We Do</div>
          <h2 className="font-headline font-extrabold text-3xl md:text-[2.6rem] leading-[1.1]">
            Our <span className="text-orange">Growth System.</span>
          </h2>
        </div>

        <ScrollReveal as="div" className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6" stagger={0.1}>
          {SYSTEM.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.n}
                className="relative rounded-3xl border border-line bg-surface shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 p-6 pt-8 flex flex-col"
              >
                <span className="absolute top-0 left-0 w-11 h-11 bg-orange text-white text-xs font-bold flex items-start justify-start pl-2 pt-1.5 rounded-tl-3xl rounded-br-2xl">
                  {s.n}
                </span>
                <div className={`w-16 h-16 rounded-2xl ${s.iconBg} flex items-center justify-center mb-5 mt-2`}>
                  <Icon size={26} className={s.dark ? "text-orange-soft" : "text-orange"} />
                </div>
                <h3 className="font-headline font-bold text-lg leading-snug mb-3">{s.title}</h3>
                <ul className="space-y-2 flex-1">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-stone text-[12.5px] leading-relaxed">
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
