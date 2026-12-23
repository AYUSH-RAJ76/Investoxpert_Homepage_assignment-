import { ArrowRight } from "lucide-react";
import type { TrustFeature } from "@/types/homepage";

interface WhyInvestoXpertProps {
  features: TrustFeature[];
}

export function WhyInvestoXpert({ features }: WhyInvestoXpertProps) {
  return (
    <section
      id="why-investoxpert"
      className="w-full bg-[#f4f2f1] py-16 lg:py-[92px]"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col gap-12 px-5 sm:px-10 lg:flex-row lg:items-start lg:justify-between lg:gap-16 lg:px-[160px]">
        {/* Left column */}
        <div className="flex max-w-[290px] flex-col gap-3">
          <p className="text-[12px] font-medium uppercase tracking-wide text-[#e51a4b]">
            Why InvestoXpert
          </p>
          <h2 className="text-[24px] font-medium leading-[1.3] text-[#070a0f] sm:text-[26px]">
            Why Thousands Trust InvestoXpert
          </h2>
          <p className="text-[13px] font-light leading-[1.65] text-[#070a0f]/80">
            Backed by market expertise, trusted partnerships, and a client-first
            approach, we help investors make informed real estate decisions with
            confidence.
          </p>
          <a
            href="#what-we-stand-for"
            className="mt-2 inline-flex items-center gap-2 text-[12px] font-medium text-black transition hover:gap-3 hover:text-[#e51a4b]"
          >
            Know more about us
            <ArrowRight className="h-3.5 w-3.5 text-[#e51a4b]" />
          </a>
        </div>

        {/* Right 4 feature cards */}
        <div className="grid flex-1 grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {features.map((feature) => (
            <article
              key={feature.id}
              className="ix-soft-shadow flex flex-col gap-3 rounded-[8px] border border-[#e3e3e3] bg-white p-5 transition duration-300 hover:-translate-y-1"
            >
              <div
                className="flex h-[48px] w-[48px] items-center justify-center rounded-full"
                style={{ backgroundColor: feature.bgColor }}
              >
                <img
                  src={feature.iconSrc}
                  alt={feature.iconAlt}
                  className="h-6 w-6 object-contain"
                />
              </div>

              <h3 className="text-[14px] font-semibold leading-snug text-[#111]">
                {feature.title}
              </h3>

              <p className="text-[12px] font-light leading-[1.6] text-[#111]/85">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
