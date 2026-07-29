import { ArrowUpRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="relative py-24 md:py-32 bg-ink text-white overflow-hidden">
      {/* orange glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full blur-3xl opacity-30 pointer-events-none"
        style={{ background: "radial-gradient(circle, var(--color-orange), transparent 70%)" }}
      />

      {/* wave background */}
      <svg
        className="absolute bottom-0 left-0 w-full opacity-[0.08]"
        viewBox="0 0 1440 220"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 110C240 180 480 40 720 110C960 180 1200 40 1440 110V220H0V110Z"
          fill="url(#waveGradient)"
        />
        <defs>
          <linearGradient id="waveGradient" x1="0" y1="0" x2="1440" y2="0">
            <stop offset="0%" stopColor="#FF6A00" />
            <stop offset="100%" stopColor="#FF9600" />
          </linearGradient>
        </defs>
      </svg>

      <div className="relative max-w-4xl mx-auto px-6 md:px-10 text-center">
        <h2 className="font-display font-semibold text-3xl md:text-5xl leading-[1.15]">
          Your product is complex.
          <br />
          Your story <span className="text-orange-soft not-italic">shouldn't be.</span>
        </h2>
        <a href="#contact" className="btn-primary mt-9 inline-flex pl-1.5 pr-6 py-1.5">
          <span className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
            <ArrowUpRight size={16} />
          </span>
          Schedule a Strategy Call
        </a>
      </div>
    </section>
  );
}
