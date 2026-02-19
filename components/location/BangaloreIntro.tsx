import Link from "next/link";
import { Open_Sans } from "next/font/google";

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400"], 
  fallback: ["sans-serif"],
});


export default function BangaloreIntro() {
  return (
    <section className="py-8 mb-6">
      <div className="max-w-6xl mx-auto px-4">

        <h2 className="text-center font-roboto font-bold  text-[28px] md:text-[36px] lg:text-[42px] text-black">
          Bangalore – ‘The Silicon Valley of India’
        </h2>

        <div className={`mt-4 ${openSans.className} text-[17px] leading-[26px] text-black text-justify space-y-5`}>
          
          <p>
            <Link
              href="https://en.wikipedia.org/wiki/Bengaluru"
              target="_blank"
              rel="noopener noreferrer"
            >
              Bangalore
            </Link>, also known as Bengaluru, is one of India’s most dynamic metropolitan cities and a preferred destination for real estate investment. Renowned as the country’s leading IT and innovation hub, Bangalore hosts a vast ecosystem of technology parks, multinational companies, startups, and research institutions. This strong economic foundation continues to attract professionals, entrepreneurs, and investors from across India and abroad, driving consistent demand for residential properties.
          </p>

          <p>
            The city’s real estate market has shown long-term resilience and steady growth, supported by continuous infrastructure development and urban expansion. Well-planned road networks, metro rail connectivity, and upcoming infrastructure projects have significantly improved accessibility across key residential and commercial zones. Areas in East Bangalore, in particular, have emerged as prominent growth corridors due to their proximity to IT hubs and availability of new residential developments.
          </p>

          <p>
            Bangalore also stands out for its well-established social infrastructure. The city is home to reputed educational institutions, world-class healthcare facilities, premium shopping malls, and diverse entertainment options. This comprehensive ecosystem enhances the quality of life and makes Bangalore a preferred choice for families, working professionals, and long-term residents seeking a balanced urban lifestyle.
          </p>

          <p>
            From an investment perspective, Bangalore continues to be one of the most stable real estate markets in India. Factors such as sustained job creation, strong rental demand, and expanding suburban micro-markets contribute to healthy capital appreciation. The city’s ability to adapt to economic shifts while maintaining growth makes it a reliable destination for property buyers looking for both end-use and long-term returns.
          </p>

          <p>
            With its blend of economic strength, infrastructure growth, and lifestyle advantages, Bangalore remains a top-ranking city for residential investment. As the city continues to expand beyond its traditional boundaries, emerging locations are gaining attention for offering better value, future growth potential, and improved living environments within the broader Bangalore real estate landscape.
          </p>

        </div>
      </div>
    </section>
  );
}