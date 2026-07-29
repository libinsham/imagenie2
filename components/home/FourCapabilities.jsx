import Image from "next/image";
import { ArrowRight, ChevronRight } from "lucide-react";
import ScrollReveal from "@/components/shared/ScrollReveal";


const CAPABILITIES = [
  {
    n: "01",
    image: "/images/capabilities/capability1.png",
    title: "GTM Strategy & Positioning",
    tag: "Sharper positioning. Clearer market direction.",
    desc: "We develop GTM strategy, messaging, buyer journeys, and launch plans grounded in research and market realities.",
  },
  {
    n: "02",
    image: "/images/capabilities/capability2.png",
    title: "Brand & Identity",
    tag: "Brands people recognise, trust, and choose.",
    desc: "We create visual and verbal identity systems designed to scale across markets and touchpoints.",
  },
  {
    n: "03",
    image: "/images/capabilities/capability3.png",
    title: "Content, Research & Thought Leadership",
    tag: "Content that builds authority.",
    desc: "We produce research-led whitepapers, reports, articles, infographics, and enablement assets that earn attention and credibility.",
  },
  {
    n: "04",
    image: "/images/capabilities/capability4.png",
    title: "Creative & Campaigns",
    tag: "Design that makes strategy visible.",
    desc: "We create websites, landing pages, social content, ads, decks, packaging, and collateral across digital and print.",
  },
];

export default function FourCapabilities() {
  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10">

        {/* Heading */}
        <div className="flex items-start justify-between gap-8 mb-4">
          <div>
            <div className="eyebrow mb-3">
              04 &nbsp;|&nbsp; WHAT WE DO
            </div>

            <h2 className="font-headline font-extrabold text-3xl md:text-[2.6rem] leading-[1.1] max-w-2xl">
              Four capabilities.
              <br />
              One <span className="text-orange">growth-focused</span> system.
            </h2>

            <p className="text-stone text-[15px] leading-relaxed mt-4 max-w-md">
              From strategy to storytelling, we build the systems,
              assets, and campaigns that drive measurable growth.
            </p>
          </div>

          {/* Right Decoration */}
          <div className="hidden md:flex relative w-32 h-32 shrink-0 items-center justify-center">
            <div
              className="absolute w-20 h-20 rounded-full"
              style={{
                background:
                  "radial-gradient(circle at 32% 28%, #FFC57A, #FF9600 55%, #E35800 85%)",
              }}
            />

            <div className="absolute top-0 right-0 w-12 h-12 rounded-full bg-white border border-line shadow-md flex items-center justify-center">
              <ArrowRight size={16} className="text-orange" />
            </div>

            <span className="absolute bottom-2 left-0 w-2.5 h-2.5 rounded-full bg-ink" />
          </div>
        </div>

        {/* Cards */}
        <ScrollReveal
          as="div"
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12"
          stagger={0.12}
        >
          {CAPABILITIES.map((cap) => (
            <div
              key={cap.n}
              className="group relative rounded-3xl border border-line bg-white shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden flex flex-col"
            >
              {/* Ribbon */}
              <span className="absolute top-0 left-0 w-14 h-14 bg-orange text-white text-lg font-bold flex items-start justify-start pl-3 pt-2 rounded-tl-3xl rounded-br-3xl z-20">
                {cap.n}
              </span>

              {/* Image */}
              <div className="overflow-hidden">
                <Image
                  src={cap.image}
                  alt={cap.title}
                  width={600}
                  height={350}
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="p-7 flex flex-col flex-1">
                <h3 className="font-headline font-bold text-[1.9rem] leading-tight">
                  {cap.title}
                </h3>

                <p className="text-orange text-[15px] font-semibold mt-4 leading-snug">
                  {cap.tag}
                </p>

                <p className="text-stone text-[15px] leading-8 mt-4 flex-1">
                  {cap.desc}
                </p>

                {/* Button */}
                <button
                  aria-label={`Learn more about ${cap.title}`}
                  className="mt-6 w-12 h-12 rounded-full border border-line flex items-center justify-center self-end transition-all duration-300 group-hover:bg-orange group-hover:text-white group-hover:border-orange group-hover:translate-x-1"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
}