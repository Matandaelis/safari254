import { SectionTitle } from "@/components/SectionTitle";
import Image from "next/image";
import Link from "next/link";
import { cookies } from "next/headers";
import { formatDateToYYYYMMDD } from "@/lib/utils";
import { addDays } from "date-fns";
import { getPopularHotelDestinaiton } from "@/lib/services/hotels";
import dynamic from "next/dynamic";
import { Skeleton } from "@/components/ui/skeleton";
import { MapPin, Star, Sparkles } from "lucide-react";

export const PopularHotelDestinations = dynamic(
  () => Promise.resolve(DestinationsSection),
  {
    ssr: true,
    loading: () => <HotelDestinationLoading />,
  },
);

const ratingsMock = [9.4, 9.1, 9.6, 9.2, 9.5, 9.0, 9.3, 9.7];
const reviewsCountMock = [412, 280, 520, 195, 340, 220, 310, 480];
const pricesMock = [185, 240, 320, 190, 275, 210, 350, 290];

async function DestinationsSection() {
  const hotelDestinations = await getPopularHotelDestinaiton(8);
  const timeZone = cookies().get("timeZone")?.value || "UTC";

  return (
    <section className="mx-auto w-full">
      <div className="mb-4 md:mb-6">
        <SectionTitle
          title="Popular Safari Lodges & Stays"
          subTitle="Explore guest-favorite safari camps, wilderness retreats, and premier lodges across Africa"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {hotelDestinations.map((destination, idx) => {
          const data = {
            id: destination._id || `dest-${idx}`,
            city: destination.address?.city || "Maasai Mara",
            country: destination.address?.country || "Kenya",
            image: destination.image || "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=800&auto=format&fit=crop&q=80",
            category: destination.category || "Luxury Safari Lodge",
          };

          const checkIn = addDays(
            formatDateToYYYYMMDD(new Date(), timeZone),
            2,
          );
          const checkOut = addDays(
            formatDateToYYYYMMDD(new Date(), timeZone),
            3,
          );

          const createSearchParams = new URLSearchParams();
          createSearchParams.set("city", data.city);
          createSearchParams.set("country", data.country);
          createSearchParams.set("checkIn", checkIn.getTime());
          createSearchParams.set("checkOut", checkOut.getTime());
          createSearchParams.set("rooms", "1");
          createSearchParams.set("guests", "1");

          const url = `/hotels/search/${encodeURIComponent(createSearchParams.toString())}`;
          const rating = ratingsMock[idx % ratingsMock.length];
          const reviewsCount = reviewsCountMock[idx % reviewsCountMock.length];
          const startingPrice = pricesMock[idx % pricesMock.length];

          return (
            <Link href={url} key={data.id} className="group block focus-visible:outline-none">
              <div className="flex flex-col h-full rounded-lg border border-gray-200 bg-white overflow-hidden transition-all duration-200 hover:border-gray-300 hover:shadow-md">
                {/* Image Container */}
                <div className="relative h-44 w-full overflow-hidden bg-gray-100">
                  <Image
                    src={data.image}
                    alt={`${data.city}, ${data.country}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  {/* Booking.com Style Category Badge */}
                  <span className="absolute top-2.5 left-2.5 rounded-[4px] bg-[#003580] px-2 py-0.5 text-[11px] font-bold text-white shadow-xs">
                    {data.category}
                  </span>
                </div>

                {/* Card Content (Booking.com format) */}
                <div className="flex flex-col flex-1 p-3.5 justify-between gap-3">
                  <div>
                    {/* Title */}
                    <h3 className="text-base font-bold text-[#1a1a1a] group-hover:text-[#006ce4] transition-colors line-clamp-1">
                      {data.city}, {data.country}
                    </h3>

                    {/* Location subtitle */}
                    <div className="flex items-center gap-1 text-xs text-[#595959] mt-0.5">
                      <MapPin className="h-3 w-3 text-gray-400 shrink-0" />
                      <span className="truncate">{data.city} National Park Region</span>
                    </div>

                    {/* Booking.com Green Value Prop */}
                    <div className="mt-2 text-xs font-semibold text-[#008009] flex items-center gap-1">
                      <span>✓ Free cancellation</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-gray-100 flex items-end justify-between">
                    {/* Booking.com Score Badge */}
                    <div className="flex items-center gap-1.5">
                      <span className="flex items-center justify-center rounded-[4px] rounded-br-none bg-[#003580] px-1.5 py-0.5 text-xs font-bold text-white">
                        {rating.toFixed(1)}
                      </span>
                      <div className="text-[11px] leading-tight">
                        <span className="font-bold text-[#1a1a1a] block">
                          {rating >= 9.5 ? "Exceptional" : rating >= 9.0 ? "Wonderful" : "Very Good"}
                        </span>
                        <span className="text-[#595959]">{reviewsCount} reviews</span>
                      </div>
                    </div>

                    {/* Starting Price */}
                    <div className="text-right">
                      <span className="block text-[10px] text-[#595959]">Starting from</span>
                      <span className="text-sm font-extrabold text-[#1a1a1a]">
                        ${startingPrice}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

function HotelDestinationLoading() {
  return (
    <section className="mx-auto w-full">
      <div className="mb-4 md:mb-6">
        <Skeleton className="h-8 w-64 mb-2" />
        <Skeleton className="h-4 w-96" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="rounded-lg border border-gray-200 bg-white overflow-hidden p-0">
            <Skeleton className="h-44 w-full" />
            <div className="p-3.5 space-y-2">
              <Skeleton className="h-5 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="h-4 w-1/3" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
