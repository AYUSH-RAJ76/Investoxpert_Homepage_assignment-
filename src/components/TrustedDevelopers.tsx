export function TrustedDevelopers() {
  return (
    <section
      aria-label="Our Trusted Developers"
      className="w-full bg-[#f7f8f8] py-7 sm:py-9"
    >
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-center gap-6 px-5 sm:gap-8 sm:px-10 lg:flex-nowrap lg:justify-center lg:gap-10 lg:px-[100px]">
        <p className="w-auto text-center text-[11px] font-semibold uppercase leading-[1.45] tracking-wider text-[#1a1a18] sm:w-[92px] sm:text-left sm:text-[12px]">
          Our Trusted Developers
        </p>

        <span
          className="hidden h-10 w-px bg-[#1a1a18]/25 lg:block"
          aria-hidden="true"
        />

        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-5 sm:gap-x-10 lg:flex-nowrap lg:gap-x-10">
          {/* Palm Olympia */}
          <div className="flex items-center gap-1.5 opacity-95 transition hover:opacity-100">
            <img
              src="/figma/111ba68ede037c34.svg"
              alt="Palm Olympia emblem"
              className="h-9 w-auto object-contain"
              style={{
                WebkitMaskImage: "url('/figma/01eb1e79653c01fe.svg')",
                maskImage: "url('/figma/01eb1e79653c01fe.svg')",
                WebkitMaskSize: "contain",
                maskSize: "contain",
                WebkitMaskRepeat: "no-repeat",
                maskRepeat: "no-repeat",
                WebkitMaskPosition: "center",
                maskPosition: "center",
              }}
            />
            <div className="leading-none">
              <span className="block font-serif text-[15px] font-bold tracking-tight text-[#1a1a18]">
                Palm
              </span>
              <span className="block font-serif text-[13px] font-semibold tracking-tight text-[#1a1a18]">
                Olympia
              </span>
            </div>
          </div>

          {/* M3M */}
          <img
            src="/figma/1d61173c51e037f0.svg"
            alt="M3M India"
            className="h-[30px] w-auto object-contain transition hover:scale-105"
          />

          {/* Lodha */}
          <img
            src="/figma/0300d28920f5ef23.svg"
            alt="Lodha"
            className="h-[14px] w-auto object-contain transition hover:scale-105"
          />

          {/* DLF */}
          <img
            src="/figma/bd23dfa224992acd.svg"
            alt="DLF"
            className="h-[28px] w-auto object-contain transition hover:scale-105"
          />

          {/* Sobha Realty */}
          <img
            src="/figma/bbd89219f3274ce3.svg"
            alt="Sobha Realty"
            className="h-[30px] w-auto object-contain transition hover:scale-105"
          />

          {/* Omaxe */}
          <img
            src="/figma/260bdb1d9f16c220.svg"
            alt="Omaxe"
            className="h-[28px] w-auto object-contain transition hover:scale-105"
          />

          {/* Emaar India */}
          <div className="flex flex-col items-center gap-0.5 transition hover:scale-105">
            <img
              src="/figma/a252740e25257ea0.svg"
              alt="Emaar"
              className="h-[13px] w-auto object-contain"
            />
            <img
              src="/figma/644099735947503a.svg"
              alt="India"
              className="h-[5px] w-auto object-contain"
            />
          </div>

          <a
            href="#featured-projects"
            className="inline-flex h-[38px] items-center justify-center rounded-[7px] border border-black px-4 text-xs font-normal text-black transition hover:bg-black hover:text-white whitespace-nowrap"
          >
            &amp; 50+ More
          </a>
        </div>
      </div>
    </section>
  );
}
