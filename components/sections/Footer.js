import "server-only";
import { SubscribeNewsletter } from "@/components/SubscribeNewsletter";
import { QuickLinks } from "@/components/sections/QuickLinks";
import { Subscription } from "@/lib/db/models";
import { auth } from "@/lib/auth";
import Link from "next/link";
import routes from "@/data/routes.json";

export async function Footer() {
  const user = (await auth())?.user;
  let isSubscribed = false;
  if (user?.id) {
    try {
      isSubscribed = !!(await Subscription.exists({ userId: user.id }))?.subscribed;
    } catch (e) {
      isSubscribed = false;
    }
  }

  return (
    <footer className="w-full flex flex-col font-sans">
      <SubscribeNewsletter isSubscribed={isSubscribed} />
      <QuickLinks />

      {/* Booking.com Style Copyright Bar */}
      <div className="w-full bg-[#00224f] text-white/80 py-6 px-4 sm:px-6 lg:px-8 border-t border-blue-950">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p className="text-center sm:text-left text-gray-300">
            Copyright &copy; 2026 Matson Safaris&trade;. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-gray-300">
            <Link href={routes["privacy-policy"]?.path || "/privacy-policy"} className="hover:text-white hover:underline transition-colors">
              Privacy & Cookies
            </Link>
            <span>&middot;</span>
            <Link href={routes["terms-of-service"]?.path || "/terms-of-service"} className="hover:text-white hover:underline transition-colors">
              Terms & Conditions
            </Link>
            <span>&middot;</span>
            <Link href="/support" className="hover:text-white hover:underline transition-colors">
              Help & Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
