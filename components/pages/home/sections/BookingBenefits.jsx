import { ShieldCheck, CalendarCheck, Headphones, CreditCard } from "lucide-react";

const benefits = [
  {
    icon: CalendarCheck,
    title: "Free cancellation",
    description: "Stay flexible with free cancellation on most rooms and properties.",
  },
  {
    icon: ShieldCheck,
    title: "Over 2,000,000 properties",
    description: "Hotels, apartments, luxury villas, resorts, and vacation rentals worldwide.",
  },
  {
    icon: Headphones,
    title: "24/7 Customer Service",
    description: "Reach our dedicated multilingual travel support team day or night.",
  },
  {
    icon: CreditCard,
    title: "No hidden booking fees",
    description: "Clear and upfront pricing with taxes, service charges, and fees included.",
  },
];

export function BookingBenefits() {
  return (
    <section className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {benefits.map((benefit) => {
          const Icon = benefit.icon;
          return (
            <div
              key={benefit.title}
              className="flex items-start gap-4 rounded-xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all hover:shadow-md"
            >
              <div className="rounded-lg bg-[#e7f1fd] p-3 text-[#006ce4] shrink-0">
                <Icon className="h-6 w-6" />
              </div>
              <div className="space-y-1">
                <h3 className="font-bold text-slate-900 text-sm">
                  {benefit.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
