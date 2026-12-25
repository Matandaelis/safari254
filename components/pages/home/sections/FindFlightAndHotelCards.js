import { Button } from "@/components/ui/button";
import Link from "next/link";
import routes from "@/data/routes.json";
import { Plane, Bed, ArrowRight } from "lucide-react";

export function FindFlightAndHotelcards() {
  return (
    <section className="grid gap-6 md:grid-cols-2">
      {/* Flights Banner Card */}
      <div className="relative overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:shadow-md group">
        <div className="relative flex h-[380px] sm:h-[420px] flex-col justify-end p-6 sm:p-8 bg-flight-header bg-cover bg-center text-white">
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent transition-opacity" />
          
          <div className="relative z-10 space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#003580] px-2.5 py-1 text-xs font-bold text-white shadow-xs">
              <Plane className="h-3.5 w-3.5" />
              <span>Bush & Domestic Flights</span>
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Fly to Remote Safari Airstrips
            </h3>
            <p className="text-sm text-gray-200 max-w-md leading-relaxed">
              Book domestic flights directly connecting Nairobi, Kilimanjaro, Serengeti, Zanzibar, and Cape Town with trusted carriers.
            </p>
            <div className="pt-2">
              <Button asChild className="bg-[#006ce4] hover:bg-[#0057b8] text-white font-bold rounded-[4px] px-5 py-2.5 shadow-md">
                <Link href={routes.flights.path} className="inline-flex items-center gap-2">
                  <span>Search Flights</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Safari Lodges Banner Card */}
      <div className="relative overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:shadow-md group">
        <div className="relative flex h-[380px] sm:h-[420px] flex-col justify-end p-6 sm:p-8 bg-stay-header bg-cover bg-center text-white">
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent transition-opacity" />
          
          <div className="relative z-10 space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#febb02] px-2.5 py-1 text-xs font-bold text-[#1a1a1a] shadow-xs">
              <Bed className="h-3.5 w-3.5" />
              <span>Wilderness Lodges & Camps</span>
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Exceptional Safari Stays
            </h3>
            <p className="text-sm text-gray-200 max-w-md leading-relaxed">
              From five-star Maasai Mara tented villas to oceanfront retreats in Cape Town, discover premier accommodations with free cancellation.
            </p>
            <div className="pt-2">
              <Button asChild className="bg-[#006ce4] hover:bg-[#0057b8] text-white font-bold rounded-[4px] px-5 py-2.5 shadow-md">
                <Link href={routes.hotels.path} className="inline-flex items-center gap-2">
                  <span>Discover Lodges</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
