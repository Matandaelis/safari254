import { SectionTitle } from "@/components/SectionTitle";
import { Star, Award, ShieldCheck, HeartHandshake } from "lucide-react";
import WebsiteReviewForm from "@/components/sections/WebsiteReviewForm";
import { auth } from "@/lib/auth";
import { getOneDoc } from "@/lib/db/getOperationDB";
import { WebsiteReviewsList } from "./WebsiteReviewsList";
import { getWebsiteReviews, getWebsiteReviewsStats } from "@/lib/services";

export async function Reviews() {
  const session = await auth();
  const userId = session?.user?.id;

  let userReview = {};
  if (userId) {
    userReview = await getOneDoc(
      "WebsiteReview",
      { userId },
      [`${userId}_hasAlreadyReviewed`],
      24 * 60 * 60,
    );
  }

  const isAuthenticated = !!session?.user;
  const hasAlreadyReviewed = Object.keys(userReview || {}).length > 0;

  const reviews = await getWebsiteReviews();
  const { satisfiedReviews, averageRating, fiveStarReviews, satisfactionRate } =
    await getWebsiteReviewsStats();

  return (
    <section className="mx-auto w-full">
      <div className="mb-6">
        <SectionTitle
          title="Guest Reviews & Verified Experiences"
          subTitle="Real ratings and feedback from travelers who booked safari stays, flights, and tours with Matson Safaris"
        />

        {/* Booking.com Rating Overview Bar */}
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {/* Overall Rating Box */}
          <div className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white p-4 shadow-xs">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[4px] rounded-br-none bg-[#003580] text-lg font-black text-white">
              {averageRating}
            </span>
            <div className="min-w-0">
              <span className="text-xs font-bold uppercase tracking-wider text-[#006ce4] block">
                Overall Score
              </span>
              <p className="text-xs text-[#595959] truncate">From {satisfiedReviews} guests</p>
            </div>
          </div>

          {/* Satisfaction Rate */}
          <div className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white p-4 shadow-xs">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-green-50 text-[#008009]">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <span className="text-base font-extrabold text-[#1a1a1a] block">
                {satisfactionRate}
              </span>
              <p className="text-xs text-[#595959]">Satisfaction rate</p>
            </div>
          </div>

          {/* 5-Star Reviews */}
          <div className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white p-4 shadow-xs">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-[#febb02]">
              <Star className="h-6 w-6 fill-current" />
            </div>
            <div>
              <span className="text-base font-extrabold text-[#1a1a1a] block">
                {fiveStarReviews}
              </span>
              <p className="text-xs text-[#595959]">5-Star ratings</p>
            </div>
          </div>

          {/* Verified Guarantee */}
          <div className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white p-4 shadow-xs">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#006ce4]">
              <Award className="h-6 w-6" />
            </div>
            <div>
              <span className="text-sm font-extrabold text-[#1a1a1a] block">
                100% Verified
              </span>
              <p className="text-xs text-[#595959]">Real safari travelers</p>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews List */}
      {reviews && reviews.length > 0 && (
        <div className="mb-10">
          <WebsiteReviewsList reviews={reviews} />
        </div>
      )}

      {/* Website Review Form for Logged-in Users */}
      {isAuthenticated && !hasAlreadyReviewed && (
        <div className="mt-8 rounded-lg border border-gray-200 bg-white p-6 shadow-xs">
          <div className="mb-4">
            <h3 className="text-lg font-bold text-[#1a1a1a]">
              Share Your Safari Experience
            </h3>
            <p className="text-xs text-[#595959]">
              Help fellow travelers make informed decisions by rating your experience with Matson Safaris
            </p>
          </div>
          <WebsiteReviewForm />
        </div>
      )}
    </section>
  );
}
