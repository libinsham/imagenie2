import { Briefcase, Globe2, Rocket, Landmark } from "lucide-react";

const STATS = [
  { value: "20+", label: "Years of Combined Experience" },
  { value: "350+", label: "Projects Delivered" },
  { value: "12+", label: "Industries Served" },
  { value: "40+", label: "Strategists, Designers & Storytellers" },
];

const EXPERIENCE_CARDS = [
  { icon: Briefcase, title: "Big 4 Consulting", items: ["Strategy & Advisory", "Digital Transformation", "Brand & Growth Strategy"] },
  { icon: Globe2, title: "Global Agency Networks", items: ["Creative Campaigns", "Digital Experiences", "Integrated Marketing"] },
  { icon: Rocket, title: "Startups & Scaleups", items: ["Go-To-Market Strategy", "Product Launches", "Growth Marketing"] },
  { icon: Landmark, title: "Public Sector", items: ["Citizen Engagement", "Communication Strategy", "Digital Adoption"] },
];

export default function CollectiveExperience() {
  return (
    <section className="py-20 md:py-28 bg-surface-2">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-2 gap-14 items-start mb-14">
          <div>
            <div className="eyebrow mb-3">Our Experience</div>
            <h2 className="font-display font-semibold text-3xl md:text-[2.4rem] leading-[1.1] mb-5">
              The Collective Experience
            </h2>
            <p className="text-stone text-[15px] leading-relaxed max-w-md">
              Experience spanning Big 4 consulting, global agency networks,
              startups and public sector work.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {STATS.map((s) => (
              <div key={s.label}>
                <div className="font-display font-semibold text-4xl text-orange">{s.value}</div>
                <div className="text-stone text-[13px] leading-snug mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          {EXPERIENCE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div key={card.title} className="rounded-2xl bg-surface border border-line p-6 flex gap-4">
                <div className="w-11 h-11 rounded-xl bg-orange-pale flex items-center justify-center text-orange shrink-0">
                  <Icon size={20} />
                </div>
                <div>
                  <h3 className="font-headline font-bold text-[15px] mb-2">{card.title}</h3>
                  <ul className="space-y-1">
                    {card.items.map((item) => (
                      <li key={item} className="text-stone text-[13px] leading-snug">{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
