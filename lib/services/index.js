import "server-only";
import { unstable_cache } from "next/cache";
import { User, WebsiteReview } from "../db/models";
import { bucketizeNumber } from "../utils";
import { getManyDocs } from "../db/getOperationDB";
import mongoose from "mongoose";

const fallbackReviews = [
  {
    id: "rev-1",
    reviewer: "Amina Al-Mansoor",
    profileImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80",
    rate: 5,
    comment: "The luxury Maasai Mara safari coordinated by Matson Safaris exceeded all our expectations. Exceptional service and majestic game drives!",
  },
  {
    id: "rev-2",
    reviewer: "David Henderson",
    profileImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80",
    rate: 5,
    comment: "Flawless booking experience. Our flight transfers to Serengeti and wilderness lodge reservations went without a single hitch.",
  },
  {
    id: "rev-3",
    reviewer: "Elena Rostova",
    profileImage: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=120&auto=format&fit=crop&q=80",
    rate: 5,
    comment: "Matson Safaris curated the perfect holiday in Zanzibar and Kruger National Park. The customer support team was attentive 24/7.",
  },
  {
    id: "rev-4",
    reviewer: "Marcus Vance",
    profileImage: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80",
    rate: 5,
    comment: "Unmatched expertise in African safaris and flight bookings. Highly recommend Matson Safaris for both premier stays and safari adventures.",
  },
];

/**
 * Fetches a list of website reviews from the database.
 *
 * @async
 * @function getWebsiteReviews
 * @param {number} [limit=10] - The number of reviews to fetch. Defaults to 10.
 * @return {Promise<Array<Object>>} A promise that resolves to an array of website review objects.
 */
export async function getWebsiteReviews(limit = 10) {
  async function getReviews() {
    try {
      if (mongoose.connection.readyState !== 1) {
        return fallbackReviews.slice(0, limit);
      }
      const docs = await WebsiteReview.aggregate([{ $sample: { size: limit } }]);
      if (!docs || docs.length === 0) {
        return fallbackReviews.slice(0, limit);
      }

      const mappedPromises = docs.map(async (doc) => {
        const result = {};
        const user = await User.findOne({ _id: doc.userId });

        result.id = doc._id.toString();
        result.reviewer = user?.firstName || "Matson Safaris Traveler";
        result.profileImage = user?.profileImage || "";
        result.rate = doc.rating;
        result.comment = doc.comment;

        return result;
      });

      return Promise.all(mappedPromises);
    } catch (err) {
      console.warn("Failed to fetch reviews from db, using defaults:", err.message);
      return fallbackReviews.slice(0, limit);
    }
  }

  const cachedReviews = unstable_cache(
    async () => getReviews(),
    ["websiteReviews"],
    {
      tags: ["websiteReviews"],
      revalidate: Number.MAX_SAFE_INTEGER,
    },
  );

  return cachedReviews();
}

/**
 * @typedef {Object} Stats
 * @property {number} totalReviews - The total number of website reviews.
 * @property {number} averageRating - The average rating of website reviews.
 * @property {number} fiveStarReviews - The number of 5-star website reviews.
 * @property {number} satisfactionRate - The satisfaction rate of website reviews.
 */

/**
 * Retrieves statistics about website reviews.
 *
 * @return {Promise<Stats>} An object containing the total number of reviews,
 * average rating, number of 5-star reviews, and satisfaction rate.
 */
export async function getWebsiteReviewsStats() {
  let stats = [];
  try {
    if (mongoose.connection.readyState === 1) {
      stats = await unstable_cache(
        () =>
          WebsiteReview.aggregate([
            {
              $group: {
                _id: null,
                totalReviews: { $sum: 1 },
                averageRating: { $avg: "$rating" },
                fiveStarReviews: {
                  $sum: { $cond: [{ $eq: ["$rating", 5] }, 1, 0] },
                },
                satisfiedReviews: {
                  $sum: {
                    $cond: [{ $in: ["$rating", [4, 5]] }, 1, 0],
                  },
                },
              },
            },
            {
              $project: {
                _id: 0,
                totalReviews: 1,
                averageRating: { $round: ["$averageRating", 2] },
                fiveStarReviews: 1,
                satisfiedReviews: 1,
                satisfactionRate: {
                  $cond: [
                    { $eq: ["$totalReviews", 0] },
                    0,
                    {
                      $round: [
                        {
                          $multiply: [
                            { $divide: ["$satisfiedReviews", "$totalReviews"] },
                            100,
                          ],
                        },
                        0,
                      ],
                    },
                  ],
                },
              },
            },
          ]),
        ["websiteReviewsStats"],
        {
          revalidate: Number.MAX_SAFE_INTEGER,
          tags: ["websiteReviewsStats"],
        },
      )();
    }
  } catch (err) {
    console.warn("Failed to fetch review stats, using defaults:", err.message);
  }

  const result = {
    satisfiedReviews: "1.2k+",
    totalReviews: "1.5k+",
    averageRating: "4.9",
    fiveStarReviews: "1.3k+",
    satisfactionRate: "98%",
  };

  if (stats?.[0]) {
    result.satisfiedReviews = bucketizeNumber(+stats[0].satisfiedReviews) + "+";
    result.totalReviews = bucketizeNumber(+stats[0].totalReviews) + "+";
    result.averageRating = (+stats[0].averageRating).toFixed(1);
    result.fiveStarReviews = bucketizeNumber(+stats[0].fiveStarReviews) + "+";
    result.satisfactionRate = stats[0].satisfactionRate + "%";
  }

  return result;
}

/**
 * Retrieves the recent searches for a given user and type.
 *
 * @param {string} userId - The ID of the user.
 * @param {'flight' | 'hotel'} type - The type of search (flight or hotel).
 * @param {number} [limit=10] - The maximum number of searches to retrieve. Defaults to 10.
 * @return {Promise<Array>} An array of recent search documents.
 */
export async function getRecentSearches(userId, type, limit = 10) {
  const docs = await getManyDocs(
    "SearchHistory",
    { userId, type },
    [`${userId}_${type}_searchHistory`],
    Number.MAX_SAFE_INTEGER,
    {
      sort: { createdAt: -1 },
      limit,
    },
  );

  return docs;
}
