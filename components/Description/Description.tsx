import Image from "next/image";
import Link from "next/link";

export default function Description() {
  return (
    <section className="w-full py-[30px] mb-8">
      <div className="max-w-[1200px] mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-12">
          
          {/* LEFT CONTENT */}
          <div className="flex flex-col gap-[10px] w-full lg:w-3/4">
            <p className="text-[17px] font-normal text-black leading-[1.6] m-0">
              <em>
                <strong>
                  Discover a Life Crafted for Comfort, Community and Your Family….
                </strong>
              </em>
            </p>
            <p className=" text-[17px]  font-normal text-black leading-[1.6] m-0">
              <strong>
                <Link 
                  href="https://www.brigadesevilla.com/"
                  className="font-semibold text-black no-underline hover:underline transition-all duration-300"
                >
                  Brigade Sevilla
                </Link>
              </strong>{" "}
              is Upcoming Luxurious residential project located at Budigere Cross,
              Bangalore built by the Brigade Group. As one of the most
              sought-after residential areas in Bangalore, the project offers
              premium eco-luxury 1, 2 and 3 BHK Apartments. Life at Brigade
              Sevilla is created for your ultimate enjoyment and limitless
              luxuries. The project is truly a class apart providing countless
              features and amenities designed flawlessly to give you a living
              experience.
            </p>
            <p className=" text-[17px]  font-normal text-black leading-[1.6] m-0">
              This is the place to come home to, that perfectly balances luxury
              and sustainability to offer you a wholesome living experience that
              is everything you expect it to be. Brigade Sevilla is surrounded by
              high profile educational institutions, premier malls and leisure
              destinations, major tech parks and SEZs, and top of the line
              hospitals and healthcare.
            </p>
            <p className=" text-[17px] font-normal text-black leading-[1.6] m-0">
              Every home at Brigade Sevilla reflects attention to detail, with
              living, dining and private areas flowing seamlessly into one
              another. Landscaped surroundings and common areas complement the
              interiors, giving residents places to relax, socialise and enjoy a
              balanced lifestyle.
            </p>
          </div>

          {/* RIGHT IMAGES */}
          <div className="relative w-full lg:w-2/5 min-h-[400px] lg:min-h-[320px] flex justify-center lg:justify-end mt-[30px] lg:mt-0">
            {/* Main Image */}
            <div className="relative w-full max-w-[360px] lg:max-w-[360px] h-[220px] lg:h-[250px] rounded-[25px] overflow-hidden shadow-[0px_5px_10px_0px_rgba(0,0,0,0.5)]">
              <Image
                src="/images/balcony-view.jpeg"
                alt="balcony view"
                fill
                className="w-full h-full object-cover"
                priority
              />
            </div>

            {/* Overlap Image */}
            <div className="absolute top-[120px] sm:top-[140px] lg:top-[170px] left-[-10px] lg:left-[-12px] w-[80%] sm:w-[320px] lg:w-[300px] h-[180px] sm:h-[200px] lg:h-[180px] rounded-[38px] sm:rounded-[40px] lg:rounded-[50px] overflow-hidden shadow-[0px_0px_29px_0px_rgba(0,0,0,0.26)] border-[8px] sm:border-[10px] border-white z-10">
              <Image
                src="/images/interior.jpeg"
                alt="interior view"
                fill
                className="w-full h-full object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}