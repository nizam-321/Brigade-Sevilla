import Image from "next/image";

const amenities = [
  {
    title: "Swimming Pool",
    image: "/images/amenities/swimming-pool.jpeg",
  },
  {
    title: "Clubhouse",
    image: "/images/amenities/clubhouse.jpeg",
  },
  {
    title: "Gymnasium",
    image: "/images/amenities/gymnasium.jpeg",
  },
  {
    title: "Senior Citizen Area",
    image: "/images/amenities/senior-citizen.jpeg",
  },
  {
    title: "Bowling Alley",
    image: "/images/amenities/bowling.jpeg",
  },
  {
    title: "Kids Play Area",
    image: "/images/amenities/kids-play.jpeg",
  },
  {
    title: "Jogging Track",
    image: "/images/amenities/jogging.jpeg",
  },
  {
    title: "Golf Simulator",
    image: "/images/amenities/golf.jpeg",
  },
  {
    title: "Movie Theater",
    image: "/images/amenities/movie.jpeg",
  },
  {
    title: "24/7 Security",
    image: "/images/amenities/security.jpeg",
  },
];

export default function AmenitiesSection() {
  return (
    <section className="bg-[#006CB6] py-12">
      <div className="max-w-6xl mx-auto px-4 ">

        {/* Heading */}
        <h2 className="text-center font-roboto font-bold text-[28px] md:text-[36px] lg:text-[42px] text-white">
          Brigade Sevilla Amenities
        </h2>

        {/* Paragraph */}
        <p className="mt-4 text-center font-openSans text-[17px] text-white max-w-6xl mx-auto leading-[26px]">
         The amenities at Brigade Sevilla are thoughtfully planned to enhance everyday comfort, relaxation, and community living. Designed to support a balanced lifestyle, the project offers spaces for leisure, fitness, and recreation that cater to all age groups. Every amenity is curated to provide privacy, safety, and convenience, allowing residents to enjoy peaceful moments within the community. Whether you prefer unwinding indoors or spending time outdoors, Brigade Sevilla ensures a lifestyle filled with comfort, well-being, and meaningful experiences close to home.
        </p>

        {/* Amenities Grid */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {amenities.map((item, index) => (
            <div
              key={index}
              className="bg-white shadow-[0px_0px_10px_0px_rgba(0,0,0,0.5)]  overflow-hidden transition-transform duration-300 hover:scale-105"
            >
              <div className="relative w-full h-[140px]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width:768px) 50vw, (max-width:1200px) 33vw, 20vw"
                  className="object-cover"
                />
              </div>

              <div className="py-3 text-center">
                <p className="font-roboto text-[18px] font-medium text-black">
                  {item.title}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}