"use client";

import { useRef } from "react";
import { ArrowRight, Users } from "lucide-react";
import type { EventItem } from "@/types/homepage";

interface PastEventsProps {
  events: EventItem[];
}

export function PastEvents({ events }: PastEventsProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollNext = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 260, behavior: "smooth" });
    }
  };

  return (
    <section
      id="past-events"
      className="w-full bg-white py-16 lg:py-[92px]"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-5 sm:px-10 lg:flex-row lg:items-center lg:px-[160px]">
        {/* Left column */}
        <div className="flex max-w-[260px] shrink-0 flex-col items-start gap-4">
          <p className="text-[14px] font-semibold uppercase tracking-wide text-[#e51a4b]">
            Past Events
          </p>
          <h2 className="text-[22px] font-semibold leading-tight text-black">
            Meet, Learn &amp; Grow Together
          </h2>
          <p className="text-[12px] font-light leading-relaxed text-black/80">
            We bring homebuyers, investors, and experts together through events
            that help you learn, connect, and make better property decisions.
          </p>
          <a
            href="#faq"
            className="inline-flex items-center gap-3 rounded-[5px] bg-[#e51a4b] px-4 py-2.5 text-[12px] font-medium text-white transition hover:bg-[#c91541]"
          >
            View All Events
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Horizontal Gallery */}
        <div className="relative flex flex-1 items-center gap-3 overflow-hidden">
          <div
            ref={scrollRef}
            className="no-scrollbar flex flex-1 gap-3 overflow-x-auto scroll-smooth pb-1"
          >
            {events.map((event) => (
              <article
                key={event.id}
                className={`group relative h-[206px] shrink-0 overflow-hidden rounded-[8px] ${
                  event.wide ? "w-[300px]" : "w-[178px]"
                }`}
              >
                <img
                  src={event.image}
                  alt={event.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/15 to-black/90" />

                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <h3 className="text-[10px] font-bold uppercase leading-tight tracking-tight">
                    {event.title}
                  </h3>
                  <p className="mt-0.5 text-[10px] font-light text-white/90">
                    {event.city}
                  </p>
                  <p className="mt-1 flex items-center gap-1 text-[10px] text-white/95">
                    <Users className="h-3 w-3" />
                    {event.attendees}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <button
            type="button"
            onClick={scrollNext}
            aria-label="Scroll to next event"
            className="hidden h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#e51a4b] text-white shadow-md transition hover:bg-[#c91541] sm:flex"
          >
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
