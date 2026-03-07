import Heading from "@/components/ui/Heading";
import Text from "@/components/ui/Text";
import {
  FaBuilding,
  FaHome,
  FaExpandArrowsAlt,
  FaBed,
  FaLandmark,
  FaRegSun,
  FaCity,
  FaHourglassHalf,
} from "react-icons/fa";
import {
  FaMapLocationDot,
  FaRegCalendarCheck,
  FaBorderTopLeft,
} from "react-icons/fa6";

type OverviewItem = {
  icon: React.ReactNode;
  title: string;
  value: string;
  className?: string;
};

export default function Overview() {
  const items: OverviewItem[] = [
    {
      icon: <FaBuilding size={32} />,
      title: "Project Name:",
      value: "Brigade Sevilla",
    },
    {
      icon: <FaHome size={32} />,
      title: "Project Type:",
      value: "Residential",
    },
    {
      icon: <FaBuilding size={32} />,
      title: "Total Floors:",
      value: "G + 43 Floors",
    },
    {
      icon: <FaMapLocationDot size={32} />,
      title: "Location:",
      value: "Budigere Cross, Bangalore",
    },
    {
      icon: <FaExpandArrowsAlt size={32} />,
      title: "Unit Sizes:",
      value: "705 to 2010 sq.ft",
    },
    {
      icon: <FaBed size={32} />,
      title: "Configuration:",
      value: "1, 2 & 3 BHK",
    },
    {
      icon: <FaLandmark size={32} />,
      title: "Total Towers:",
      value: "5 Towers",
    },
    {
      icon: <FaRegSun size={32} />,
      title: "Developer:",
      value: "Brigade Group",
    },
    {
      icon: <FaRegCalendarCheck size={32} />,
      title: "Project Status:",
      value: "New Launch",
    },
    {
      icon: <FaCity size={32} />,
      title: "Total Units:",
      value: "1750+ Units",
      className: "border-b-0! pb-0",
    },
    {
      icon: <FaBorderTopLeft size={32} />,
      title: "Total Area:",
      value: "10.75 Acres",
      className: "!border-b-0 pb-0",
    },
    {
      icon: <FaHourglassHalf size={32} />,
      title: "Possession:",
      value: "Expected Dec 2030",
      className: "!border-b-0 pb-0",
    },
  ];

  return (
    <section className="w-full min-h-90 flex items-center mt-8 mb-4">
      <div className="max-w-6xl mx-auto px-4 w-full">
        <div className="text-center mb-6">
          <Heading>Brigade Sevilla Overview</Heading>
          <Text className="uppercase tracking-widest text-[20px]! text-blue-800 mt-4">
            EAST BANGALORE’S BRAND NEW PREMIUM RESIDENTIAL PROJECT
          </Text>
        </div>

        <div className="bg-[#E9E9E9]  rounded-xl p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 shadow-[0_19px_11px_-14px_rgba(0,0,0,0.31)]">
          {items.map((item, index) => (
            <div
              key={index}
              className={`flex items-start gap-4  border-b border-[#b3aeae] pb-4 ${item.className ?? ""}`}
            >
              <div className="flex gap-2 p-2 items-center">
                <div className="text-[#006CBC] ">{item.icon}</div>
                <p className="font-semibold">{item.title}</p>
                <Text className="text-[16px]">{item.value}</Text>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

