import { Hero } from "@/components/home/Hero";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import { CreativeWork } from "@/components/home/CreativeWork";
import { LogoCollection } from "@/components/home/LogoCollection";
import { SocialMediaCampaigns } from "@/components/home/SocialMediaCampaigns";
import { PrintEventDesign } from "@/components/home/PrintEventDesign";
import { About } from "@/components/home/About";
import { Resume } from "@/components/home/Resume";
import { Contact } from "@/components/home/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedWork />
      <CreativeWork />
      <LogoCollection />
      <SocialMediaCampaigns />
      <PrintEventDesign />
      <About />
      <Resume />
      <Contact />
    </>
  );
}
