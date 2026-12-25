import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ worldFill, otherFill, className }) {
  const isWhite = otherFill === "white" || otherFill === undefined;
  return (
    <Link
      aria-label="Matson Safaris logo. Click to go to home page"
      href="/"
      className={cn("inline-flex items-center gap-1.5 select-none tracking-tight group", className)}
    >
      <span
        className={cn(
          "text-2xl lg:text-[26px] font-black tracking-tight font-sans transition-opacity group-hover:opacity-95",
          isWhite ? "text-white" : "text-[#003580]"
        )}
      >
        Matson<span className="text-[#febb02]">.</span>
      </span>
      <span
        className={cn(
          "text-[11px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-[3px] font-sans",
          isWhite
            ? "bg-white/15 text-white border border-white/30"
            : "bg-[#003580] text-white"
        )}
      >
        Safaris
      </span>
    </Link>
  );
}


