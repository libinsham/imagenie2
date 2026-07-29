import AboutHero from "@/components/about/AboutHero";
import OurApproach from "@/components/about/OurApproach";
import CollectiveExperience from "@/components/about/CollectiveExperience";
import TeamSection from "@/components/about/TeamSection";

export const metadata = {
  title: "Who We Are — Imagenie",
  description:
    "Imagenie is the creative and storytelling studio of DigitalFabric Group — strategy, design, content, and communication built to help brands grow with intent.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <OurApproach />
      <CollectiveExperience />
      <TeamSection />
    </>
  );
}
