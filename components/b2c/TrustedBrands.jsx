const BRANDS = ["Open Secret", "Plum", "Sleep Company", "Bewakoof", "Mamaearth", "boAt"];

export default function TrustedBrands() {
  const loop = [...BRANDS, ...BRANDS];

  return (
    <section className="border-y border-line overflow-hidden">
      <div className="py-8">
        <div className="eyebrow text-center mb-5">Trusted By Consumer Brands</div>
        <div className="relative flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
          <div className="flex gap-16 pr-16 animate-[marquee_28s_linear_infinite] motion-reduce:animate-none">
            {loop.map((brand, i) => (
              <span
                key={`${brand}-${i}`}
                className="font-display text-xl md:text-2xl text-ink/40 hover:text-ink/70 transition-colors tracking-tight whitespace-nowrap shrink-0"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
