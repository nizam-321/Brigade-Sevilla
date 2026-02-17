import { FaMapMarkerAlt, FaArrowsAltV, FaCanadianMapleLeaf, FaDungeon, FaSwimmer, FaCheckSquare} from "react-icons/fa";
import type { IconType } from "react-icons";

type Feature = {
  icon: IconType;
  title: string;
  desc: string;
};

const features: Feature[] = [
    {
    icon: FaMapMarkerAlt,
    title: "Prime Location",
    desc:
      "Located at Budigere Cross, Bangalore, offering quick access to major IT hubs and essential conveniences.",
  },
  {  
    icon: FaArrowsAltV,
    title: "Spacious Layout",
    desc:
      "Thoughtfully planned 1, 2 & 3 BHK layouts designed to provide maximum space, comfort, and natural light.",
  },
  {  
    icon: FaCanadianMapleLeaf,
    title: "Sustainable Living",
    desc:
      "Crafted with eco-friendly planning and green features to support a healthier, future-ready lifestyle.",
  },
  {  
    icon: FaDungeon,
    title: "Trusted Builder",
    desc:
      "Developed by Brigade Group, one of India's most reputed builders known for quality and timely delivery.",
  },
  {
  
    icon: FaSwimmer,
    title: "Modern Amenities",
    desc:
      "Equipped with upcoming contemporary amenities to enhance everyday living and recreational comfort.",
  },
    {
    icon: FaCheckSquare,
    title: "Rera Certified",
    desc:
      "This upcoming project will comply with RERA guidelines, ensuring transparency and buyer confidence.",
  },    
];

export default function KeyFeatures() {
  return (
    <section className="w-full">
      <div className="max-w-6xl mx-auto px-4">

        <h2 className="text-center text-[42px] font-bold text-black font-roboto">
          Key Features of Brigade Sevilla
        </h2>

        <p className="text-center text-[17px] text-black mt-4 max-w-6xl mx-auto leading-relaxed">
          <strong>Brigade Sevilla</strong> is an upcoming premium residential
          project by Brigade Group at Budigere Cross, Bangalore, thoughtfully
          planned to offer a perfect balance of comfort, connectivity, and
          modern living. Below are the key highlights that make Brigade Sevilla
          a promising investment and an ideal home choice.
        </p>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-y-14 gap-x-24 mt-12">
          {features.map((item, index) => (
            <div key={index} className="flex gap-4 items-start">

              <div className="text-[#006CB6] shrink-0">
                <item.icon size={40} />
              </div>

              <div>
                <h3 className="text-[22px] font-semibold font-roboto text-black">
                  {item.title}
                </h3>

                <p className="text-[16px] font-roboto text-black mt-1">
                  {item.desc}
                </p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
