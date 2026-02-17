import PriceCards from "@/components/price/PriceCards";
import CostingDetails from "@/components/price/CostingDetails";
export default function PriceHero() {
  return (
    <>
    <section className="bg-[#006CB6] pt-[30px] pb-[50px] W-full">
      <div className="max-w-6xl mx-auto px-4 text-center">

        {/* Heading */}
        <h2 className="text-white font-roboto font-bold text-[34px] md:text-[42px] leading-tight">
          Brigade Sevilla Price
        </h2>

        {/* Description */}
        <p className="text-white text-justify font-normal font-roboto text-[17px] leading-[1.7em] mt-4 max-w-6xl mx-auto">
          The <strong>Brigade Sevilla</strong> price is expected to be competitive and thoughtfully
          positioned for homebuyers and investors looking to own premium apartments at Budigere Cross,
          Bangalore. This upcoming residential project is set to offer well-planned 1, 2 and 3 BHK
          apartments, designed to deliver long-term value, comfort, and modern living. While the
          official price details are yet to be announced, Brigade Sevilla is anticipated to present
          attractive pre-launch benefits, making it a promising choice for those seeking quality homes
          in a fast-growing Bangalore location.
        </p>
        <PriceCards />
        <CostingDetails />
      </div>
    </section>
    </>
  );
}

