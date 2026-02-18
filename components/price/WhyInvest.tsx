import { Open_Sans } from "next/font/google";

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "700"],
  fallback: ["sans-serif"],
});

export default function WhyInvest() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-10">
      <h2 className="text-center font-roboto font-bold text-[28px] md:text-[36px] lg:text-[42px] text-black">
        Why to Invest in Brigade Sevilla
      </h2>

      <div className={`mt-6 ${openSans.className} text-[17px] leading-[26px] text-black text-justify leading-relaxed break-words space-y-5`}>
        <p>
          Investing in Brigade Sevilla presents an opportunity to own a home in
          one of East Bangalore’s steadily developing residential locations.
          Positioned at Budigere Cross, the area continues to attract attention
          due to expanding infrastructure, improved road connectivity, and
          growing residential demand. These factors contribute to long-term
          value appreciation and make the location appealing for both homebuyers
          and investors.
        </p>

        <p>
          The surrounding region offers seamless access to key IT corridors,
          employment hubs, and social infrastructure, enhancing daily
          convenience and rental potential. With a well-planned residential
          environment and increasing demand for quality housing in this part of
          Bangalore, Brigade Sevilla stands out as a promising option for those
          seeking a balanced mix of lifestyle benefits and future growth.
        </p>

        <p className="font-bold">Key Investment Highlights</p>

        <ul className="list-disc pl-5 ">
          <li>
            Located at Budigere Cross, a rapidly developing residential corridor
            in East Bangalore
          </li>
          <li>
            Strong connectivity to Whitefield, KR Puram, and major IT hubs
          </li>
          <li>Growing infrastructure supporting long-term appreciation</li>
          <li>Increasing demand for quality residential developments</li>
          <li>
            Suitable for both end-use living and long-term investment potential
          </li>
        </ul>

        <p>
          In addition to location and connectivity advantages, the surrounding
          neighbourhood is witnessing steady growth in social and commercial
          infrastructure, which further strengthens the investment appeal. The
          presence of established schools, healthcare facilities, shopping
          destinations, and employment zones nearby enhances liveability and
          supports consistent housing demand. Such factors play a crucial role
          in sustaining rental interest and long-term capital appreciation.
        </p>

        <p>
          From an investment perspective, this address benefits from being part
          of a low-density growth corridor compared to saturated parts of the
          city. As development progresses in and around Budigere Cross, early
          investors stand to benefit from gradual price appreciation driven by
          infrastructure upgrades and increasing residential preference. The
          overall planning and community-focused environment also make it a
          suitable option for buyers looking at long-term ownership rather than
          short-term gains.
        </p>

        <p className="font-bold ">Additional Investment Advantages</p>

        <ul className="list-disc pl-5">
          <li>
            Emerging residential zone with comparatively better growth potential
          </li>
          <li>
            Proximity to established and upcoming infrastructure developments
          </li>
          <li>
            Balanced demand from end-users and tenants ensuring stable returns
          </li>
          <li>
            Less congestion compared to core city areas, enhancing long-term
            desirability
          </li>
          <li>Opportunity to enter at an early stage of area growth cycle</li>
        </ul>

        <p>
          This combination of strategic location, improving infrastructure, and
          sustained demand positions Brigade Sevilla as a well-considered choice
          for those looking to invest with a long-term outlook in Bangalore’s
          evolving real estate landscape.
        </p>
      </div>
    </section>
  );
}