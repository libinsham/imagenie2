import Hero from "@/components/b2b/Hero";
import Problems from "@/components/b2b/Problems";
import Deliverables from "@/components/b2b/Deliverables";
import Process from "@/components/b2b/Process";
import CaseStudies from "@/components/b2b/CaseStudies";
import CTA from "@/components/b2b/CTA";

export const metadata = {
  title: "B2B Storytelling & GTM Support — Imagenie",
};

export default function B2BPage() {
  return (
    <>
      <Hero />
      <Problems />
      <Deliverables />
      <Process />
      <CaseStudies />
      <CTA />
    </>
  );
}
