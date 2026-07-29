import { Target, Sparkles, Briefcase, Zap, Handshake, BarChart3 } from "lucide-react";
import ScrollReveal from "@/components/shared/ScrollReveal";

const FEATURES = [
  { icon: Target, title: "Strategy First", desc: "Every project starts with clear thinking, not just a brief." },
  { icon: Sparkles, title: "Creative Excellence", desc: "Craft-led design and storytelling that stands out." },
  { icon: Briefcase, title: "Business Focused", desc: "Creative work grounded in real business outcomes." },
  { icon: Zap, title: "Fast & Agile", desc: "Lean teams that move at the pace your business needs." },
  { icon: Handshake, title: "Long-term Partnership", desc: "We build relationships, not just one-off deliverables." },
  { icon: BarChart3, title: "Measurable Results", desc: "Every engagement is tracked against real growth metrics." },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="max-w-xl mb-14">
          <div className="eyebrow mb-3">Why Imagenie</div>
          <h2 className="font-headline font-extrabold text-3xl md:text-[2.6rem] leading-[1.1]">
            Why Brands <span className="text-orange">Choose Imagenie.</span>
          </h2>
        </div>

        <ScrollReveal as="div" className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" stagger={0.1}>
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="rounded-2xl border border-line bg-surface shadow-sm hover:shadow-lg transition-shadow p-7 flex flex-col"
              >
                <div className="w-[52px] h-[52px] rounded-2xl bg-orange-pale flex items-center justify-center mb-5">
                  <Icon size={22} className="text-orange" />
                </div>
                <h3 className="font-headline font-bold text-lg leading-snug mb-2">{f.title}</h3>
                <p className="text-stone text-[13.5px] leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </ScrollReveal>
      </div>
    </section>
  );
}
