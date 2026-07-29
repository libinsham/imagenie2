import Hero from "@/components/b2c/Hero";
import TrustedBrands from "@/components/b2c/TrustedBrands";
import Problems from "@/components/b2c/Problems";
import Services from "@/components/b2c/Services";
import Process from "@/components/b2c/Process";
import SuccessStories from "@/components/b2c/SuccessStories";
import CTA from "@/components/b2c/CTA";

export const metadata = {
  title: "B2C Storytelling & Brand Building — Imagenie",
};

export default function B2CPage() {
  return (
    <>
      <Hero />
      <TrustedBrands />
      <Problems />
      <Services />
      <Process />
      <SuccessStories />
      <CTA />
    </>
  );
}
