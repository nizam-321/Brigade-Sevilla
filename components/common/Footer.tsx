import Link from "next/link";

const footerLinks = [
  { name: "Privacy Policy", href: "/privacy-policy" },
  { name: "Disclaimer", href: "/disclaimer" },
  { name: "Sitemap", href: "/sitemap_index.xml" },
  { name: "Address", href: "/address" },
  { name: "Brochure", href: "/brochure" },
];

export default function Footer() {
  return (
    <footer className=" mt-10">

      {/* Top Links */}
      <nav className="mx-auto bg-black text-white  px-4 py-6 flex flex-wrap justify-center gap-6 text-sm">
        {footerLinks.map((link) => (
          <Link key={link.href} href={link.href}>
            {link.name}
          </Link>
        ))}
      </nav>

      {/* Disclaimer */}
      <div className="bg-[#353535] pt-4 text-white mx-auto px-4 pb-8 text-[13px] leading-6 text-center">
        
        <p className="max-w-4xl text-justify mx-auto">
          ©The contents of this website are meant to provide information to the readers and are subject to change. This website is just for the purpose of information only and not to be considered as an official website. This website belongs to the official channel partner of Brigade Group. Information here including project details has been sourced from multiple sources on the best effort basis. By no stretch of imagination, the information on the website shall be construed as an advertisement and/or invitation or offer for sale. Nothing contained herein shall be deemed to constitute legal advice, solicitations or marketing. You are hereby advised to visit the relevant RERA website before taking any decision based on the contents displayed on the website. By using or accessing the website, you agree with the Disclaimer without any qualification or limitation.
        </p>
        
      </div>

    </footer>
  );
}