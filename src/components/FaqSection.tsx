"use client";

import { useState } from "react";
import { ArrowRight, Calendar, Phone, Plus, Minus } from "lucide-react";
import type { FaqItem } from "@/types/homepage";
import { useConsultationModal } from "@/components/ConsultationModal";

interface FaqSectionProps {
  faqs: FaqItem[];
}

export function FaqSection({ faqs }: FaqSectionProps) {
  const { openModal } = useConsultationModal();
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section id="faq" className="w-full bg-white py-16 lg:py-[72px]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-[120px]">
        {/* Top Conversation CTA Split */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <div className="flex flex-col items-start gap-7">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-6 bg-[#e51a4b]" />
              <p className="text-[13px] font-semibold uppercase tracking-wide text-[#e51a4b] sm:text-[14px]">
                Frequently Asked Questions
              </p>
            </div>

            <h2 className="text-[30px] font-semibold capitalize leading-[1.22] text-black sm:text-[42px] lg:text-[48px]">
              Every Great Investment Starts With{" "}
              <span className="text-[#e41d25]">A Conversation</span>
            </h2>

            <p className="max-w-[600px] text-[14px] font-light leading-[1.85] text-black/80 sm:text-[16px]">
              Whether you&apos;re buying your first home or expanding your
              portfolio, connect with our advisors to discover opportunities
              aligned with your goals.
            </p>

            <div className="flex flex-col gap-3.5 sm:flex-row sm:flex-wrap">
              <button
                type="button"
                onClick={() =>
                  openModal({
                    title: "Schedule a Free Consultation",
                    contextLabel: "Book a Session",
                  })
                }
                className="inline-flex cursor-pointer items-center justify-center gap-3 rounded-[4px] bg-[#e51a4b] px-6 py-4 text-[12px] font-medium uppercase tracking-wide text-white transition hover:bg-[#c91541]"
              >
                <Calendar className="h-4 w-4" />
                Schedule a Free Consultation
                <ArrowRight className="h-3.5 w-3.5" />
              </button>

              <a
                href="tel:+919880083870"
                className="inline-flex items-center justify-center gap-3 rounded-[4px] bg-black/55 px-6 py-4 text-[12px] font-medium uppercase tracking-wide text-white transition hover:bg-black/75"
              >
                <Phone className="h-4 w-4" />
                Talk to an Investment Advisor
              </a>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[6px] bg-black">
            <img
              src="/figma/7724fd4f8469c46f.png"
              alt="InvestoXpert advisors discussing property plans with clients"
              className="h-[300px] w-full object-cover sm:h-[380px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at center, rgba(0,0,0,0) 35%, rgba(0,0,0,0.75) 100%)",
              }}
            />
          </div>
        </div>

        {/* FAQ Accordion Strip */}
        <div className="mt-12 rounded-[6px] bg-[#faf9f9] px-5 py-8 sm:px-8 lg:px-10 lg:py-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[380px_1fr] lg:items-start lg:gap-12">
            {/* Left Help Info */}
            <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center lg:border-r lg:border-[#e5e5e5] lg:pr-8">
              <img
                src="/figma/0de8b3d88415cf07.svg"
                alt=""
                aria-hidden="true"
                className="h-[88px] w-[88px] shrink-0 object-contain sm:h-[104px] sm:w-[104px]"
              />
              <div>
                <h3 className="text-[19px] font-medium text-black">
                  Still have questions?
                </h3>
                <p className="mt-2 text-[12px] font-light leading-[1.7] text-black/80">
                  Explore answers to some of the most common queries from
                  investors like you.
                </p>
                <button
                  type="button"
                  onClick={() => setOpenId(openId ? null : faqs[0]?.id ?? null)}
                  className="mt-4 inline-flex cursor-pointer items-center gap-2 text-[12.5px] font-medium text-[#e51a4b] transition hover:gap-3"
                >
                  VIEW ALL FAQs
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Right Accordion */}
            <div className="divide-y divide-[#e5e5e5]">
              {faqs.map((faq) => {
                const isOpen = openId === faq.id;
                return (
                  <div key={faq.id} className="py-3.5 first:pt-1 last:pb-1">
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? null : faq.id)}
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 text-left text-[14.5px] font-light text-black transition hover:text-[#e51a4b] sm:text-[16px]"
                    >
                      <span>{faq.question}</span>
                      <span className="shrink-0 text-[#e51a4b]">
                        {isOpen ? (
                          <Minus className="h-4 w-4" />
                        ) : (
                          <Plus className="h-4 w-4" />
                        )}
                      </span>
                    </button>

                    {isOpen && (
                      <p className="mt-2.5 pr-6 text-[13px] leading-[1.7] text-black/70">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
