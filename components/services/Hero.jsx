import { ArrowUpRight, ArrowRight } from "lucide-react";
import ImageOrFallback from "@/components/ui/ImageOrFallback";
import { siteImages } from "@/lib/site-images";

export default function Hero() {
  return (
    
    <section className="relative pt-44 pb-28 md:pt-52 md:pb-36 overflow-hidden">
      {/* warm beige gradient wash */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "linear-gradient(180deg, var(--color-orange-pale) 0%, transparent 55%)" }}
      />

      <div className="relative max-w-[1600px] mx-auto px-6 md:px-14 grid md:grid-cols-[44%_56%] gap-16 items-center">
        
        <div>
          <div className="eyebrow mb-5">What We Do</div>
          <h1 className="font-display font-semibold text-[2.8rem] leading-[1.05] md:text-[4rem] md:leading-[1.03] tracking-tight">
            Strategy.
            <br />
            Creativity.
            <br />
            Growth.
            <br />
            <span className="text-orange">Connected.</span>
          </h1>
          <p className="mt-7 text-stone text-[15.5px] leading-relaxed max-w-lg">
            We help ambitious brands transform ideas into meaningful
            experiences through strategy, storytelling, design, and digital
            innovation.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a href="#growth-system" className="btn-primary pl-1.5 pr-6 py-1.5">
              <span className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
                <ArrowUpRight size={16} />
              </span>
              Explore Our Services
            </a>
            <a href="/portfolio" className="btn-secondary pl-1.5 pr-6 py-1.5">
              <span className="w-9 h-9 rounded-full bg-[#D9D9D9] flex items-center justify-center">
                <ArrowRight size={15} />
              </span>
              View Our Work
            </a>
          </div>
        </div>

        <div className="relative h-[430px] md:h-[620px] rounded-[40px] overflow-hidden shadow-xl">
          <ImageOrFallback
            src={siteImages.servicesHero?.photo}
            alt="Imagenie strategists and designers collaborating in a bright studio"
            className="object-cover object-center"
            fallback={
              <div
                className="absolute inset-0"
                style={{ background: "linear-gradient(135deg,#FFE7D2,#FF9600 60%,#FFC57A)" }}
              />
            }
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />

          {/* orange branding accent */}
          <div className="absolute bottom-6 left-6 bg-white/90 rounded-2xl px-4 py-3 shadow-lg">
            <div className="text-[10px] tracking-widest text-stone">STUDIO</div>
            <div className="font-headline font-bold text-sm text-ink mt-0.5">Brand Workshop, Live</div>
          </div>
          <span className="absolute top-6 right-6 w-3 h-3 rounded-full bg-orange" />
        </div>
      </div>
    </section>
  );
}
