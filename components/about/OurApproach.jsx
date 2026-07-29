import { Compass, PenTool, FileText, Users } from "lucide-react";
import ScrollReveal from "@/components/shared/ScrollReveal";

const PILLARS = [
  { n: "01", icon: Compass, title: "Yojana-Tantra", subtitle: "Aligning Brand & GTM Thinking", desc: "Aligning brand positioning and go-to-market thinking with business goals." },
  { n: "02", icon: PenTool, title: "Kala-Rachana", subtitle: "Combining Creative Craft with Clarity", desc: "Combining creative craft with structural clarity for strong brand expression." },
  { n: "03", icon: FileText, title: "Likha-Tantra", subtitle: "Research-Led Writing for Authority", desc: "Research-led writing built for authority, relevance and action." },
  { n: "04", icon: Users, title: "Jana-Pravartana", subtitle: "Marketing Systems that Move Audiences", desc: "Marketing systems designed to engage audiences and move them to act." },
];

export default function OurApproach() {
  return (
    <section className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="text-center mb-14">
          <div className="eyebrow mb-3">Our Approach</div>
          <h2 className="font-display font-semibold text-3xl md:text-[2.4rem]">Our Four Pillars</h2>
        </div>

        <ScrollReveal as="div" className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6" stagger={0.1}>
          {PILLARS.map((p) => {
            const Icon = p.icon;
            return (
              <div key={p.n} className="rounded-2xl border border-line bg-surface p-6">
                <div className="w-11 h-11 rounded-xl bg-orange-pale flex items-center justify-center text-orange mb-4">
                  <Icon size={20} />
                </div>
                <div className="eyebrow mb-1">{p.n}</div>
                <h3 className="font-headline font-bold text-base leading-snug">{p.title}</h3>
                <p className="text-orange text-[13px] font-semibold mt-1 leading-snug">{p.subtitle}</p>
                <span className="block w-8 h-0.5 bg-orange my-3" />
                <p className="text-stone text-[13px] leading-relaxed">{p.desc}</p>
              </div>
            );
          })}
        </ScrollReveal>
      </div>
    </section>
  );
}
