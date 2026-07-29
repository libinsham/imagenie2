import { ArrowUpRight, ArrowRight, Send } from "lucide-react";

export default function CTA() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* warm beige gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "linear-gradient(135deg, var(--color-orange-pale) 0%, var(--color-paper) 65%)" }}
      />
      {/* soft glowing circles */}
      <div
        className="absolute top-10 right-[12%] w-72 h-72 rounded-full blur-3xl opacity-50 pointer-events-none"
        style={{ background: "radial-gradient(circle, var(--color-orange-soft), transparent 70%)" }}
      />
      <div
        className="absolute bottom-0 right-[24%] w-40 h-40 rounded-full blur-2xl opacity-40 pointer-events-none"
        style={{ background: "radial-gradient(circle, var(--color-orange), transparent 70%)" }}
      />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10 grid md:grid-cols-[58%_42%] gap-14 items-center">
        <div>
          <h2 className="font-display font-semibold text-3xl md:text-[3.2rem] leading-[1.1]">
            Ready to build something <span className="text-orange">remarkable?</span>
          </h2>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a href="/contact" className="btn-primary pl-1.5 pr-6 py-1.5">
              <span className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
                <ArrowUpRight size={16} />
              </span>
              Talk to Our Team
            </a>
            <a href="/portfolio" className="btn-secondary pl-1.5 pr-6 py-1.5">
              <span className="w-9 h-9 rounded-full bg-[#D9D9D9] flex items-center justify-center">
                <ArrowRight size={15} />
              </span>
              View Our Work
            </a>
          </div>
        </div>

        {/* minimal orange paper airplane */}
        <div className="relative h-56 md:h-72 flex items-center justify-center">
          <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-white shadow-xl flex items-center justify-center -rotate-12">
            <Send size={48} className="text-orange" strokeWidth={1.5} />
          </div>
          <span className="absolute top-2 left-[18%] w-3 h-3 rounded-full bg-orange" />
          <span className="absolute bottom-6 right-[16%] w-2 h-2 rounded-full bg-orange/60" />
        </div>
      </div>
    </section>
  );
}
