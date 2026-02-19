import LocationSection from "@/components/location/LocationSection";
import Connectivity from "@/components/location/Connectivity";
import BangaloreIntro from "@/components/location/BangaloreIntro";

export default function LocationPage() {
  return (
    <main>
      <LocationSection />
        <Connectivity />
        <BangaloreIntro />
    </main>
  );
}