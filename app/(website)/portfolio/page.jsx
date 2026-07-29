import WorksHero from "@/components/portfolio/WorksHero";
import CaseStudyGrid from "@/components/portfolio/CaseStudyGrid";

export const metadata = {
  title: "Our Works — Imagenie",
  description: "A selection of Imagenie's work across B2B, B2C, content, campaigns, and digital experiences.",
};

export default function PortfolioPage() {
  return (
    <>
      <WorksHero />
      <CaseStudyGrid />
    </>
  );
}
