"use client";

import { useState } from "react";
import type { AwardItem } from "@/types/homepage";

interface AwardsSectionProps {
  awards: AwardItem[];
}

export function AwardsSection({ awards }: AwardsSectionProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <section
      id="awards"
      className="w-full border-t border-[#e5edf2] bg-[#eff4f7] py-16 lg:py-[92px]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-[160px]">
        <div className="max-w-[560px]">
          <p className="text-[15px] font-medium uppercase tracking-tight text-[#e51a4b]">
            Award &amp; Recognition
          </p>
          <h2 className="mt-2 text-[24px] font-medium text-black sm:text-[26px]">
            A Decade of Trust. A Legacy of Excellence.
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-black/50 sm:text-[13px]">
            Our achievements are a reflection of the trust of our clients, the
            strength of our partnerships, and our commitment to raising industry
            standards.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {awards.map((award) => (
            <article
              key={award.id}
              className="group ix-soft-shadow flex flex-col gap-4 rounded-[8px] border border-[#ebe6e6] bg-white p-3.5 transition hover:border-[#e51a4b]/30 sm:flex-row sm:items-center sm:gap-5"
            >
              <div className="h-[180px] w-full shrink-0 overflow-hidden rounded-[6px] bg-[#717171] sm:w-[235px]">
                <img
                  src={award.image}
                  alt={award.title}
                  className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col items-start justify-between gap-3 py-1">
                <span className="inline-flex min-w-[96px] items-center justify-center rounded-[4px] bg-[#e51a4b] px-3 py-1 text-[10px] font-semibold text-white">
                  {award.badge}
                </span>

                <h3 className="text-[15px] font-medium leading-snug text-black sm:text-[16px]">
                  {award.title}
                </h3>

                <p className="text-[11px] font-light leading-relaxed text-black/75">
                  {award.subtitle}
                </p>

                <div className="flex w-full items-center justify-between pt-1 text-[11px]">
                  <span className="font-medium text-black/50 transition group-hover:text-[#e51a4b]">
                    Read more...
                  </span>
                  {award.sourceLogo ? (
                    <img
                      src={award.sourceLogo}
                      alt={award.source}
                      className="h-3.5 w-auto object-contain"
                    />
                  ) : (
                    <span className="font-semibold text-[#111]">
                      {award.source}
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="mt-8 flex h-[42px] w-full cursor-pointer items-center justify-center rounded-[6px] bg-[#e51a4b] px-6 text-xs font-medium text-white shadow-sm transition hover:bg-[#c91541]"
        >
          {expanded ? "Showing Latest Honors (Click to Collapse)" : "Click Here To View All"}
        </button>

        {expanded && (
          <div className="mt-4 grid grid-cols-1 gap-4 rounded-[8px] border border-[#dce6ec] bg-white p-5 text-sm text-[#32353b] sm:grid-cols-3">
            <div>
              <p className="font-semibold text-[#e51a4b]">2023</p>
              <p className="mt-1 text-xs">
                M3M Rising Excellence Star Award for NCR residential advisory.
              </p>
            </div>
            <div>
              <p className="font-semibold text-[#e51a4b]">2022</p>
              <p className="mt-1 text-xs">
                Times Realty Icon — Most Trusted Channel Partner (North India).
              </p>
            </div>
            <div>
              <p className="font-semibold text-[#e51a4b]">2021</p>
              <p className="mt-1 text-xs">
                Best Customer Experience in Real Estate Consultancy — Realty+.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
