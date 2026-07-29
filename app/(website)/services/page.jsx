import Hero from "@/components/services/Hero";
import SplitIntro from "@/components/services/SplitIntro";
import GrowthSystem from "@/components/services/GrowthSystem";
import Industries from "@/components/services/Industries";
import Process from "@/components/services/Process";
import WhyChooseUs from "@/components/services/WhyChooseUs";
import CTA from "@/components/services/CTA";

export const metadata = {
  title: "What We Do — Imagenie",
};

export default function Page() {
  return (
    <>
      <Hero />
      <SplitIntro />
      <GrowthSystem />
      <Industries />
      <Process />
      <WhyChooseUs />
      <CTA />
    </>
  );
}
