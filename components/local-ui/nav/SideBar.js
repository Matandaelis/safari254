"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetClose,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import LogoutBtn from "@/components/LogoutBtn";
import routes from "@/data/routes.json";
import { cn } from "@/lib/utils";
import {
  Menu,
  Bed,
  Plane,
  Compass,
  Car,
  CalendarCheck,
  Heart,
  User,
  CreditCard,
  Settings,
  HelpCircle,
  Building2,
  LogIn,
  UserPlus,
  Sparkles,
  ChevronRight,
  Globe,
  Coins,
  Check,
} from "lucide-react";

const CURRENCIES = [
  { code: "USD", symbol: "$", name: "US Dollar" },
  { code: "KES", symbol: "KSh", name: "Kenyan Shilling" },
  { code: "EUR", symbol: "€", name: "Euro" },
  { code: "GBP", symbol: "£", name: "British Pound" },
  { code: "ZAR", symbol: "R", name: "South African Rand" },
];

const LANGUAGES = [
  { code: "EN", name: "English", flag: "🇬🇧" },
  { code: "SW", name: "Kiswahili", flag: "🇰🇪" },
  { code: "FR", name: "Français", flag: "🇫🇷" },
  { code: "DE", name: "Deutsch", flag: "🇩🇪" },
];

export function SideBar({
  isLoggedIn = false,
  sideBarLinksUser = [],
  profileName = "",
  profilePic = "",
}) {
  const pathname = usePathname();
  const [sheetOpen, setSheetOpen] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState("USD");
  const [selectedLanguage, setSelectedLanguage] = useState("EN");

  // Load preferences from localStorage on mount
  useEffect(() => {
    try {
      const storedCurr = localStorage.getItem("safari_pref_currency");
      if (storedCurr) setSelectedCurrency(storedCurr);

      const storedLang = localStorage.getItem("safari_pref_lang");
      if (storedLang) setSelectedLanguage(storedLang);
    } catch {
      // Ignore localStorage unavailable in SSR / restricted iframe
    }
  }, []);

  const handleCurrencyChange = (curr) => {
    setSelectedCurrency(curr);
    try {
      localStorage.setItem("safari_pref_currency", curr);
    } catch {
      // Ignore
    }
  };

  const handleLanguageChange = (lang) => {
    setSelectedLanguage(lang);
    try {
      localStorage.setItem("safari_pref_lang", lang);
    } catch {
      // Ignore
    }
  };

  const isHotelActive =
    pathname === "/" || pathname?.startsWith(routes.hotels?.path || "/hotels");
  const isFlightActive = pathname?.startsWith(
    routes.flights?.path || "/flights"
  );

  return (
    <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
      <SheetTrigger asChild>
        <button
          type="button"
          aria-label="Open mobile safari navigation menu"
          className="inline-flex items-center justify-center p-2 text-white hover:bg-white/10 rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 active:scale-95"
        >
          <Menu className="h-6 w-6" />
        </button>
      </SheetTrigger>

      <SheetContent
        side="left"
        className="w-[88vw] max-w-[340px] sm:max-w-[380px] p-0 flex flex-col h-full bg-[#f8f9fa] border-r border-slate-200 shadow-2xl focus:outline-none [&>button]:text-white [&>button]:hover:text-white [&>button]:bg-white/15 [&>button]:hover:bg-white/25 [&>button]:p-1.5 [&>button]:rounded-full [&>button]:top-4 [&>button]:right-4 [&>button]:z-30"
      >
        <SheetTitle className="sr-only">Matson Safaris Navigation Menu</SheetTitle>
        <SheetDescription className="sr-only">
          Explore stays, bush flights, safari adventures, manage bookings, and configure regional settings.
        </SheetDescription>

        {/* 1. Header: Safari Navy with Brand, Profile / Guest Actions */}
        <div className="relative bg-gradient-to-br from-[#001c40] via-[#002759] to-[#003580] text-white p-5 pr-12 shrink-0 shadow-sm border-b border-white/10">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs font-black tracking-widest uppercase text-[#febb02]">
              Matson Safaris
            </span>
            <span className="inline-flex items-center gap-0.5 rounded bg-[#febb02]/20 px-1.5 py-0.2 text-[9px] font-bold text-[#febb02] border border-[#febb02]/30">
              Africa
            </span>
          </div>

          {isLoggedIn ? (
            <div className="flex items-center gap-3">
              <div className="relative h-12 w-12 rounded-full overflow-hidden border-2 border-[#febb02] bg-white/10 shrink-0 flex items-center justify-center">
                {profilePic ? (
                  <Image
                    src={profilePic}
                    alt={profileName || "User profile"}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                ) : (
                  <User className="h-6 w-6 text-white/80" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-bold text-sm text-white truncate">
                  {profileName || "Safari Explorer"}
                </p>
                <div className="mt-0.5 flex items-center gap-1">
                  <span className="inline-flex items-center gap-1 rounded bg-[#febb02] px-1.5 py-0.5 text-[10px] font-black uppercase text-[#1a1a1a]">
                    <Sparkles className="h-3 w-3 fill-current" />
                    Genius VIP
                  </span>
                  <span className="text-[11px] text-white/70">Level 2</span>
                </div>
              </div>
            </div>
          ) : (
            <div>
              <p className="font-bold text-base text-white">Karibu, Explorer!</p>
              <p className="text-xs text-white/75 mt-0.5 mb-3 leading-snug">
                Sign in to access exclusive safari rates and Genius perks.
              </p>
              <div className="flex items-center gap-2">
                <SheetClose asChild>
                  <Link
                    href={routes.login.path}
                    className="inline-flex items-center justify-center gap-1 bg-[#febb02] hover:bg-[#e5a800] text-[#1a1a1a] text-xs font-bold px-3 py-1.5 rounded shadow-xs transition-colors"
                  >
                    <LogIn className="h-3.5 w-3.5" />
                    Sign in
                  </Link>
                </SheetClose>
                <SheetClose asChild>
                  <Link
                    href={routes.signup.path}
                    className="inline-flex items-center justify-center gap-1 border border-white/40 hover:bg-white/10 text-white text-xs font-semibold px-3 py-1.5 rounded transition-colors"
                  >
                    <UserPlus className="h-3.5 w-3.5" />
                    Register
                  </Link>
                </SheetClose>
              </div>
            </div>
          )}
        </div>

        {/* 2. Scrollable Body containing section cards */}
        <div className="flex-1 overflow-y-auto px-3.5 py-4 space-y-4">
          {/* Section: Safari Travel Suite */}
          <div className="bg-white rounded-xl p-3 border border-slate-200/90 shadow-2xs">
            <div className="px-2 pb-2 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
              Safari Travel Suite
            </div>
            <nav className="space-y-1">
              <SheetClose asChild>
                <Link
                  href={routes.hotels.path}
                  className={cn(
                    "flex items-center justify-between p-2 rounded-lg text-sm transition-colors",
                    isHotelActive
                      ? "bg-[#003580]/10 text-[#003580] font-semibold"
                      : "text-slate-700 hover:bg-slate-100 font-medium"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100 text-amber-800">
                      <Bed className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="leading-tight">Stays & Lodges</p>
                      <p className="text-[11px] text-slate-400 font-normal">
                        Tented camps & wilderness villas
                      </p>
                    </div>
                  </div>
                  {isHotelActive ? (
                    <span className="text-[10px] bg-[#003580] text-white px-2 py-0.5 rounded-full font-bold">
                      Active
                    </span>
                  ) : (
                    <ChevronRight className="h-4 w-4 text-slate-400" />
                  )}
                </Link>
              </SheetClose>

              <SheetClose asChild>
                <Link
                  href={routes.flights.path}
                  className={cn(
                    "flex items-center justify-between p-2 rounded-lg text-sm transition-colors",
                    isFlightActive
                      ? "bg-[#003580]/10 text-[#003580] font-semibold"
                      : "text-slate-700 hover:bg-slate-100 font-medium"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-100 text-sky-800">
                      <Plane className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="leading-tight">Bush Flights</p>
                      <p className="text-[11px] text-slate-400 font-normal">
                        Airstrip shuttles & air transfers
                      </p>
                    </div>
                  </div>
                  {isFlightActive ? (
                    <span className="text-[10px] bg-[#003580] text-white px-2 py-0.5 rounded-full font-bold">
                      Active
                    </span>
                  ) : (
                    <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-semibold">
                      Direct
                    </span>
                  )}
                </Link>
              </SheetClose>

              <SheetClose asChild>
                <Link
                  href="/#safari-experiences"
                  className="flex items-center justify-between p-2 rounded-lg text-sm text-slate-700 hover:bg-slate-100 font-medium transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 text-emerald-800">
                      <Compass className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="leading-tight">Safari Experiences</p>
                      <p className="text-[11px] text-slate-400 font-normal">
                        Big 5 game drives & guided walks
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded font-semibold">
                    Big 5
                  </span>
                </Link>
              </SheetClose>

              <SheetClose asChild>
                <Link
                  href="/#transfers"
                  className="flex items-center justify-between p-2 rounded-lg text-sm text-slate-700 hover:bg-slate-100 font-medium transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-100 text-orange-800">
                      <Car className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="leading-tight">Bush Transfers</p>
                      <p className="text-[11px] text-slate-400 font-normal">
                        4x4 Safari Land Cruisers & drivers
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-semibold">
                    Private
                  </span>
                </Link>
              </SheetClose>
            </nav>
          </div>

          {/* Section: Safari Trips & Account */}
          <div className="bg-white rounded-xl p-3 border border-slate-200/90 shadow-2xs">
            <div className="px-2 pb-2 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
              Trips & Account
            </div>
            <nav className="space-y-1">
              <SheetClose asChild>
                <Link
                  href="/user/my_bookings"
                  className="flex items-center justify-between p-2 rounded-lg text-sm text-slate-700 hover:bg-slate-100 font-medium transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 text-blue-800">
                      <CalendarCheck className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="leading-tight">My Bookings</p>
                      <p className="text-[11px] text-slate-400 font-normal">
                        View reservations & tickets
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-slate-400" />
                </Link>
              </SheetClose>

              <SheetClose asChild>
                <Link
                  href={routes.favourites.path}
                  className="flex items-center justify-between p-2 rounded-lg text-sm text-slate-700 hover:bg-slate-100 font-medium transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-100 text-rose-700">
                      <Heart className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="leading-tight">Saved Favourites</p>
                      <p className="text-[11px] text-slate-400 font-normal">
                        Wishlist of lodges & bush camps
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-slate-400" />
                </Link>
              </SheetClose>

              {isLoggedIn && (
                <>
                  <SheetClose asChild>
                    <Link
                      href={routes.profile.path}
                      className="flex items-center justify-between p-2 rounded-lg text-sm text-slate-700 hover:bg-slate-100 font-medium transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-100 text-purple-800">
                          <User className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="leading-tight">Traveler Profile</p>
                          <p className="text-[11px] text-slate-400 font-normal">
                            Personal info & passport records
                          </p>
                        </div>
                      </div>
                      <ChevronRight className="h-4 w-4 text-slate-400" />
                    </Link>
                  </SheetClose>

                  <SheetClose asChild>
                    <Link
                      href={routes.payments.path}
                      className="flex items-center justify-between p-2 rounded-lg text-sm text-slate-700 hover:bg-slate-100 font-medium transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 text-emerald-800">
                          <CreditCard className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="leading-tight">Payment Methods</p>
                          <p className="text-[11px] text-slate-400 font-normal">
                            Cards & billing settings
                          </p>
                        </div>
                      </div>
                      <ChevronRight className="h-4 w-4 text-slate-400" />
                    </Link>
                  </SheetClose>

                  <SheetClose asChild>
                    <Link
                      href={routes.settings.path}
                      className="flex items-center justify-between p-2 rounded-lg text-sm text-slate-700 hover:bg-slate-100 font-medium transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
                          <Settings className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="leading-tight">Account Settings</p>
                          <p className="text-[11px] text-slate-400 font-normal">
                            Security & notification preferences
                          </p>
                        </div>
                      </div>
                      <ChevronRight className="h-4 w-4 text-slate-400" />
                    </Link>
                  </SheetClose>
                </>
              )}
            </nav>
          </div>

          {/* Section: Regional & Currency Switches */}
          <div className="bg-white rounded-xl p-3 border border-slate-200/90 shadow-2xs space-y-3">
            <div className="px-2 text-[10px] font-extrabold uppercase tracking-wider text-slate-400 flex items-center justify-between">
              <span>Currency & Regional</span>
              <span className="text-[10px] text-[#003580] font-bold">
                {selectedCurrency} • {selectedLanguage}
              </span>
            </div>

            {/* Currency Selector */}
            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5 px-2 text-xs font-semibold text-slate-600">
                <Coins className="h-3.5 w-3.5 text-slate-500" />
                <span>Display Currency</span>
              </div>
              <div className="grid grid-cols-5 gap-1 px-1">
                {CURRENCIES.map((curr) => {
                  const isSelected = selectedCurrency === curr.code;
                  return (
                    <button
                      key={curr.code}
                      type="button"
                      onClick={() => handleCurrencyChange(curr.code)}
                      className={cn(
                        "flex flex-col items-center justify-center py-1.5 px-1 rounded-md text-xs font-bold transition-all",
                        isSelected
                          ? "bg-[#003580] text-white shadow-xs scale-102"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      )}
                      title={`${curr.name} (${curr.symbol})`}
                    >
                      <span className="text-[10px] font-medium opacity-80">
                        {curr.symbol}
                      </span>
                      <span className="text-xs">{curr.code}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Language Selector */}
            <div className="space-y-1.5 pt-1 border-t border-slate-100">
              <div className="flex items-center gap-1.5 px-2 text-xs font-semibold text-slate-600">
                <Globe className="h-3.5 w-3.5 text-slate-500" />
                <span>Language & Region</span>
              </div>
              <div className="grid grid-cols-2 gap-1.5 px-1">
                {LANGUAGES.map((lang) => {
                  const isSelected = selectedLanguage === lang.code;
                  return (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => handleLanguageChange(lang.code)}
                      className={cn(
                        "flex items-center justify-between py-1.5 px-2.5 rounded-md text-xs transition-all",
                        isSelected
                          ? "bg-[#003580] text-white font-semibold shadow-xs"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200 font-medium"
                      )}
                    >
                      <span className="flex items-center gap-1.5">
                        <span className="text-sm">{lang.flag}</span>
                        <span>{lang.name}</span>
                      </span>
                      {isSelected && <Check className="h-3.5 w-3.5 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Section: Concierge & Partner */}
          <div className="bg-white rounded-xl p-3 border border-slate-200/90 shadow-2xs space-y-1">
            <div className="px-2 pb-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
              Concierge & Host
            </div>
            <SheetClose asChild>
              <Link
                href={routes.support.path}
                className="flex items-center justify-between p-2 rounded-lg text-sm text-slate-700 hover:bg-slate-100 font-medium transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-100 text-teal-800">
                    <HelpCircle className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="leading-tight">Safari Help & Support</p>
                    <p className="text-[11px] text-slate-400 font-normal">
                      24/7 Bush Concierge team
                    </p>
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 text-slate-400" />
              </Link>
            </SheetClose>

            <SheetClose asChild>
              <Link
                href="/#partner"
                className="flex items-center justify-between p-2 rounded-lg text-sm text-slate-700 hover:bg-slate-100 font-medium transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-100 text-indigo-800">
                    <Building2 className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="leading-tight">List Your Safari Property</p>
                    <p className="text-[11px] text-slate-400 font-normal">
                      Partner lodges, camps & air fleets
                    </p>
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 text-slate-400" />
              </Link>
            </SheetClose>
          </div>
        </div>

        {/* 3. Footer: User Logout or Brand Notes */}
        <div className="p-3.5 bg-slate-100/90 border-t border-slate-200 shrink-0">
          {isLoggedIn ? (
            <div className="space-y-2">
              <LogoutBtn
                type="button"
                className="w-full justify-center gap-2 bg-rose-600 hover:bg-rose-700 text-white font-semibold py-2 text-xs rounded-lg transition-colors"
                btnContent={<span>Sign out of Matson Safaris</span>}
                onSuccess={() => setSheetOpen(false)}
              />
              <p className="text-center text-[10px] text-slate-400">
                Logged in as {profileName || "Safari Explorer"}
              </p>
            </div>
          ) : (
            <div className="text-center text-[10px] text-slate-400 space-y-0.5">
              <p className="font-semibold text-slate-500">
                Matson Safaris &bull; East & Southern Africa
              </p>
              <p>Premier lodges, tented camps & bush expeditions</p>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
