"use client";

import { ArrowRight } from "lucide-react";
import { useConsultationModal } from "@/components/ConsultationModal";

export function DreamHomeBanner() {
  const { openModal } = useConsultationModal();

  return (
    <section
      id="connect-banner"
      className="w-full border-y border-[#d9d9d9] bg-[#ebebeb]"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-8 px-5 pt-14 sm:px-10 lg:grid-cols-[1.15fr_0.85fr] lg:px-[160px] lg:pt-20">
        <div className="pb-6 lg:pb-20">
          <h2 className="text-[32px] font-medium capitalize leading-[1.25] tracking-[-0.01em] text-[#111] sm:text-[42px] lg:text-[54px] lg:leading-[1.35]">
            Your Dream Home Is Just One Connection Away
          </h2>

          <p className="mt-5 max-w-[600px] text-[15px] leading-[1.85] text-[#111]/85 sm:text-[18px] lg:text-[19px]">
            A personalized experience, expert guidance, and the right
            opportunities, all connected to help you invest with confidence.
          </p>

          <button
            type="button"
            onClick={() =>
              openModal({
                title: "Connect With Our Experts",
                subtitle:
                  "Take the first step toward your dream home or next high-ROI investment.",
                contextLabel: "One Connection Away",
              })
            }
            className="mt-7 inline-flex cursor-pointer items-center gap-5 rounded-[8px] bg-[#e51a4b] px-6 py-3.5 text-[16px] font-medium text-white shadow-sm transition hover:gap-6 hover:bg-[#c91541] sm:text-[18px]"
          >
            Connect With Us Now
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="flex items-end justify-center lg:justify-end">
          <img
            src="/figma/ca85f17a31c7b81b.png"
            alt="Smiling family holding a miniature house model"
            className="max-h-[380px] w-auto -scale-x-100 object-contain object-bottom"
          />
        </div>
      </div>
    </section>
  );
}
