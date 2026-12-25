"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { CheckCircle2, Star } from "lucide-react";

export function ReviewsCard({ comment, rate, reviewer, profileImage }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showToggle, setShowToggle] = useState(false);
  const textRef = useRef(null);

  useEffect(() => {
    if (textRef.current) {
      const lineHeight = parseFloat(getComputedStyle(textRef.current).lineHeight);
      const maxHeight = lineHeight * 4;
      if (textRef.current.scrollHeight > maxHeight + 2) {
        setShowToggle(true);
      } else {
        setShowToggle(false);
      }
    }
  }, [comment]);

  const score = (rate || 5) * 2; // Booking.com uses 10-point scale e.g. 9.6

  return (
    <div className="h-[360px] w-[310px] md:w-[350px] shrink-0">
      <div className="flex flex-col justify-between h-full rounded-lg border border-gray-200 bg-white p-5 shadow-xs hover:border-gray-300 hover:shadow-md transition-all duration-200">
        <div className="space-y-4">
          {/* Booking.com Reviewer Header */}
          <div className="flex items-center justify-between gap-3 border-b border-gray-100 pb-3">
            <div className="flex items-center gap-3">
              <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-[#003580] text-white flex items-center justify-center font-bold text-sm">
                {profileImage ? (
                  <Image
                    src={profileImage}
                    alt={reviewer}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <span>{(reviewer || "T").charAt(0).toUpperCase()}</span>
                )}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-[#1a1a1a] truncate">
                  {reviewer}
                </p>
                <div className="flex items-center gap-1 text-[11px] font-medium text-[#008009]">
                  <CheckCircle2 className="h-3 w-3" />
                  <span>Verified Safari Traveler</span>
                </div>
              </div>
            </div>

            {/* Booking Score Badge */}
            <span className="flex items-center justify-center rounded-[4px] rounded-br-none bg-[#003580] px-2 py-1 text-xs font-bold text-white shrink-0">
              {score.toFixed(1)}
            </span>
          </div>

          {/* Review Text */}
          <div className="relative">
            <p
              ref={textRef}
              className={cn(
                "text-sm font-normal text-[#1a1a1a] leading-relaxed",
                isExpanded ? "line-clamp-none" : "line-clamp-4"
              )}
            >
              &ldquo;{comment}&rdquo;
            </p>
            {showToggle && (
              <Button
                role="button"
                variant="link"
                className="p-0 h-auto text-xs font-bold text-[#006ce4] hover:underline mt-1"
                onClick={() => setIsExpanded(!isExpanded)}
              >
                {isExpanded ? "Read less" : "Read full review"}
              </Button>
            )}
          </div>
        </div>

        {/* Booking.com Rating stars row */}
        <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-[#595959]">
          <div className="flex items-center gap-1 text-[#febb02]">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={cn(
                  "h-3.5 w-3.5",
                  i < Math.round(rate || 5) ? "fill-[#febb02] text-[#febb02]" : "text-gray-300"
                )}
              />
            ))}
          </div>
          <span className="font-semibold text-[#1a1a1a]">Matson Safaris Guest</span>
        </div>
      </div>
    </div>
  );
}
