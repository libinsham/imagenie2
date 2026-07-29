import { FileQuestion, Users2, FileWarning, TrendingDown } from "lucide-react";
import ScrollReveal from "@/components/shared/ScrollReveal";

const PROBLEMS = [
  {
    icon: FileQuestion,
    title: "Offer valuable but story unclear",
    desc: "The product solves a real problem, but the pitch doesn't land — buyers can't tell what makes it different.",
  },
  {
    icon: Users2,
    title: "Sales teams explain differently",
    desc: "Every rep tells a slightly different version of the story, so prospects hear an inconsistent pitch.",
  },
  {
    icon: FileWarning,
    title: "GTM materials not usable",
    desc: "Decks, one-pagers, and sales enablement content exist, but nobody actually reaches for them.",
  },
  {
    icon: TrendingDown,
    title: "Content doesn't accelerate deals",
    desc: "Blogs and whitepapers get published, but they don't move prospects further down the funnel.",
  },
];

export default function Problems() {
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="max-w-xl mb-14">
          <div className="eyebrow mb-3">Problems We Solve</div>
          <h2 className="font-headline font-extrabold text-3xl md:text-[2.6rem] leading-[1.1]">
            Where <span className="text-orange">B2B Teams</span> Get Stuck.
          </h2>
        </div>

        <ScrollReveal as="div" className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6" stagger={0.12}>
          {PROBLEMS.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="rounded-2xl border border-line bg-surface shadow-sm hover:shadow-lg hover:-translate-y-1.5 transition-all duration-300 p-6 flex flex-col"
              >
                <div className="w-14 h-14 rounded-2xl bg-orange-pale flex items-center justify-center mb-5">
                  <Icon size={24} className="text-orange" />
                </div>
                <h3 className="font-headline font-bold text-base leading-snug">{p.title}</h3>
                <p className="text-stone text-[13.5px] leading-relaxed mt-2.5 flex-1">{p.desc}</p>
              </div>
            );
          })}
        </ScrollReveal>
      </div>
    </section>
  );
}
