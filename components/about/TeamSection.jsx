import { User } from "lucide-react";
import ImageOrFallback from "@/components/ui/ImageOrFallback";
import { siteImages } from "@/lib/site-images";

/**
 * ⚠️ PLACEHOLDER CONTENT — these names/roles/bios are carried over from a
 * design reference, not your real team. Replace before launch. Photos
 * come from lib/site-images.js → aboutTeam.member1-4.
 */
const TEAM = [
  { name: "Arjun Mehta", role: "Founder & Strategic Director", bio: "Brand strategist with 15+ years in consulting and branding.", imageKey: "member1" },
  { name: "Nisha Rao", role: "Creative Director", bio: "Creative leader specializing in brand identity and experience design.", imageKey: "member2" },
  { name: "Varun Iyer", role: "Content Director", bio: "Storyteller & content strategist focused on thought leadership and authority building.", imageKey: "member3" },
  { name: "Priya Nair", role: "Growth Director", bio: "Growth marketer passionate about performance systems and audience growth.", imageKey: "member4" },
];

export default function TeamSection() {
  return (
    <section className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex items-end justify-between mb-12">
          <div>
            <div className="eyebrow mb-3">Our Team</div>
            <h2 className="font-display font-semibold text-3xl md:text-[2.4rem]">The Minds Behind Imagenie</h2>
          </div>
          <a href="#" className="hidden sm:inline text-orange text-sm font-medium hover:underline">
            View all team →
          </a>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM.map((person) => (
            <div key={person.name}>
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-surface-2 mb-4">
                <ImageOrFallback
                  src={siteImages.aboutTeam[person.imageKey]}
                  alt={person.name}
                  className="object-cover grayscale"
                  fallback={
                    <div className="w-full h-full flex items-center justify-center bg-surface-2">
                      <User size={40} className="text-stone/40" />
                    </div>
                  }
                />
              </div>
              <h3 className="font-headline font-bold text-[15px]">{person.name}</h3>
              <div className="text-orange text-[12.5px] font-medium mt-0.5">{person.role}</div>
              <p className="text-stone text-[12.5px] leading-relaxed mt-2">{person.bio}</p>
              <a
                href="#"
                aria-label={`${person.name} on LinkedIn`}
                className="inline-flex items-center justify-center w-7 h-7 rounded-full border border-line text-stone hover:text-orange hover:border-orange transition-colors mt-3 text-[10px] font-bold"
              >
                in
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
