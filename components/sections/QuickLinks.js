import Link from "next/link";
import { Logo } from "@/components/Logo";

export function QuickLinks() {
  const links = {
    "Safari Destinations": [
      { name: "Maasai Mara, Kenya", href: "/hotels" },
      { name: "Serengeti National Park", href: "/hotels" },
      { name: "Ngorongoro Crater", href: "/hotels" },
      { name: "Kruger National Park", href: "/hotels" },
      { name: "Zanzibar Coast & Beach", href: "/hotels" },
    ],
    "Bush & Regional Flights": [
      { name: "Nairobi (NBO) Flights", href: "/flights" },
      { name: "Kilimanjaro (JRO) Flights", href: "/flights" },
      { name: "Cape Town (CPT) Flights", href: "/flights" },
      { name: "Victoria Falls (VFA) Flights", href: "/flights" },
      { name: "Zanzibar (ZNZ) Flights", href: "/flights" },
    ],
    "Property & Stay Types": [
      { name: "Luxury Safari Lodges", href: "/hotels" },
      { name: "Wilderness Tented Camps", href: "/hotels" },
      { name: "Private Game Reserves", href: "/hotels" },
      { name: "Eco Retreats & Villas", href: "/hotels" },
      { name: "All-Inclusive Safari Stays", href: "/hotels" },
    ],
    "About & Company": [
      { name: "About Matson Safaris", href: "/terms-of-service" },
      { name: "How Booking Works", href: "/terms-of-service" },
      { name: "Customer Experience", href: "/#reviews" },
      { name: "Sustainability & Conservation", href: "/terms-of-service" },
      { name: "Careers & Partners", href: "/terms-of-service" },
    ],
    "Terms & Support": [
      { name: "Customer Service Help", href: "/support" },
      { name: "Privacy & Cookie Policy", href: "/privacy-policy" },
      { name: "Terms of Service", href: "/terms-of-service" },
      { name: "Manage Bookings", href: "/user/my_bookings" },
      { name: "Security & Trust", href: "/privacy-policy" },
    ],
  };

  return (
    <div className="w-full bg-[#f5f7fa] border-t border-gray-200 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-gray-200">
          <Logo otherFill="blue" />
          <p className="text-xs text-[#595959] max-w-md">
            Matson Safaris is the premier online safari travel and booking platform, offering curated luxury stays, wilderness camps, and seamless domestic flights.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {Object.entries(links).map(([category, items]) => (
            <div key={category} className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#1a1a1a]">
                {category}
              </h3>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-xs text-[#595959] hover:text-[#006ce4] hover:underline transition-colors block"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
