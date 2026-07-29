import { Cpu, HeartPulse, Landmark, Hotel, ShoppingBag, Building2, Rocket, Briefcase } from "lucide-react";
import ScrollReveal from "@/components/shared/ScrollReveal";

const INDUSTRIES = [
  { icon: Cpu, label: "Technology" },
  { icon: HeartPulse, label: "Healthcare" },
  { icon: Landmark, label: "Financial Services" },
  { icon: Hotel, label: "Hospitality" },
  { icon: ShoppingBag, label: "FMCG" },
  { icon: Building2, label: "Government" },
  { icon: Rocket, label: "Startups" },
  { icon: Briefcase, label: "Professional Services" },
];

export default function Industries() {
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="max-w-xl mb-14">
          <div className="eyebrow mb-3">Who We Serve</div>
          <h2 className="font-headline font-extrabold text-3xl md:text-[2.6rem] leading-[1.1]">
            Industries <span className="text-orange">We Serve.</span>
          </h2>
        </div>

        <ScrollReveal as="div" className="grid sm:grid-cols-2 md:grid-cols-4 gap-5" stagger={0.06}>
          {INDUSTRIES.map((ind) => {
            const Icon = ind.icon;
            return (
              <div
                key={ind.label}
                className="rounded-2xl border border-line bg-surface shadow-sm hover:shadow-md hover:border-orange/40 transition-all duration-300 p-6 flex items-center gap-4"
              >
                <div className="w-11 h-11 rounded-full bg-orange-pale flex items-center justify-center shrink-0">
                  <Icon size={18} className="text-orange" />
                </div>
                <span className="font-headline font-semibold text-[14.5px]">{ind.label}</span>
              </div>
            );
          })}
        </ScrollReveal>
      </div>
    </section>
  );
}
