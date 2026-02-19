import Hero from "@/components/Hero";
import Overview from "@/components/Overview";
import Description from "@/components/Description/Description";
import KeyFeatures from "@/components/KeyFeatures";
import PriceHero from "@/components/price/PriceHero";
import Gallery from "@/components/gallery/Gallery";
import Specifications from "@/components/floorplans/Specifications";
import MasterPlaneSection from "@/components/floorplans/MasterPlanSection";
import AmenitiesSection from "@/components/amenities/AmenitiesSection";
import LocationSection from "@/components/location/LocationSection";
import Connectivity from "@/components/location/Connectivity";
import WhyInvest from "@/components/price/WhyInvest";
import FAQ from "@/components/common/FAQ";
import BangaloreIntro from "@/components/location/BangaloreIntro";

export default function Home() {
  return (
   <>
    <main>
      <Hero />
      <Overview />
      <Description />
      <KeyFeatures />
      <PriceHero />
      <Gallery />
      <Specifications />
      <MasterPlaneSection />
      <AmenitiesSection />
      <LocationSection />
      <Connectivity />
      <WhyInvest />
      <BangaloreIntro />
      <FAQ />
     
    </main>
   </>
  );
}
