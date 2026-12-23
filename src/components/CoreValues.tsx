import type { CoreValueItem } from "@/types/homepage";

interface CoreValuesProps {
  values: CoreValueItem[];
}

export function CoreValues({ values }: CoreValuesProps) {
  return (
    <section
      id="what-we-stand-for"
      className="w-full bg-white py-16 lg:py-[72px]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-[160px]">
        <div className="relative">
          {/* Top Split: Heading + Team Group Photo */}
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[38%_62%] lg:gap-0">
            <div className="pt-2 lg:pr-10">
              <h2 className="text-[32px] font-medium leading-[1.25] tracking-[-0.01em] text-black sm:text-[40px] lg:text-[44px]">
                What We Stand For
              </h2>
              <div className="mt-3 h-[3px] w-[50px] bg-black/50" />
              <p className="mt-5 max-w-[360px] text-[15px] font-medium leading-[1.6] text-black/55 sm:text-[16.5px]">
                Guiding every interaction, every relationship, every outcome.
              </p>
            </div>

            <div className="overflow-hidden rounded-[6px] bg-[#e5e7eb] lg:ml-4">
              <img
                src="/figma/3f1692faa27de9ad.png"
                alt="InvestoXpert team members together outdoors"
                className="h-[280px] w-full object-cover object-center sm:h-[380px] lg:h-[440px]"
              />
            </div>
          </div>

          {/* Overlapping 4-column Values Bar */}
          <div className="ix-card-shadow relative z-10 mt-6 grid grid-cols-1 rounded-[12px] bg-[#fffdfb] sm:grid-cols-2 lg:-mt-20 lg:mr-10 lg:grid-cols-4">
            {values.map((value, idx) => (
              <div
                key={value.id}
                className={`flex flex-col items-center px-6 py-9 text-center sm:px-7 lg:py-10 ${
                  idx < values.length - 1
                    ? "border-b border-black/10 lg:border-b-0 lg:border-r"
                    : ""
                } ${idx === 0 || idx === 2 ? "sm:border-r sm:border-black/10" : ""}`}
              >
                <div className="flex h-14 w-14 items-center justify-center">
                  <img
                    src={value.icon}
                    alt={value.title}
                    className="h-12 w-12 object-contain"
                  />
                </div>
                <h3 className="mt-4 text-[15px] font-semibold uppercase tracking-wide text-black">
                  {value.title}
                </h3>
                <p className="mt-3 text-[12px] font-light leading-[1.65] text-black/80">
                  {value.description}
                </p>
                <div className="mt-auto pt-5">
                  <div className="mx-auto h-[2.5px] w-12 bg-black/50" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
