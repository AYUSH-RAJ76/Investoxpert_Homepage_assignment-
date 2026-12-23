import type { JourneyStep } from "@/types/homepage";

interface InvestmentJourneyProps {
  steps: JourneyStep[];
}

export function InvestmentJourney({ steps }: InvestmentJourneyProps) {
  return (
    <section
      id="investment-journey"
      className="mx-auto w-full max-w-[1440px] px-5 py-12 sm:px-10 lg:px-[160px] lg:py-[64px]"
    >
      {/* Top Dark Split Banner */}
      <div className="grid grid-cols-1 overflow-hidden rounded-[6px] bg-[#00060d] lg:grid-cols-[48%_52%]">
        <div className="flex flex-col justify-center px-7 py-12 text-white sm:px-12 lg:py-14">
          <p className="text-[14px] font-medium uppercase tracking-wide text-[#e51a4b] sm:text-[15px]">
            Our Investment Journey
          </p>
          <div className="mt-2 h-px w-[180px] bg-[#e51a4b]" />

          <h2 className="mt-6 text-[28px] font-medium leading-[1.3] tracking-[-0.01em] sm:text-[36px] lg:text-[40px]">
            Buy Your Dream Home with Confidence
          </h2>

          <p className="mt-5 max-w-[390px] text-[13px] font-light leading-[1.7] text-white/85 sm:text-[14px]">
            Finding the right home doesn&apos;t have to be complicated. Our team
            guides you from property search to home ownership.
          </p>
        </div>

        <div className="relative min-h-[260px] w-full overflow-hidden lg:min-h-[352px]">
          <img
            src="/figma/647a9ad64f922579.png"
            alt="Real estate advisor guiding a couple with an architectural model"
            className="h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-24 bg-gradient-to-r from-[#00060d] to-transparent lg:block" />
        </div>
      </div>

      {/* Commitment Heading */}
      <div className="mx-auto mt-10 flex max-w-[440px] flex-col items-center text-center">
        <p className="text-[15px] font-light uppercase tracking-wide text-[#00060d]">
          Our Commitment. Your Growth.
        </p>
        <div className="mt-3 h-px w-[240px] bg-[#e51a4b]" />
        <p className="mt-3 text-[12px] leading-[1.7] text-[#00060d]/85">
          Our experts guide you through every stage with clear advice, honest
          support, and complete transparency.
        </p>
      </div>

      {/* Alternating 6-Step Timeline */}
      <div className="relative mt-14 space-y-12 lg:space-y-10">
        {/* Vertical Spine (desktop only) */}
        <div
          aria-hidden="true"
          className="absolute bottom-8 left-1/2 top-8 hidden w-[1.5px] -translate-x-1/2 bg-[#111]/80 lg:block"
        />

        {steps.map((step) => {
          const isRight = step.side === "right";
          return (
            <div
              key={step.number}
              className="relative grid grid-cols-1 items-center gap-6 lg:grid-cols-2 lg:gap-16"
            >
              {/* Spine dot */}
              <span
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 z-10 hidden h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black lg:block"
              />

              {/* Image Column */}
              <div
                className={`${
                  isRight ? "lg:order-1" : "lg:order-2"
                } overflow-hidden rounded-[8px] shadow-md`}
              >
                <img
                  src={step.image}
                  alt={step.title}
                  className="h-[220px] w-full object-cover transition duration-500 hover:scale-105 sm:h-[240px]"
                />
              </div>

              {/* Content Column */}
              <div
                className={`flex items-center gap-4 sm:gap-5 ${
                  isRight ? "lg:order-2" : "lg:order-1 lg:flex-row-reverse"
                }`}
              >
                {/* Text Block */}
                <div className="flex flex-1 items-start gap-4">
                  <span className="text-[30px] font-normal leading-none text-black sm:text-[36px]">
                    {step.number}
                  </span>
                  <div className="space-y-2">
                    <h3 className="text-[20px] font-normal leading-snug text-black sm:text-[22px]">
                      {step.title}
                    </h3>
                    <div className="h-[1.5px] w-6 bg-[#111]" />
                    <p className="text-[12px] font-medium capitalize text-black">
                      {step.subtitle}
                    </p>
                    <p className="max-w-[280px] text-[11px] leading-[1.7] text-black/75">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Pink Icon Circle */}
                <div className="flex h-[84px] w-[84px] shrink-0 items-center justify-center rounded-full bg-[#e51a4b]/20 sm:h-[108px] sm:w-[108px]">
                  <img
                    src={step.icon}
                    alt=""
                    aria-hidden="true"
                    className="h-10 w-10 object-contain sm:h-12 sm:w-12"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
