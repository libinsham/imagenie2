import ImageOrFallback from "@/components/ui/ImageOrFallback";
import { siteImages } from "@/lib/site-images";

const CLIENTS = [
  { name: "Logo 1", key: "logo1" },
  { name: "Logo 2", key: "logo2" },
  { name: "Logo 3", key: "logo3" },
  { name: "Logo 4", key: "logo4" },
  { name: "Logo 5", key: "logo5" },

];

export default function ClientLogos() {
  return (
    <section className="border-y border-line">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-10 flex flex-wrap items-center justify-center gap-x-14 gap-y-8">
        {CLIENTS.map((client) => (
          <div
            key={client.key}
            className="relative h-12 w-40 flex items-center justify-center"
          >
            <ImageOrFallback
              src={siteImages.clientLogos[client.key]}
              alt={client.name}
              className="w-full h-full object-contain opacity-70 hover:opacity-100 transition-all duration-300"
              fallback={
                <span className="text-sm text-ink/40">
                  {client.name}
                </span>
              }
            />
          </div>
        ))}
      </div>
    </section>
  );
}