import Link from "next/link";
import Image from "next/image";

const propertyTypes = [
  {
    name: "Luxury Safari Lodges",
    count: "420 lodges",
    image: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=800&auto=format&fit=crop&q=80",
    href: "/hotels",
  },
  {
    name: "Tented Wilderness Camps",
    count: "385 camps",
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&auto=format&fit=crop&q=80",
    href: "/hotels",
  },
  {
    name: "Private Game Reserves",
    count: "140 reserves",
    image: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=800&auto=format&fit=crop&q=80",
    href: "/hotels",
  },
  {
    name: "Safari Villas & Retreats",
    count: "215 villas",
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&auto=format&fit=crop&q=80",
    href: "/hotels",
  },
  {
    name: "Eco Bush Camps",
    count: "95 camps",
    image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&auto=format&fit=crop&q=80",
    href: "/hotels",
  },
];

export function BrowsePropertyTypes() {
  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
          Browse by property type
        </h2>
        <p className="text-sm text-slate-600">
          Find stays that match your travel style
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {propertyTypes.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className="group block overflow-hidden rounded-xl border border-slate-200 bg-white transition-all hover:shadow-md hover:border-slate-300"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
              <Image
                src={item.image}
                alt={item.name}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="p-3">
              <h3 className="font-bold text-slate-900 group-hover:text-[#006ce4] transition-colors text-base">
                {item.name}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {item.count}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
