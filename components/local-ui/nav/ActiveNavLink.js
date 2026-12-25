"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import routes from "@/data/routes.json";
import { Bed, Plane, Compass, Car } from "lucide-react";

export function ActiveNavLink({ className, ...props }) {
  const pathname = usePathname();

  const isHotelsActive = pathname === "/" || pathname.startsWith(routes.hotels.path);
  const isFlightsActive = pathname.startsWith(routes.flights.path);

  return (
    <div className={cn("flex items-center gap-2 overflow-x-auto scrollbar-hide py-1", className)} {...props}>
      <Link
        href={routes.hotels.path}
        className={cn(
          "inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-full transition-all shrink-0 select-none",
          isHotelsActive
            ? "border border-white bg-white/15 text-white shadow-sm font-semibold"
            : "text-white/85 hover:bg-white/10 hover:text-white border border-transparent"
        )}
      >
        <Bed className="h-4 w-4" />
        <span>Stays & Lodges</span>
      </Link>

      <Link
        href={routes.flights.path}
        className={cn(
          "inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-full transition-all shrink-0 select-none",
          isFlightsActive
            ? "border border-white bg-white/15 text-white shadow-sm font-semibold"
            : "text-white/85 hover:bg-white/10 hover:text-white border border-transparent"
        )}
      >
        <Plane className="h-4 w-4" />
        <span>Flights</span>
      </Link>

      <Link
        href="/#safari-experiences"
        className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-full text-white/85 hover:bg-white/10 hover:text-white border border-transparent transition-all shrink-0 select-none"
      >
        <Compass className="h-4 w-4" />
        <span>Safari Tours</span>
      </Link>

      <Link
        href="/#transfers"
        className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-full text-white/85 hover:bg-white/10 hover:text-white border border-transparent transition-all shrink-0 select-none"
      >
        <Car className="h-4 w-4" />
        <span>Bush Transfers</span>
      </Link>
    </div>
  );
}
