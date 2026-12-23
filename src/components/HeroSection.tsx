"use client";

import { useState } from "react";
import { ChevronDown, Search, Sparkles } from "lucide-react";
import { useConsultationModal } from "@/components/ConsultationModal";
import { projectSearchUrl } from "@/lib/project-search";

type SearchTab = "Buy" | "Rent" | "AI";
const PROPERTY_TYPES = ["Residential", "Commercial", "Luxury Villas", "Plots"];

export function HeroSection() {
  const { openModal } = useConsultationModal();
  const [activeTab, setActiveTab] = useState<SearchTab>("Buy");
  const [propertyType, setPropertyType] = useState("Residential");
  const [query, setQuery] = useState("");
  const [typeMenuOpen, setTypeMenuOpen] = useState(false);

  const handleBrowse = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = projectSearchUrl({
      type: propertyType,
      query,
      mode: activeTab,
    });
  };

  return (
    <header className="relative min-h-[760px] w-full overflow-hidden bg-black lg:min-h-[860px] xl:min-h-[960px]">
      {/* Hero Background Image */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src="/figma/12ae42408018fad7.png"
          alt="Happy Indian family seated together in their modern living room"
          className="h-full w-full -scale-x-100 object-cover object-[center_20%] sm:object-[35%_center] lg:object-[10%_center]"
        />
        {/* Left-side dark gradient matching Figma overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(0,0,0,0.96) 0%, rgba(0,0,0,0.85) 26%, rgba(0,0,0,0.42) 52%, rgba(0,0,0,0.06) 78%, rgba(0,0,0,0) 100%)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/25 lg:hidden" />
      </div>

      {/* Navbar */}
      <nav
        aria-label="Primary navigation"
        className="relative z-20 mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 py-6 sm:px-10 lg:px-[100px] lg:py-7"
      >
        <a
          href="#"
          className="block shrink-0 focus:outline-none"
          aria-label="InvestoXpert Home"
        >
          <img
            src="/figma/f6e5dcf4fb20cc68.svg"
            alt="InvestoXpert"
            className="h-[42px] w-auto sm:h-[52px] lg:h-[60px]"
          />
        </a>

        <button
          type="button"
          onClick={() =>
            openModal({
              title: "Contact InvestoXpert",
              subtitle:
                "Have a question about a project or market? Our team is here to help.",
              contextLabel: "Get In Touch",
            })
          }
          className="inline-flex h-[46px] cursor-pointer items-center justify-center rounded-full bg-white px-6 text-sm font-medium text-[#32353b] shadow-sm backdrop-blur-sm transition hover:bg-[#e51a4b] hover:text-white sm:h-[56px] sm:px-8 sm:text-base lg:h-[68px]"
        >
          Contact Us
        </button>
      </nav>

      {/* Hero Text + Search Container */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col justify-between px-5 pb-12 pt-10 sm:px-10 sm:pt-14 lg:px-[160px] lg:pb-20 lg:pt-[76px]">
        <div className="max-w-[560px] text-white">
          <p className="text-sm font-medium uppercase tracking-[0.02em] text-white/95 sm:text-xl lg:text-[26px]">
            Trusted by 10,000+ Property Buyers
          </p>

          <h1 className="mt-4 font-bold tracking-[-0.02em] text-white sm:mt-5">
            <span className="block text-[52px] leading-[1.02] sm:text-[72px] lg:text-[96px]">
              India’s
            </span>
            <span className="mt-2 block text-[22px] leading-[1.2] sm:text-[28px] lg:text-[32px]">
              <span className="text-[#e51a4b]">#1 </span>
              Real Estate Partner
            </span>
          </h1>

          <p className="mt-4 max-w-[480px] text-sm leading-[1.65] text-white/90 sm:mt-5 sm:text-base lg:text-[19px]">
            We don&apos;t just help you find a property. From identifying
            high-potential opportunities to supporting you beyond the purchase,
            InvestoXpert brings the expertise needed to help you invest with
            confidence all across India.
          </p>
        </div>

        {/* Search Tabs & Bar */}
        <div className="mt-10 w-full max-w-[1120px] lg:mt-[84px]">
          {/* Tabs */}
          <div
            role="tablist"
            aria-label="Property search mode"
            className="inline-flex overflow-hidden rounded-t-[8px] border border-b-0 border-white/60 backdrop-blur-[10px]"
          >
            {(["Buy", "Rent", "AI"] as SearchTab[]).map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab)}
                  className={`flex cursor-pointer items-center gap-2 px-6 py-3 text-base font-medium transition sm:px-10 sm:py-4 sm:text-xl lg:px-14 lg:text-[22px] ${
                    isActive
                      ? "bg-white/55 text-white"
                      : "bg-white/20 text-white/75 hover:bg-white/30 hover:text-white"
                  }`}
                >
                  <span>{tab}</span>
                  {tab === "AI" && (
                    <Sparkles className="h-5 w-5 text-white" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Search Form Panel */}
          <form
            onSubmit={handleBrowse}
            className="w-full rounded-b-[8px] rounded-tr-[8px] border border-white/80 bg-white px-5 py-6 shadow-2xl sm:px-8 sm:py-8 lg:px-8 lg:py-9"
          >
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:gap-4">
              {/* Type Dropdown */}
              <div className="relative lg:w-[250px] lg:shrink-0 lg:px-6">
                <span className="block text-sm font-medium text-[#32353b]/70 sm:text-lg lg:text-[20px]">
                  Type
                </span>
                <button
                  type="button"
                  onClick={() => setTypeMenuOpen((prev) => !prev)}
                  className="mt-1 flex w-full cursor-pointer items-center justify-between gap-3 text-left text-lg font-medium text-[#32353b] sm:text-xl lg:text-[22px]"
                  aria-expanded={typeMenuOpen}
                >
                  <span className="truncate">{propertyType}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#32353b] transition-transform ${
                      typeMenuOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {typeMenuOpen && (
                  <div className="absolute left-0 right-0 top-full z-30 mt-2 overflow-hidden rounded-lg border border-[#e5e7eb] bg-white shadow-lg">
                    {PROPERTY_TYPES.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => {
                          setPropertyType(option);
                          setTypeMenuOpen(false);
                        }}
                        className={`block w-full cursor-pointer px-4 py-2.5 text-left text-sm transition hover:bg-[#f7f8f8] ${
                          option === propertyType
                            ? "font-semibold text-[#e51a4b]"
                            : "text-[#32353b]"
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="hidden h-10 w-px bg-[#e5e7eb] lg:block" />

              {/* Where Input */}
              <div className="flex-1 lg:px-8">
                <label
                  htmlFor="hero-search-input"
                  className="block text-sm font-medium text-[#32353b]/70 sm:text-lg lg:text-[20px]"
                >
                  {activeTab === "AI" ? "Ask AI" : "Where"}
                </label>
                <div className="mt-1.5 flex items-center gap-3">
                  <Search className="h-5 w-5 shrink-0 text-[#32353b]/70" />
                  <input
                    id="hero-search-input"
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={
                      activeTab === "AI"
                        ? "e.g. 3 BHK in Gurgaon under ₹3 Cr with high ROI..."
                        : "Search by location, project, builder, PIN code, or ask AI..."
                    }
                    className="w-full bg-transparent text-sm text-[#111] placeholder:text-black/45 focus:outline-none sm:text-[15px]"
                  />
                  <Sparkles
                    className="hidden h-4 w-4 shrink-0 text-[#32353b]/70 sm:block"
                    aria-hidden="true"
                  />
                </div>
              </div>

              <div className="hidden h-10 w-px bg-[#e5e7eb] lg:block" />

              {/* CTA Button */}
              <button
                type="submit"
                className="flex h-[56px] w-full shrink-0 cursor-pointer items-center justify-center rounded-[8px] bg-[#e51a4b] px-8 text-base font-medium text-white transition hover:bg-[#c91541] lg:h-[68px] lg:w-[250px] lg:text-[19px]"
              >
                {activeTab === "AI" ? "Ask AI Advisor" : "Browse Properties"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </header>
  );
}
