import { getHomepageData } from "@/lib/homepage-data";
import { ConsultationModalProvider } from "@/components/ConsultationModal";
import { HeroSection } from "@/components/HeroSection";
import { TrustedDevelopers } from "@/components/TrustedDevelopers";
import { FeaturedProjects } from "@/components/FeaturedProjects";
import { ExploreMarkets } from "@/components/ExploreMarkets";
import { MarketIntelligence } from "@/components/MarketIntelligence";
import { AwardsSection } from "@/components/AwardsSection";
import { ConsultationBanner } from "@/components/ConsultationBanner";
import { WhyInvestoXpert } from "@/components/WhyInvestoXpert";
import { OurPresence } from "@/components/OurPresence";
import { VideoTestimonials } from "@/components/VideoTestimonials";
import { PastEvents } from "@/components/PastEvents";
import { InvestmentJourney } from "@/components/InvestmentJourney";
import { CoreValues } from "@/components/CoreValues";
import { DreamHomeBanner } from "@/components/DreamHomeBanner";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import type { ProjectSearch } from "@/lib/project-search";

/**
 * Dynamic SSR demonstration:
 * Marking this route as `force-dynamic` ensures Next.js App Router renders
 * fresh HTML on the server for each request using `getHomepageData()` before
 * hydrating only the interactive Client Component islands.
 */
export const dynamic = "force-dynamic";

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const data = await getHomepageData();
  const params = await searchParams;
  const search: ProjectSearch = {};
  for (const key of ["city", "query", "type", "mode"] as const) {
    if (typeof params[key] === "string") search[key] = params[key];
  }

  return (
    <ConsultationModalProvider>
      <main
        className="min-h-screen w-full overflow-x-clip bg-white"
        data-ssr-rendered-at={data.renderedAt}
      >
        <HeroSection />
        <TrustedDevelopers />
        <FeaturedProjects
          filters={data.projectFilters}
          cities={data.projectCities}
          projects={data.projects}
          search={search}
        />
        <ExploreMarkets cities={data.cityMarkets} />
        <MarketIntelligence insights={data.insights} />
        <AwardsSection awards={data.awards} />
        <ConsultationBanner />
        <WhyInvestoXpert features={data.trustFeatures} />
        <OurPresence offices={data.offices} />
        <VideoTestimonials testimonials={data.testimonials} />
        <PastEvents events={data.events} />
        <InvestmentJourney steps={data.journeySteps} />
        <CoreValues values={data.coreValues} />
        <DreamHomeBanner />
        <FaqSection faqs={data.faqs} />
        <Footer />
      </main>
    </ConsultationModalProvider>
  );
}
