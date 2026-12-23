"use client";

import { useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import type { ProjectFilter, ProjectItem } from "@/types/homepage";
import { useConsultationModal } from "@/components/ConsultationModal";
import type { ProjectSearch } from "@/lib/project-search";

interface FeaturedProjectsProps {
  filters: ProjectFilter[];
  cities: string[];
  projects: ProjectItem[];
  search: ProjectSearch;
}

export function FeaturedProjects({
  filters,
  cities,
  projects,
  search,
}: FeaturedProjectsProps) {
  const { openModal } = useConsultationModal();
  const [selectedFilter, setSelectedFilter] = useState<ProjectFilter>("Newest");
  const [selectedCity, setSelectedCity] = useState(search.city || (search.query ? "All cities" : "Gurgaon"));
  const [cityOpen, setCityOpen] = useState(false);
  const [activeSearch, setActiveSearch] = useState(search);

  const searchWords = (activeSearch.query || "")
    .toLowerCase()
    .split(/\W+/)
    .filter((word) => word.length > 1 && !["in", "under", "with", "for", "the", "high", "roi"].includes(word));
  const displayProjects = projects.filter((project) => {
    const text = `${project.name} ${project.city} ${project.location} ${project.developerName} ${project.unitType} ${project.tag}`.toLowerCase();
    return (
      (selectedFilter === "Newest" || project.categories.includes(selectedFilter)) &&
      (selectedCity === "All cities" || project.city.toLowerCase() === selectedCity.toLowerCase()) &&
      (!activeSearch.type || activeSearch.type === "Residential" || activeSearch.type === "Luxury Villas" && project.unitType.toLowerCase().includes("villa")) &&
      activeSearch.mode !== "Rent" &&
      searchWords.every((word) => text.includes(word))
    );
  });

  return (
    <section
      id="featured-projects"
      className="mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-10 lg:px-[160px] lg:py-[92px]"
    >
      {/* Header Row */}
      <div className="flex flex-col justify-between gap-6 xl:flex-row xl:items-center">
        <div>
          <p className="text-[14px] font-medium text-[#e51a4b] sm:text-[15px]">
            Featured Projects
          </p>

          <div className="relative mt-1 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCityOpen((o) => !o)}
              className="inline-flex cursor-pointer items-center gap-2 text-left text-[22px] font-medium text-[#070a0f] sm:text-[25px]"
              aria-expanded={cityOpen}
            >
              <span>Featured Projects in {selectedCity}</span>
              <ChevronDown
                className={`h-5 w-5 fill-[#e51a4b] text-[#e51a4b] transition-transform ${
                  cityOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {cityOpen && (
              <div className="absolute left-0 top-full z-20 mt-2 w-48 overflow-hidden rounded-lg border border-[#e5e7eb] bg-white shadow-lg">
                {["All cities", ...cities].map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => {
                      setSelectedCity(c);
                      setCityOpen(false);
                      setActiveSearch({});
                    }}
                    className={`block w-full cursor-pointer px-4 py-2 text-left text-sm transition hover:bg-[#f7f8f8] ${
                      c === selectedCity
                        ? "font-semibold text-[#e51a4b]"
                        : "text-[#111]"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            )}
          </div>

          <p className="mt-1 text-xs font-medium text-[#a7a7a7]">
            Curated opportunities matching your search.
          </p>
        </div>

        {/* Filter Chips */}
        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          {filters.map((filter) => {
            const active = selectedFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setSelectedFilter(filter)}
                className={`h-[32px] cursor-pointer rounded-[4px] px-4 text-[11px] font-medium transition whitespace-nowrap ${
                  active
                    ? "bg-[#e51a4b] text-white shadow-sm"
                    : "border border-[#ebeded] bg-white text-[#111] hover:border-[#e51a4b]/50 hover:text-[#e51a4b]"
                }`}
              >
                {filter}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => {
              setSelectedCity("All cities");
              setSelectedFilter("Newest");
              setActiveSearch({});
            }}
            className="inline-flex items-center gap-2 pl-1 text-[12px] font-medium text-[#e51a4b] transition hover:gap-3 whitespace-nowrap"
          >
            View All Projects
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {displayProjects.length === 0 && (
          <p className="col-span-full rounded-lg bg-[#f7f8f8] p-6 text-sm text-[#32353b]">
            {activeSearch.mode === "Rent"
              ? "Rental listings are not currently available in this collection."
              : "No projects match these selections. Try another city or view all projects."}
          </p>
        )}
        {displayProjects.map((project) => (
          <article
            key={project.id}
            className="group ix-card-shadow flex flex-col overflow-hidden rounded-[10px] bg-white transition duration-300 hover:-translate-y-1"
          >
            {/* Image Header */}
            <div className="relative h-[152px] w-full overflow-hidden">
              <img
                src={project.image}
                alt={project.name}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-black/60 to-transparent" />

              {/* Tag */}
              <span className="absolute left-3.5 top-2.5 rounded-[5px] bg-white px-3 py-1.5 text-[10px] font-medium text-[#4d402d] shadow-sm">
                {project.tag}
              </span>

              {/* Developer Badge */}
              <div className="absolute bottom-0 left-3.5 flex h-[24px] w-[52px] items-center justify-center rounded-t-[4px] bg-white px-1.5 py-1 shadow-sm">
                <img
                  src={project.developerLogo}
                  alt={project.developerName}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            </div>

            {/* Body */}
            <div className="flex flex-1 flex-col p-4">
              <h3 className="text-[16px] font-medium leading-snug text-[#222]">
                {project.name}
              </h3>
              <p className="mt-0.5 text-[12px] font-medium text-[#a0a1a1]">
                {project.location}
              </p>

              <div className="mt-2.5 flex items-baseline gap-1.5">
                <span className="text-[16px] font-semibold text-[#222]">
                  {project.price}
                </span>
                <span className="text-[12px] font-medium text-[#a0a1a1]">
                  Onwards
                </span>
              </div>

              <p className="mt-1.5 text-[11px] font-medium text-[#a0a1a1]">
                {project.unitType}
              </p>

              <div className="mt-2.5 flex items-center justify-between gap-2">
                <span className="text-[10px] font-medium text-[#a0a1a1]">
                  {project.possession}
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[9px] font-medium text-[#198838] whitespace-nowrap ${
                    project.scoreTinted
                      ? "bg-[#f3f3df]"
                      : "border border-[#198838]"
                  }`}
                >
                  Score: {project.score}
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  openModal({
                    title: project.name,
                    subtitle: `Request floor plans, pricing, and site visit details for ${project.name} (${project.location}).`,
                    contextLabel: project.developerName,
                  })
                }
                className={`mt-4 flex h-[34px] w-full cursor-pointer items-center justify-between rounded-[4px] px-3.5 text-[11px] font-medium text-white transition ${
                  project.featuredAction
                    ? "bg-[#e51a4b] hover:bg-[#c91541]"
                    : "bg-[#9c9c9c] group-hover:bg-[#e51a4b]"
                }`}
              >
                <span>View Details</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
