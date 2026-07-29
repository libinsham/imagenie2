import { ArrowUpRight, User } from "lucide-react";
import ImageOrFallback from "@/components/ui/ImageOrFallback";
import { siteImages } from "@/lib/site-images";

/**
 * Renders a real photo (from lib/site-images.js) if one is set, otherwise
 * falls back to a gradient circle with a person icon — no photo needed to
 * ship this section, and no code change needed to add one later.
 */
function PhotoCircle({ size, className = "", gradient, imageSrc, alt = "" }) {
  return (
    <div className={`relative rounded-full overflow-hidden border-4 border-white shadow-lg ${className}`} style={{ width: size, height: size }}>
     
     <ImageOrFallback
  src={siteImages.team.photoLarge}
  alt="Our Team"
  className="w-full h-full object-cover"
  fallback={
    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-orange-100 to-orange-300">
      <User size={120} className="text-white/70" strokeWidth={1.5} />
    </div>
  }
/>

      
    </div>
  );
}

export default function WhoWeAre() {
  return (
    <section id="who-we-are" className="py-20 md:py-25">
      <div className="max-w-7xl mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="font-headline font-extrabold text-4xl md:text-[3rem] leading-[1.1]">
            <span className="text-orange">Where Strategy Meets</span>
            <br />
            Creativity.
          </h2>
          <p className="mt-6 text-stone text-[15.5px] leading-relaxed max-w-md">
            Growth begins with clarity. We combine strategic thinking, creative
            excellence, and digital innovation to help businesses build
            stronger brands, create meaningful customer experiences, and
            achieve sustainable growth.
          </p>
          <a href="#contact" className="btn-primary mt-8">
            <ArrowUpRight size={17} /> More info
          </a>
        </div>

        {/* Circular photo collage */}
{/* ================= RIGHT IMAGE ================= */}
<div className="relative flex items-center justify-center h-[620px] w-full">
  <ImageOrFallback
    src="/images/who-we-are/aboutus.jpg"
    alt="Who We Are"
    className="w-full max-w-[550px] h-auto object-contain"
    fallback={
      <div className="w-[550px] h-[450px] bg-gray-100 flex items-center justify-center rounded-xl">
        <User size={100} className="text-gray-400" />
      </div>
    }
  />
</div>
      </div>
    </section>
  );
}
