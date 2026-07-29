import { Compass, Palette, Smartphone, Megaphone, Rocket } from "lucide-react";
import ScrollReveal from "@/components/shared/ScrollReveal";

const SERVICES = [
  {
    n: "01",
    icon: Compass,
    title: "Brand Strategy",
    bullets: ["Positioning & audience research", "Brand purpose & personality"],
    iconBg: "bg-gradient-to-br from-orange-pale to-orange-soft/30",
  },
  {
    n: "02",
    icon: Palette,
    title: "Brand Identity",
    bullets: ["Logo & visual identity systems", "Packaging & retail design"],
    iconBg: "bg-ink",
    dark: true,
  },
  {
    n: "03",
    icon: Smartphone,
    title: "Digital Experience",
    bullets: ["Websites & D2C storefronts", "App & product interface design"],
    iconBg: "bg-gradient-to-br from-orange-pale to-orange-soft/30",
  },
  {
    n: "04",
    icon: Megaphone,
    title: "Content & Social",
    bullets: ["Always-on social content", "Influencer & creator content"],
    iconBg: "bg-ink",
    dark: true,
  },
  {
    n: "05",
    icon: Rocket,
    title: "Campaigns & Growth",
    bullets: ["Launch & seasonal campaigns", "Performance creative & testing"],
    iconBg: "bg-gradient-to-br from-orange to-orange-soft",
  },
];

export default function Services() {
  return (
    <section className="py-24 md:py-32 bg-surface-2">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="max-w-xl mb-14">
          <div className="eyebrow mb-3">What We Do</div>
          <h2 className="font-headline font-extrabold text-3xl md:text-[2.6rem] leading-[1.1]">
            Five services. <span className="text-orange">One loved brand.</span>
          </h2>
        </div>

        <ScrollReveal as="div" className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6" stagger={0.1}>
          {SERVICES.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.n}
                className="relative rounded-2xl border border-line bg-surface shadow-sm hover:shadow-lg transition-shadow p-6 pt-8 flex flex-col"
              >
                <span className="absolute top-0 left-0 w-11 h-11 bg-orange text-white text-xs font-bold flex items-start justify-start pl-2 pt-1.5 rounded-tl-2xl rounded-br-2xl">
                  {s.n}
                </span>
                <div className={`w-14 h-14 rounded-2xl ${s.iconBg} flex items-center justify-center mb-5 mt-2`}>
                  <Icon size={22} className={s.dark ? "text-orange-soft" : "text-orange"} />
                </div>
                <h3 className="font-headline font-bold text-base leading-snug mb-3">{s.title}</h3>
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
