type ConnectivityCardProps = {
  title: string;
  items: string[];
};

function ConnectivityCard({ title, items }: ConnectivityCardProps) {
  return (
    <div className="bg-white p-6 min-h-[280px] text-center">
      <h3 className="font-roboto text-[26px] font-semibold underline mb-4">
        {title}
      </h3>

      <ul className="space-y-2 text-left font-openSans text-[17px]">
        {items.map((item, index) => (
          <li key={index}>• {item}</li>
        ))}
      </ul>
    </div>
  );
}

export default function Connectivity() {
  return (
    <section className="bg-[#DBDBDB] py-10">
      <div className="max-w-6xl mx-auto px-4">

        {/* Heading */}
        <h2 className="text-center font-roboto font-bold text-[28px] md:text-[36px] lg:text-[42px] text-black">
          Brigade Sevilla Connectivity
        </h2>

        {/* Paragraph */}
        <p className="mt-4 text-center font-openSans text-[17px] leading-[26px] text-black max-w-6xl mx-auto">
         The connectivity around Brigade Sevilla ensures effortless access to major destinations across Bangalore. The location is well linked to key IT hubs, important roads, and rapidly developing infrastructure, making daily travel smooth and convenient. With schools, hospitals, malls, and workplaces situated within short driving distances, the area offers a perfect balance of accessibility and comfort. Whether commuting for work or stepping out for essentials, residents benefit from a well-connected neighbourhood that enhances everyday living.
        </p>

        {/* FIRST ROW - 2 Cards */}
        <div className="mt-10 grid md:grid-cols-2 gap-6">

          <ConnectivityCard
            title="Key Connectivity"
            items={[
              "Whitefield – Approx. 10 km",
              "KR Puram – Approx. 12 km",
              "Old Madras Road – Approx. 6 km",
              "Hoodi Junction – Approx. 11 km",
              "Kempegowda International Airport – Approx. 30 km",
            ]}
          />

          <ConnectivityCard
            title="Nearby Schools & Colleges"
            items={[
              "Vibgyor High School – Approx. 4 km",
              "National Public School – Approx. 11 km",
              "Delhi Public School – Approx. 12 km",
              "New Baldwin International School – Approx. 9 km",
              "East Point College – Approx. 10 km",
            ]}
          />

        </div>

        {/* SECOND ROW - 3 Cards */}
        <div className="mt-6 grid md:grid-cols-3 gap-6">

          <ConnectivityCard
            title="Hospitals Nearby"
            items={[
              "Manipal Hospital – Approx. 12 km",
              "Sathya Sai Hospital – Approx. 14 km",
              "Cloudnine Hospital – Approx. 13 km",
              "Vydehi Hospital – Approx. 15 km",
            ]}
          />

          <ConnectivityCard
            title="IT & Work Hubs Nearby"
            items={[
              "Whitefield ITPL – Approx. 13 km",
              "Bagmane Tech Park – Approx. 16 km",
              "EPIP Zone – Approx. 14 km",
              "KR Puram IT Corridor – Approx. 12 km",
            ]}
          />

          <ConnectivityCard
            title="Shopping & Entertainment"
            items={[
              "Phoenix Marketcity – Approx. 14 km",
              "VR Bengaluru – Approx. 13 km",
              "Park Square Mall – Approx. 12 km",
              "Forum Mall – Approx. 15 km",
            ]}
          />

        </div>

      </div>
    </section>
  );
}