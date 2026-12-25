import { SearchStaysForm } from "@/components/sections/SearchStaysForm";
import { RecentSearches } from "@/components/sections/RecentSearches";
import { auth } from "@/lib/auth";
import { getRecentSearches } from "@/lib/services";
import { PopularHotelDestinations } from "@/components/pages/hotels/sections/PopularHotelDestinations";
import { BrowsePropertyTypes } from "@/components/pages/home/sections/BrowsePropertyTypes";
import { Bed, ShieldCheck, Sparkles, Compass } from "lucide-react";
import Link from "next/link";
import routes from "@/data/routes.json";

export default async function HotelsPage() {
  const session = await auth();
  const isLoggedIn = !!session?.user;

  const recentSearches = isLoggedIn
    ? await getRecentSearches(session?.user?.id, "hotel", 10)
    : [];

  return (
    <div className="min-h-screen bg-[#f5f7fa]">
      {/* Booking.com Stays Signature Hero (#003580) */}
      <section className="bg-[#003580] text-white pt-8 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white backdrop-blur-xs">
            <Bed className="h-3.5 w-3.5" />
            <span>Matson Stays & Wilderness Retreats</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white">
            Find your next safari lodge or wilderness retreat
          </h1>
          <p className="text-base sm:text-lg text-white/90 max-w-2xl font-normal leading-relaxed">
            Search low rates on luxury safari tents, five-star lodges, ocean villas, and private game reserves across Africa.
          </p>
        </div>
      </section>

      {/* Booking.com Search Bar with Yellow Container */}
      <div className="-mt-8 px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="max-w-7xl mx-auto rounded-xl bg-[#febb02] p-1 sm:p-1.5 shadow-2xl">
          <div className="rounded-lg bg-white p-4 sm:p-6">
            <div className="mb-4 text-base font-bold text-[#1a1a1a] flex items-center gap-2">
              <Bed className="h-5 w-5 text-[#006ce4]" />
              <span>Where are you going?</span>
            </div>
            <SearchStaysForm />
          </div>
        </div>
      </div>

      {/* Stays Value Props */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white p-3.5 shadow-xs">
            <ShieldCheck className="h-5 w-5 text-[#008009] shrink-0" />
            <div className="text-xs">
              <span className="font-bold text-[#1a1a1a] block">Free Cancellation</span>
              <span className="text-[#595959]">Cancel free on most rooms if your plans change</span>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white p-3.5 shadow-xs">
            <Compass className="h-5 w-5 text-[#006ce4] shrink-0" />
            <div className="text-xs">
              <span className="font-bold text-[#1a1a1a] block">2,000+ Verified Safari Camps</span>
              <span className="text-[#595959]">Maasai Mara, Serengeti, Kruger & Cape Town</span>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white p-3.5 shadow-xs">
            <Sparkles className="h-5 w-5 text-[#febb02] shrink-0" />
            <div className="text-xs">
              <span className="font-bold text-[#1a1a1a] block">Genius Member Discounts</span>
              <span className="text-[#595959]">Save 10% or more with a free Matson account</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Sections */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-12 mb-16">
        {isLoggedIn && <RecentSearches searchesArr={recentSearches} />}
        <BrowsePropertyTypes />
        <PopularHotelDestinations />
      </main>
    </div>
  );
}
