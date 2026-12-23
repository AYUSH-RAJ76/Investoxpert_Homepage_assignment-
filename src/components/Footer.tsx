export function Footer() {
  return (
    <footer className="w-full bg-[#050a08] text-white">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-10 lg:px-[80px] lg:py-[76px]">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1.3fr_0.8fr_0.8fr] lg:gap-12">
          {/* Column 1: Logo & About */}
          <div className="max-w-[330px]">
            <a href="#" aria-label="InvestoXpert Home" className="inline-block">
              <img
                src="/figma/f6e5dcf4fb20cc68.svg"
                alt="InvestoXpert"
                className="h-[52px] w-auto object-contain"
              />
            </a>
            <p className="mt-6 text-[13px] font-light leading-[1.8] text-white/70">
              InvestoXpert is one of the fastest-growing companies in the real
              estate advisory arena, offering comprehensive services to help
              buyers and investors make confident decisions.
            </p>
          </div>

          {/* Column 2: Contact Us */}
          <div className="max-w-[324px]">
            <h3 className="text-[16px] font-semibold text-white">Contact Us</h3>
            <div className="mt-5 space-y-3 text-[13px] font-light leading-[1.7] text-white/70">
              <p>
                C-102, Sector 65, Phase 2, Noida, Uttar Pradesh 201301, India
              </p>
              <p>
                CALL US:{" "}
                <a
                  href="tel:+919880083870"
                  className="text-white/90 transition hover:text-[#e51a4b]"
                >
                  +91 98800 83870
                </a>
              </p>
              <p>
                MAIL US:{" "}
                <a
                  href="mailto:info@investoxpert.com"
                  className="text-white/90 transition hover:text-[#e51a4b]"
                >
                  info@investoxpert.com
                </a>
              </p>
            </div>
          </div>

          {/* Column 3: Quick Links */}
          <div>
            <h3 className="text-[16px] font-semibold text-white">Quick Links</h3>
            <ul className="mt-5 space-y-3 text-[13px] font-light text-white/70">
              <li>
                <a href="#" className="transition hover:text-white">
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#what-we-stand-for"
                  className="transition hover:text-white"
                >
                  Careers
                </a>
              </li>
              <li>
                <a
                  href="#why-investoxpert"
                  className="transition hover:text-white"
                >
                  About Us
                </a>
              </li>
              <li>
                <a href="#our-presence" className="transition hover:text-white">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Resources */}
          <div>
            <h3 className="text-[16px] font-semibold text-white">Resources</h3>
            <ul className="mt-5 space-y-3 text-[13px] font-light text-white/70">
              <li>
                <a href="#faq" className="transition hover:text-white">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="#market-intelligence"
                  className="transition hover:text-white"
                >
                  Blog
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row">
          <p>© {new Date().getFullYear()} InvestoXpert. All rights reserved.</p>
          <p>Built with Next.js App Router, TypeScript &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
