"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { InsightItem } from "@/types/homepage";

interface MarketIntelligenceProps {
  insights: InsightItem[];
}

export function MarketIntelligence({ insights }: MarketIntelligenceProps) {
  const [offset, setOffset] = useState(0);

  const rotatePrev = () => {
    setOffset((prev) => (prev - 1 + insights.length) % insights.length);
  };

  const rotateNext = () => {
    setOffset((prev) => (prev + 1) % insights.length);
  };

  const ordered = [
    ...insights.slice(offset),
    ...insights.slice(0, offset),
  ];

  return (
    <section
      id="market-intelligence"
      className="w-full bg-white py-16 lg:py-[92px]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-[160px]">
        <div className="max-w-[560px]">
          <p className="text-[15px] font-medium uppercase tracking-tight text-[#e51a4b]">
            Market Intelligence
          </p>
          <h2 className="mt-2 text-[24px] font-medium text-black sm:text-[26px]">
            Insights That Move Markets
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-black/50 sm:text-[13px]">
            Stay ahead with expert perspectives, industry developments, and
            market analysis shaping the future of real estate.
          </p>
        </div>

        <div className="relative mt-8">
          {/* Desktop flanking arrows */}
          <button
            type="button"
            onClick={rotatePrev}
            aria-label="Previous insight"
            className="absolute -left-5 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#e51a4b] text-white shadow-lg transition hover:bg-[#c91541] lg:flex xl:-left-14"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={rotateNext}
            aria-label="Next insight"
            className="absolute -right-5 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#e51a4b] text-white shadow-lg transition hover:bg-[#c91541] lg:flex xl:-right-14"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
            {ordered.map((item) => (
              <article
                key={item.id}
                className="group ix-soft-shadow flex flex-col gap-4 rounded-[8px] border border-[#ebe6e6] bg-white p-3.5 transition hover:border-[#e51a4b]/30 sm:flex-row sm:items-center sm:gap-5"
              >
                <div className="relative h-[180px] w-full shrink-0 overflow-hidden rounded-[6px] bg-[#1a1a1a] sm:w-[220px]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover opacity-85 transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
                  <p className="absolute bottom-3 left-3 right-3 text-xs font-semibold leading-snug text-white">
                    {item.source}
                  </p>
                </div>

                <div className="flex flex-1 flex-col items-start justify-between gap-3 py-1">
                  <span className="inline-flex items-center rounded-[4px] bg-[#e51a4b] px-3 py-1 text-[10px] font-semibold text-white">
                    {item.badge}
                  </span>

                  <h3 className="text-[15px] font-medium leading-snug text-black sm:text-[16px]">
                    {item.title}
                  </h3>

                  <p className="text-[11px] font-light leading-relaxed text-black/65">
                    {item.subtitle}
                  </p>

                  <div className="flex w-full items-center justify-between pt-1 text-[11px]">
                    <span className="font-medium text-black/50 transition group-hover:text-[#e51a4b]">
                      Read more...
                    </span>
                    <span className="font-semibold text-[#111]">
                      {item.source}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Mobile/tablet controls */}
          <div className="mt-6 flex items-center justify-center gap-4 lg:hidden">
            <button
              type="button"
              onClick={rotatePrev}
              aria-label="Previous insight"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#e51a4b] text-white shadow transition hover:bg-[#c91541]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={rotateNext}
              aria-label="Next insight"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#e51a4b] text-white shadow transition hover:bg-[#c91541]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
