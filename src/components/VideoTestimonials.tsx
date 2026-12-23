"use client";

import { useState } from "react";
import { Play, X } from "lucide-react";
import type { TestimonialItem } from "@/types/homepage";

interface VideoTestimonialsProps {
  testimonials: TestimonialItem[];
}

export function VideoTestimonials({ testimonials }: VideoTestimonialsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [playingStory, setPlayingStory] = useState<TestimonialItem | null>(null);

  const active = testimonials[activeIndex] ?? testimonials[0];
  const sideList = testimonials.filter((_, idx) => idx !== activeIndex);

  return (
    <section
      id="testimonials"
      className="w-full bg-[#0b1310] py-16 text-white lg:py-[96px]"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-5 sm:px-10 lg:grid-cols-[240px_1fr_290px] lg:gap-8 lg:px-[160px]">
        {/* Left heading */}
        <div className="flex flex-col items-start gap-5">
          <div>
            <p className="text-[15px] uppercase tracking-wide text-white/90">
              Video Testimonials
            </p>
            <h2 className="mt-1.5 text-[30px] font-normal leading-[1.3] tracking-[-0.01em] text-white sm:text-[32px]">
              Their Stories Say It Best
            </h2>
          </div>

          <p className="text-[14px] leading-relaxed text-white/80">
            Hear from the families and investors who trusted us with one of
            life&apos;s most important decisions.
          </p>

          <button
            type="button"
            onClick={() => setPlayingStory(active)}
            className="inline-flex cursor-pointer items-center gap-3 text-[15px] font-medium text-white transition hover:text-[#e51a4b]"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/50 bg-white/15 transition hover:border-[#e51a4b] hover:bg-[#e51a4b]">
              <Play className="ml-0.5 h-4 w-4 fill-white text-white" />
            </span>
            Watch All Stories
          </button>
        </div>

        {/* Center Featured Testimonial */}
        <div className="flex flex-col items-center">
          <div className="w-full overflow-hidden rounded-[8px] border border-white/75 bg-[#0c1411]">
            <button
              type="button"
              onClick={() => setPlayingStory(active)}
              className="group relative block h-[240px] w-full cursor-pointer overflow-hidden sm:h-[268px]"
              aria-label={`Play testimonial from ${active.name}`}
            >
              <img
                src={active.image}
                alt={active.name}
                className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/40 transition group-hover:bg-black/25" />
              <span className="absolute left-1/2 top-1/2 flex h-[64px] w-[64px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 bg-white/20 backdrop-blur-xs transition group-hover:scale-110 group-hover:bg-[#e51a4b]">
                <Play className="ml-1 h-7 w-7 fill-white text-white" />
              </span>
            </button>

            <div className="px-6 py-5">
              <p className="text-[12.5px] font-medium leading-[1.6] text-white/95">
                “{active.quote}”
              </p>
              <p className="mt-3 text-[12px] text-white">
                <span className="block font-bold">{active.attribution}</span>
                <span className="italic text-white/80">{active.role}</span>
              </p>
            </div>
          </div>

          {/* Pagination Dots */}
          <div className="mt-4 flex items-center gap-2.5">
            {testimonials.map((t, idx) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Show testimonial ${idx + 1}: ${t.name}`}
                className={`h-2 w-2 cursor-pointer rounded-full transition ${
                  idx === activeIndex
                    ? "scale-125 bg-white"
                    : "bg-white/35 hover:bg-white/60"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Right Side Playlist */}
        <div className="flex flex-col gap-4">
          {sideList.map((story) => {
            const idx = testimonials.findIndex((t) => t.id === story.id);
            return (
              <button
                key={story.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="group flex cursor-pointer items-center gap-3.5 overflow-hidden rounded-[6px] border border-[#312b2b] bg-[#0c1411] text-left transition hover:border-[#e51a4b]/70"
              >
                <div className="relative h-[94px] w-[104px] shrink-0 overflow-hidden">
                  <img
                    src={story.image}
                    alt={story.name}
                    className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/50" />
                  <span className="absolute bottom-2 right-2 flex h-7 w-7 items-center justify-center rounded-full border border-white/60 bg-white/20">
                    <Play className="ml-0.5 h-3 w-3 fill-white text-white" />
                  </span>
                </div>

                <div className="pr-3">
                  <p className="text-[14px] font-bold text-white transition group-hover:text-[#e51a4b]">
                    {story.name}
                  </p>
                  <p className="mt-1 text-[11px] text-white/80">
                    InvestoXpert in{" "}
                    <span className="text-[#e51a4b]">{story.city}</span>
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Video Story Preview Modal */}
      {playingStory && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setPlayingStory(null)}
        >
          <div
            className="relative w-full max-w-2xl overflow-hidden rounded-xl border border-white/20 bg-[#0b1310] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPlayingStory(null)}
              aria-label="Close video preview"
              className="absolute right-3 top-3 z-10 rounded-full bg-black/60 p-1.5 text-white hover:bg-[#e51a4b]"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="relative aspect-video w-full">
              <img
                src={playingStory.image}
                alt={playingStory.name}
                className="h-full w-full object-cover object-top"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/55 px-6 text-center">
                <p className="rounded-full bg-[#e51a4b] px-4 py-1 text-xs font-semibold uppercase tracking-wide text-white">
                  Client Story Preview
                </p>
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-white sm:text-base">
                  “{playingStory.quote}”
                </p>
                <p className="mt-3 text-xs font-semibold text-white/85">
                  {playingStory.attribution} {playingStory.role}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
