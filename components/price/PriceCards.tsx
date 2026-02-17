import PriceCard from "./PriceCard";

const priceData = [
  {
    title: "1 BHK",
    size: "705 – 740 sq.ft.",
    price: "₹95 Lakhs Onwards*",
  },
  {
    title: "2 BHK",
    size: "1380 – 1445 sq.ft.",
    price: "₹1.74 Cr Onwards*",
  },
   {
    title: "3 BHK + 2T",
    size: "Size: 1380 – 1445 sq.ft.",
    price: "₹ 1.74 Cr Onwards*",
  },
  {
    title: "3 BHK + 3T",
    size: "1720 – 1750 sq.ft.",
    price: "Price: ₹ 2.11 Cr Onwards*",
  },
    {
    title: "3 BHK + 3T",
    size: "1990 – 2010 sq.ft.",
    price: "₹Price: ₹ 2.54 Cr Onwards*",
  },

];

export default function PriceCards() {
  return (
<section className="max-w-6xl mx-auto px-4 py-12">
  <div className="flex flex-wrap justify-center gap-10">
    {priceData.map((item, i) => (
      <PriceCard key={i} {...item} />
    ))}
  </div>
</section>
  );
}