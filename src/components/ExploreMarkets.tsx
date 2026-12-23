import { ArrowRight } from "lucide-react";
import type { CityMarket } from "@/types/homepage";
import { projectSearchUrl } from "@/lib/project-search";

interface ExploreMarketsProps {
  cities: CityMarket[];
}

export function ExploreMarkets({ cities }: ExploreMarketsProps) {
  return (
    <section
      id="explore-markets"
      className="mx-auto w-full max-w-[1440px] px-5 pb-16 pt-4 sm:px-10 lg:px-[160px] lg:pb-[92px]"
    >
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-[15px] font-medium text-[#e51a4b]">
            Explore Market
          </p>
          <h2 className="mt-1.5 text-[20px] font-medium text-[#070a0f] sm:text-[24px]">
            Fastest Growing Real Estate Markets in India
          </h2>
        </div>

        <p className="max-w-[430px] text-sm font-light leading-relaxed text-[#a7a7a7] sm:text-[15px]">
          Explore high potential cities driving India’s real estate growth and
          investment returns.
        </p>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {cities.map((city) => (
          <article
            key={city.id}
            className="group ix-soft-shadow flex flex-col overflow-hidden rounded-[6px] bg-white transition duration-300 hover:-translate-y-1"
          >
            <div className="h-[132px] w-full overflow-hidden">
              <img
                src={city.image}
                alt={`${city.name} real estate skyline`}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>

            <div className="flex flex-1 flex-col p-4">
              <h3 className="text-[16px] font-medium text-black">
                {city.name}
              </h3>

              <div className="mt-1.5 flex items-center gap-2 text-[12px]">
                <span className="font-light text-[#8d8d8d]">Avg Price</span>
                <span className="font-medium text-[#474248]">
                  ₹ {city.avgPrice}/{" "}
                  <span className="font-normal text-[#abaaaa]">sq. ft.</span>
                </span>
              </div>

              <a
                href={projectSearchUrl({ city: city.name })}
                className="mt-3 flex items-center justify-between rounded-[4px] border border-[#d9d9d9] px-3 py-1.5 text-[12px] font-medium text-[#8d8d8d] transition group-hover:border-[#e51a4b] group-hover:text-[#e51a4b]"
              >
                <span>Explore {city.name}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
