import AmenitiesSection from "@/components/amenities/AmenitiesSection";
import FAQ from "@/components/common/FAQ";
export default function AmenitiesPage() {
  return (
    <main>
    <AmenitiesSection />
    <FAQ className="bg-[#D2CFCF]" headingColor="text-black" />
    </main>
  );
}