"use client";

import { SearchFlightsForm } from "@/components/sections/SearchFlightsForm";
import { SearchStaysForm } from "@/components/sections/SearchStaysForm";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { Bed, Plane } from "lucide-react";

export function SearchFlightsAndStaysFormShortcut({ className }) {
  return (
    <div className={cn("w-full max-w-7xl mx-auto", className)}>
      <Tabs defaultValue="hotels" className="w-full">
        {/* Booking.com Service Tab selector */}
        <div className="flex items-center justify-between mb-2">
          <TabsList className="bg-transparent p-0 flex gap-2">
            <TabsTrigger
              value="hotels"
              className="h-10 px-4 rounded-full text-xs sm:text-sm font-bold border data-[state=active]:bg-[#003580] data-[state=active]:text-white data-[state=active]:border-[#003580] text-gray-700 hover:bg-gray-100 transition-all flex items-center gap-2 shadow-xs"
            >
              <Bed className="h-4 w-4" />
              <span>Stays & Safari Lodges</span>
            </TabsTrigger>
            <TabsTrigger
              value="flights"
              className="h-10 px-4 rounded-full text-xs sm:text-sm font-bold border data-[state=active]:bg-[#003580] data-[state=active]:text-white data-[state=active]:border-[#003580] text-gray-700 hover:bg-gray-100 transition-all flex items-center gap-2 shadow-xs"
            >
              <Plane className="h-4 w-4" />
              <span>Flights</span>
            </TabsTrigger>
          </TabsList>
        </div>

        {/* Booking.com Signature 4px Solid Yellow Border Container (#febb02) */}
        <div className="rounded-xl bg-[#febb02] p-1 sm:p-1.5 shadow-2xl ring-1 ring-black/5">
          <div className="rounded-lg bg-white p-3 sm:p-4">
            <TabsContent value="hotels" className="m-0 focus-visible:outline-none">
              <SearchStaysForm />
            </TabsContent>
            <TabsContent value="flights" className="m-0 focus-visible:outline-none">
              <SearchFlightsForm />
            </TabsContent>
          </div>
        </div>
      </Tabs>
    </div>
  );
}
