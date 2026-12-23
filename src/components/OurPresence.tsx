"use client";

import { Clock, Mail, MapPin, Phone } from "lucide-react";
import type { OfficeLocation } from "@/types/homepage";
import { useConsultationModal } from "@/components/ConsultationModal";

interface OurPresenceProps {
  offices: OfficeLocation[];
}

export function OurPresence({ offices }: OurPresenceProps) {
  const { openModal } = useConsultationModal();

  return (
    <section
      id="our-presence"
      className="mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-10 lg:px-[160px] lg:py-[92px]"
    >
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div className="max-w-[425px]">
          <p className="text-[15px] font-medium uppercase text-[#e51a4b]">
            Our Presence
          </p>
          <h2 className="mt-1.5 text-[22px] font-medium text-[#070a0f] sm:text-[24px]">
            Across Cities. United by Expertise.
          </h2>
        </div>

        <p className="max-w-[600px] text-[13px] font-light leading-relaxed text-black/55">
          Our growing presence across India allows us to deliver local market
          insights and personalized support wherever your real estate journey
          takes you.
        </p>
      </div>

      {/* 4x2 Office Grid */}
      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {offices.map((office) => (
          <article
            key={office.id}
            className="group ix-card-shadow flex flex-col overflow-hidden rounded-[12px] bg-white transition duration-300 hover:-translate-y-1"
          >
            <div className="relative h-[156px] w-full overflow-hidden">
              <img
                src={office.image}
                alt={`InvestoXpert ${office.city} office`}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute left-2.5 top-2.5 rounded-[6px] bg-[#e51a4b] px-3 py-1.5 text-[11px] font-bold text-white shadow-sm">
                {office.badge}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-3.5">
              <h3 className="text-[17px] font-medium text-[#222]">
                {office.city}
              </h3>

              <ul className="mt-3 space-y-2.5 text-[10.5px] leading-snug text-black/55">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#111]" />
                  <span>{office.address}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Clock className="h-3.5 w-3.5 shrink-0 text-[#111]" />
                  <span>{office.hours}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-3.5 w-3.5 shrink-0 text-[#111]" />
                  <a
                    href={`tel:${office.phone.replace(/\s+/g, "")}`}
                    className="hover:text-[#e51a4b]"
                  >
                    {office.phone}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-3.5 w-3.5 shrink-0 text-[#111]" />
                  <a
                    href={`mailto:${office.email}`}
                    className="hover:text-[#e51a4b]"
                  >
                    {office.email}
                  </a>
                </li>
              </ul>

              <div className="mt-auto grid grid-cols-2 gap-2 pt-4">
                <a
                  href={office.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-[34px] items-center justify-center gap-1 rounded-[4px] border border-[#ddd] px-2 text-[10px] font-medium text-black transition hover:border-black"
                >
                  <span>View On Maps</span>
                  <MapPin className="h-3 w-3 shrink-0" />
                </a>
                <button
                  type="button"
                  onClick={() =>
                    openModal({
                      title: `Visit ${office.city}`,
                      subtitle: `Book an in-person consultation at ${office.address}`,
                      contextLabel: office.badge,
                    })
                  }
                  className="flex h-[34px] cursor-pointer items-center justify-center rounded-[4px] bg-[#e51a4b] px-2 text-[10px] font-medium text-white transition hover:bg-[#c91541]"
                >
                  Book Appointment
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Dark Burgundy Stats Bar */}
      <div className="ix-presence-stats-bg mt-8 grid grid-cols-1 gap-6 rounded-[14px] px-7 py-7 text-white sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:px-10 lg:py-8">
        <div className="flex items-center gap-5 lg:border-r lg:border-white/25 lg:pr-6">
          <img
            src="/figma/160877a4328f2ea7.svg"
            alt=""
            className="h-12 w-12 shrink-0 object-contain"
          />
          <div>
            <p className="text-[28px] font-normal leading-tight">8</p>
            <p className="text-[13px] font-medium">Experience Centres</p>
            <p className="text-[11px] text-white/80">
              Across India&apos;s key markets
            </p>
          </div>
        </div>

        <div className="flex items-center gap-5 lg:border-r lg:border-white/25 lg:px-6">
          <img
            src="/figma/caa4894141d74f24.svg"
            alt=""
            className="h-12 w-12 shrink-0 object-contain"
          />
          <div>
            <p className="text-[28px] font-normal leading-tight">200+</p>
            <p className="text-[13px] font-medium">Investment Advisors</p>
            <p className="text-[11px] text-white/80">
              Certified real estate experts
            </p>
          </div>
        </div>

        <div className="flex items-center gap-5 lg:border-r lg:border-white/25 lg:px-6">
          <img
            src="/figma/9bdf7e5e3f64a903.svg"
            alt=""
            className="h-11 w-11 shrink-0 object-contain"
          />
          <div>
            <p className="text-[28px] font-normal leading-tight">5,000+</p>
            <p className="text-[13px] font-medium">Client Meetings</p>
            <p className="text-[11px] text-white/80">
              Successful consultations
            </p>
          </div>
        </div>

        <div className="flex items-center gap-5 lg:pl-6">
          <img
            src="/figma/a3bd80e7a9077d5f.svg"
            alt=""
            className="h-11 w-11 shrink-0 object-contain"
          />
          <div>
            <p className="text-[14px] font-medium">Pan India Presence</p>
            <p className="mt-0.5 text-[11px] leading-snug text-white/80">
              Strong footprint. Local expertise. National reach.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
