import { cn } from "@/lib/utils";

export function SectionTitle({ title, subTitle, className }) {
  return (
    <div className={cn("space-y-1", className)}>
      <h2 className="text-xl md:text-2xl font-bold text-[#1a1a1a] tracking-tight font-sans">
        {title}
      </h2>
      {subTitle && (
        <p className="text-sm text-[#595959] font-normal leading-relaxed">
          {subTitle}
        </p>
      )}
    </div>
  );
}
