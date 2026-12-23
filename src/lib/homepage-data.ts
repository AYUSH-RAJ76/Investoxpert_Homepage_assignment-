import { HOMEPAGE_DATA } from "@/data/homepage";
import type { HomepageData } from "@/types/homepage";

/**
 * Server-side data loader executed inside the Next.js App Router Server Component.
 * In production, this function fetches live listings, market trends, and office
 * details directly from a CMS or API on the server—zero client waterfall required.
 */
export async function getHomepageData(): Promise<HomepageData> {
  return {
    ...HOMEPAGE_DATA,
    renderedAt: new Date().toISOString(),
  };
}
