import Image from "next/image";
import { Button } from "@/components/ui/button";
import { LikeButton } from "@/components/local-ui/likeButton";
import airlinesLogos from "@/data/airlinesLogos";
import { RATING_SCALE } from "@/lib/constants";
import { minutesToHMFormat } from "@/lib/utils";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { multiSegmentCombinedFareBreakDown } from "@/lib/db/schema/flightItineraries";
import NoSSR from "@/components/helpers/NoSSR";
import ShowTimeInClientSide from "@/components/helpers/ShowTimeInClientSide";
import { Plane, ChevronRight, Luggage, Clock, Check } from "lucide-react";

export function FlightResultCard({ data, searchState, metaData }) {
  let flightSegments = data.segmentIds;

  const { fareBreakdowns, total } = multiSegmentCombinedFareBreakDown(
    data.segmentIds,
    searchState.passengers,
    metaData.flightClass,
  );
  const totalPrice = Object.values(fareBreakdowns).reduce(
    (acc, item) => acc + +item.totalBeforeDiscount,
    0,
  );
  const discountedPrice = total;
  const hasDiscount = totalPrice !== discountedPrice;

  const dateTimestamp = new Date(data.date).getTime();
  const firstSegment = flightSegments[0];
  const lastSegment = flightSegments[flightSegments.length - 1];
  const isDirect = flightSegments.length === 1;

  // Booking score conversion
  const flightRating = data?.ratingReviews?.rating || 4.5;
  const bookingScore = flightRating > 5 ? flightRating : (flightRating * 2);

  return (
    <div
      className={cn(
        "group relative rounded-lg border border-gray-200 bg-white p-4 sm:p-5 shadow-xs hover:border-gray-300 hover:shadow-md transition-all flex flex-col lg:flex-row gap-5 justify-between",
        metaData.isExpired && "opacity-50",
      )}
    >
      {metaData.isExpired && (
        <span className="absolute left-3 top-3 z-10 rounded-[4px] bg-[#d4111e] px-2 py-0.5 text-xs font-bold text-white shadow-xs">
          Expired
        </span>
      )}

      {/* Left/Middle Content: Airline & Flight Schedule */}
      <div className="flex-1 space-y-4">
        {/* Airline Header Bar */}
        <div className="flex items-center justify-between gap-4 border-b border-gray-100 pb-3">
          <div className="flex items-center gap-3">
            <div className="relative h-9 w-20 overflow-hidden shrink-0 flex items-center justify-center bg-gray-50 rounded p-1">
              {airlinesLogos[data?.carrierInCharge._id] ? (
                <Image
                  width={80}
                  height={36}
                  className="max-h-full max-w-full object-contain"
                  src={airlinesLogos[data?.carrierInCharge._id]}
                  alt={data?.carrierInCharge._id || "Airline"}
                />
              ) : (
                <Plane className="h-5 w-5 text-[#003580]" />
              )}
            </div>
            <div>
              <span className="text-sm font-bold text-[#1a1a1a] block leading-tight">
                {data?.carrierInCharge?.name || data?.carrierInCharge?._id}
              </span>
              <span className="text-xs text-[#595959]">
                Flight {data.flightCode} · {metaData.flightClass || "Economy"}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="text-right hidden sm:block">
              <span className="text-xs font-semibold text-[#1a1a1a] block">
                {data.ratingReviews.totalReviews} reviews
              </span>
            </div>
            <span className="flex h-7 w-7 items-center justify-center rounded-[4px] rounded-br-none bg-[#003580] text-xs font-black text-white shrink-0">
              {bookingScore.toFixed(1)}
            </span>
          </div>
        </div>

        {/* Flight Segments Timeline */}
        <div className="space-y-4">
          {flightSegments.map((segment, index) => {
            const availableSeatsCount = data.availableSeatsCount?.find(
              (el) => el.segmentId === segment._id,
            )?.availableSeats || 4;

            return (
              <div key={segment.from.airport.iataCode + index} className="space-y-2">
                <div className="flex items-center justify-between gap-2 sm:gap-6">
                  {/* Departure Block */}
                  <div className="min-w-[90px] sm:min-w-[120px]">
                    <div className="text-lg sm:text-xl font-black text-[#1a1a1a]">
                      <NoSSR fallback={"--:--"}>
                        <ShowTimeInClientSide
                          date={new Date(segment?.from?.scheduledDeparture)}
                          formatStr="hh:mm aaa"
                        />
                      </NoSSR>
                    </div>
                    <div className="text-xs font-bold text-[#006ce4]">
                      {segment?.from?.airport?.iataCode}
                    </div>
                    <div className="text-[11px] text-[#595959] truncate max-w-[120px]">
                      {segment?.from?.airport?.city || segment?.from?.airport?.name}
                    </div>
                  </div>

                  {/* Flight Duration & Line Indicator */}
                  <div className="flex-1 flex flex-col items-center px-2">
                    <span className="text-xs text-[#595959] font-medium flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      <span>{minutesToHMFormat(+segment?.durationMinutes)}</span>
                    </span>
                    <div className="w-full flex items-center gap-1 my-1">
                      <div className="h-2 w-2 rounded-full border-2 border-[#003580] bg-white shrink-0" />
                      <div className="h-[2px] w-full bg-gray-300 relative">
                        {!isDirect && (
                          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-2 w-2 rounded-full bg-amber-500" />
                        )}
                      </div>
                      <div className="h-2 w-2 rounded-full bg-[#003580] shrink-0" />
                    </div>
                    <span className={cn("text-[11px] font-bold", isDirect ? "text-[#008009]" : "text-amber-600")}>
                      {isDirect ? "Direct flight" : `${flightSegments.length - 1} stop`}
                    </span>
                  </div>

                  {/* Arrival Block */}
                  <div className="min-w-[90px] sm:min-w-[120px] text-right">
                    <div className="text-lg sm:text-xl font-black text-[#1a1a1a]">
                      <NoSSR fallback={"--:--"}>
                        <ShowTimeInClientSide
                          date={new Date(segment?.to?.scheduledArrival)}
                          formatStr="hh:mm aaa"
                        />
                      </NoSSR>
                    </div>
                    <div className="text-xs font-bold text-[#006ce4]">
                      {segment?.to?.airport?.iataCode}
                    </div>
                    <div className="text-[11px] text-[#595959] truncate max-w-[120px] ml-auto">
                      {segment?.to?.airport?.city || segment?.to?.airport?.name}
                    </div>
                  </div>
                </div>

                {/* Layover warning if any */}
                {index !== flightSegments.length - 1 && (
                  <div className="rounded bg-amber-50 px-3 py-1.5 text-xs text-amber-800 flex items-center justify-between">
                    <span>
                      Connection in {segment.to.airport.city} ({segment.to.airport.iataCode})
                    </span>
                    <span className="font-semibold">
                      {minutesToHMFormat(
                        data?.layovers?.find(
                          (layover) => +layover.fromSegmentIndex === index,
                        )?.durationMinutes,
                      )} layover
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Inclusions badge bar */}
        <div className="flex flex-wrap items-center gap-3 pt-2 text-xs text-[#008009] font-medium">
          <span className="flex items-center gap-1">
            <Check className="h-3.5 w-3.5 stroke-[3]" />
            <span>Cabin bag included</span>
          </span>
          <span className="flex items-center gap-1">
            <Check className="h-3.5 w-3.5 stroke-[3]" />
            <span>Free seat allocation at check-in</span>
          </span>
        </div>
      </div>

      {/* Right Column: Pricing & Booking CTA */}
      <div className="flex flex-col justify-between items-end shrink-0 lg:w-[220px] pt-4 lg:pt-0 border-t lg:border-t-0 lg:border-l border-gray-100 lg:pl-5">
        <div className="flex items-center justify-between w-full lg:justify-end gap-2">
          <span className="text-xs text-[#595959] lg:hidden">Save flight</span>
          <div className="bg-gray-50 hover:bg-gray-100 rounded-full p-1.5 transition-colors">
            <LikeButton
              isBookmarked={metaData?.isBookmarked}
              keys={{
                flightId: data?._id,
                searchState: searchState,
              }}
              flightOrHotel={"flight"}
            />
          </div>
        </div>

        <div className="mt-4 lg:mt-auto text-right w-full space-y-1">
          <span className="text-xs text-[#595959] block">Total fare for all passengers</span>

          <div className="flex items-center justify-end gap-1.5">
            {hasDiscount && (
              <span className="text-xs text-[#595959] line-through">
                ${(+totalPrice).toFixed(2)}
              </span>
            )}
            <span className="text-2xl font-black text-[#1a1a1a]">
              ${(+discountedPrice).toFixed(2)}
            </span>
          </div>

          <span className="text-[11px] text-[#595959] block">
            Includes all mandatory taxes & fees
          </span>

          {/* Seat Urgency */}
          <p className="text-xs font-bold text-[#d4111e] pt-1">
            Limited seats at this fare
          </p>

          {/* View Flight CTA */}
          <div className="pt-2">
            <Button className="w-full bg-[#006ce4] hover:bg-[#0057b8] text-white font-bold rounded-[4px] h-10 px-4 text-sm shadow-xs" asChild>
              <Link
                target="_blank"
                href={`/flights/${data.flightCode}_${dateTimestamp}`}
                className="inline-flex items-center justify-center gap-1"
              >
                <span>See flight</span>
                <ChevronRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
