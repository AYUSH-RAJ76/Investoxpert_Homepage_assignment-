"use client";

import { useConsultationModal } from "@/components/ConsultationModal";

export function ConsultationBanner() {
  const { openModal } = useConsultationModal();

  return (
    <section
      id="consultation-banner"
      className="relative w-full overflow-hidden bg-[#140e0b] py-20 sm:py-24 lg:py-[118px]"
    >
      {/* Warm architectural villa backdrop */}
      <img
        src="/figma/562ab0f9dd9835c2.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full scale-125 object-cover object-right blur-lg opacity-65"
      />
      {/* Overlay gradient matching Figma dark-left / warm-right ambiance */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(10,8,7,0.92) 0%, rgba(16,12,10,0.78) 42%, rgba(28,18,12,0.45) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-[160px]">
        <div className="max-w-[540px] text-white">
          <p className="text-[14px] font-normal uppercase tracking-[0.08em] text-white/90 sm:text-[18px]">
            Your Journey Starts Here
          </p>
          <h2 className="mt-2.5 text-[30px] font-semibold leading-[1.2] tracking-[-0.01em] sm:text-[42px] lg:text-[46px]">
            Schedule a Free Consultation
          </h2>
          <p className="mt-4 text-[13px] font-light leading-[1.7] text-white/80 sm:text-[15px]">
            A home is more than just a place, it&apos;s where your story begins.
            We&apos;re here to listen, guide, and make your dream home a reality,
            step by step.
          </p>

          <button
            type="button"
            onClick={() =>
              openModal({
                title: "Schedule a Free Consultation",
                subtitle:
                  "Tell us your goals and our advisors will curate verified options tailored to you.",
                contextLabel: "Free Advisory",
              })
            }
            className="mt-7 inline-flex cursor-pointer items-center justify-center rounded-[5px] bg-[#e51a4b] px-7 py-3 text-[13px] font-medium text-white shadow-lg transition hover:bg-[#c91541]"
          >
            Contact Us
          </button>
        </div>
      </div>
    </section>
  );
}
