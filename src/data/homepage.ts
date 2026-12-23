import type { HomepageData } from "@/types/homepage";

export const HOMEPAGE_DATA: Omit<HomepageData, "renderedAt"> = {
  projectFilters: [
    "Newest",
    "Highest ROI",
    "Luxury",
    "Ready To Move",
    "Under construction",
  ],
  projectCities: ["Gurgaon", "Noida", "Pune", "Mumbai", "Bangalore"],
  projects: [
    {
      id: "samsara-vilasa",
      name: "Samsara Vilasa 2.0",
      city: "Gurgaon",
      location: "Sector 63, Gurgaon",
      price: "₹ 4.97 Cr*",
      unitType: "3,4 BHK",
      possession: "Possession: Dec 2027",
      score: "9.2/10",
      tag: "Luxury",
      image: "/figma/aaecf569ecf7a59a.png",
      developerLogo: "/figma/d1d7494cc320fb46.png",
      developerName: "Adani Realty",
      categories: ["Newest", "Luxury", "Under construction"],
      featuredAction: true,
    },
    {
      id: "ace-the-nest",
      name: "Ace The Nest Noida",
      city: "Noida",
      location: "Sector 22A, Greater Noida",
      price: "₹ 55 Lakhs*",
      unitType: "1 BHK residences",
      possession: "Possession: Dec 2026",
      score: "9.5/10",
      tag: "New Launch",
      image: "/figma/e49997e6bc44224c.png",
      developerLogo: "/figma/ecbf942ad8b984e1.png",
      developerName: "ACE Group",
      categories: ["Newest", "Highest ROI", "Under construction"],
      scoreTinted: true,
    },
    {
      id: "m3m-capital",
      name: "M3M Capital Gurgaon",
      city: "Gurgaon",
      location: "Sector 113, Gurugram",
      price: "₹ 2.93 Cr*",
      unitType: "2,4 BHK residences",
      possession: "Possession: Dec 2026",
      score: "9.8/10",
      tag: "Premium",
      image: "/figma/e9b2dfb9fea44ed0.png",
      developerLogo: "/figma/afc2939529372582.svg",
      developerName: "M3M India",
      categories: ["Newest", "Highest ROI", "Luxury", "Ready To Move"],
    },
    {
      id: "emaar-urban-oasis",
      name: "Emaar Urban Oasis",
      city: "Gurgaon",
      location: "Sector 71, Gurgaon",
      price: "₹ 4 Cr*",
      unitType: "3,4 BHK residences",
      possession: "Possession: Dec 2027",
      score: "9.5/10",
      tag: "High ROI",
      image: "/figma/acbf983a9a051065.png",
      developerLogo: "/figma/afc2939529372582.svg",
      developerName: "Emaar India",
      categories: ["Newest", "Highest ROI", "Ready To Move", "Under construction"],
    },
  ],
  cityMarkets: [
    {
      id: "gurgaon",
      name: "Gurgaon",
      avgPrice: "16,500",
      image: "/figma/fddad0e8a62a7c4e.png",
    },
    {
      id: "noida",
      name: "Noida",
      avgPrice: "6,250",
      image: "/figma/af26d755e87288e8.png",
    },
    {
      id: "pune",
      name: "Pune",
      avgPrice: "9,200",
      image: "/figma/332d25946c09764e.png",
    },
    {
      id: "mumbai",
      name: "Mumbai",
      avgPrice: "27,000",
      image: "/figma/a2b0ea0cb571d7fc.png",
    },
    {
      id: "bangalore",
      name: "Bangalore",
      avgPrice: "11,000",
      image: "/figma/492691d9d97a6a98.png",
    },
  ],
  insights: [
    {
      id: "regional-plan-2041",
      badge: "Market Insights",
      title: "Regional Plan 2041: A New Era for NCR",
      subtitle:
        "A strategic vision focused on infrastructure, smart urban expansion, and long-term capital appreciation.",
      source: "Fortune India",
      image: "/figma/8a38c2fc0c15beba.png",
    },
    {
      id: "global-realty-benchmark",
      badge: "Market Insights",
      title: "Global Realty Sets New Benchmark in Luxury Living",
      subtitle:
        "Institutional capital and NRI demand continue to drive record absorption in Grade-A residential launches.",
      source: "Economic Times",
      image: "/figma/16d2acde91c71f7a.png",
    },
    {
      id: "noida-expressway-outlook",
      badge: "Policy & Infra",
      title: "Noida International Airport: Catalyst for Growth",
      subtitle:
        "Why Sector 22A and Yamuna Expressway corridors are emerging as North India's fastest appreciating hubs.",
      source: "Realty+",
      image: "/figma/8aca1a7882f97f19.png",
    },
    {
      id: "high-roi-corridors",
      badge: "Research",
      title: "Smart Cities & High-ROI Investment Corridors",
      subtitle:
        "Data-backed analysis comparing rental yields and price appreciation across India's top 6 metro markets.",
      source: "Moneycontrol",
      image: "/figma/457be19e26124c1f.png",
    },
  ],
  awards: [
    {
      id: "et-iconic",
      badge: "Award",
      title: "Excellent Iconic Real Estate Consultancy",
      subtitle: "Awarded at ET Now Business Conclave & Awards",
      source: "Economic Times",
      image: "/figma/6053ed0f958dc468.png",
    },
    {
      id: "et-leadership-2025",
      badge: "Award",
      title: "Excellence in Real Estate Consultancy (2025)",
      subtitle: "Awarded in ET Leadership Excellence Awards (North)",
      source: "Media Coverage",
      image: "/figma/2ff0cbc6a097ed59.png",
    },
    {
      id: "emerging-proptech-2025",
      badge: "Award",
      title: "Emerging Proptech Brand of the Year",
      subtitle: "Awarded at ET Young Industry Leaders Awards 2025",
      source: "Economic Times",
      image: "/figma/e6fc6f8a3592e0b6.png",
    },
    {
      id: "advisory-services-2024",
      badge: "Media Coverage",
      title: "Excellence in Real Estate Advisory Services (2024)",
      subtitle: "Awarded in Times Realty & Infrastructure Conclave",
      source: "Times Realty",
      image: "/figma/ac43302dd14a377d.png",
      sourceLogo: "/figma/b90406b54ab854fd.png",
    },
  ],
  trustFeatures: [
    {
      id: "verified-network",
      title: "Verified Network",
      description:
        "We only partner with trusted, Grade A developers, so you can choose from reliable residential and commercial projects.",
      bgColor: "#fae8f3",
      iconSrc: "/figma/6d867ad0f1cd42ce.svg",
      iconAlt: "Verified Shield",
    },
    {
      id: "strategic-advisory",
      title: "Strategic Advisory",
      description:
        "We give personalized guidance for your goals so that you can identify opportunities that align with your investment plans.",
      bgColor: "#d8ffe4",
      iconSrc: "/figma/a8e19ee85bf024cd.svg",
      iconAlt: "Strategic Advisory",
    },
    {
      id: "research-led-insights",
      title: "Research-Led Insights",
      description:
        "Our recommendations are backed by market research, data analysis, and local expertise to support smarter investment guidance.",
      bgColor: "#e8f8ff",
      iconSrc: "/figma/1fbeb975746e3624.svg",
      iconAlt: "Research Trend",
    },
    {
      id: "end-to-end-assistance",
      title: "End-to-End Assistance",
      description:
        "From property selection to post-sales support, we stay with you throughout your investment journey.",
      bgColor: "#fff2dd",
      iconSrc: "/figma/e7eaf351c1a32ee0.svg",
      iconAlt: "End-to-End Support",
    },
  ],
  offices: [
    {
      id: "noida-hq",
      city: "Noida HQ",
      badge: "Head Office",
      address:
        "3rd Floor, Riana Aurelia, Plot 93-94, Sector 136, Noida, Uttar Pradesh 201305",
      hours: "Mon - Fri: 9:30 AM - 6:30 PM",
      phone: "+91 98800 83870",
      email: "info@investoxpert.com",
      image: "/figma/8aca1a7882f97f19.png",
      mapUrl: "https://maps.google.com/?q=Riana+Aurelia+Sector+136+Noida",
    },
    {
      id: "gurgaon-office",
      city: "Gurgaon",
      badge: "Experience Centre",
      address:
        "912-915, 9th Floor, JMD Megapolis, Sohna Road, Sector 48, Gurugram, Haryana 122018",
      hours: "Mon - Fri: 9:30 AM - 6:30 PM",
      phone: "+91 98800 83870",
      email: "info@investoxpert.com",
      image: "/figma/16d2acde91c71f7a.png",
      mapUrl: "https://maps.google.com/?q=JMD+Megapolis+Sector+48+Gurugram",
    },
    {
      id: "dubai-office",
      city: "Dubai",
      badge: "Experience Centre",
      address:
        "2107, Conrad Business Towers, Next to World Trade Center Metro Station, Sheikh Zayed Road, Dubai, UAE",
      hours: "Mon - Fri: 9:30 AM - 6:30 PM",
      phone: "+91 98800 83870",
      email: "info@investoxpert.com",
      image: "/figma/6c81c25ef1793a2b.png",
      mapUrl: "https://maps.google.com/?q=Conrad+Business+Towers+Dubai",
    },
    {
      id: "mumbai-office",
      city: "Mumbai (Thane West)",
      badge: "Experience Centre",
      address:
        "B-804, 8th Floor, B-Wing, Lodha Supremus, Kolshet Road, Thane (West), Mumbai, Maharashtra 400607",
      hours: "Mon - Fri: 9:30 AM - 6:30 PM",
      phone: "+91 98800 83870",
      email: "info@investoxpert.com",
      image: "/figma/82c6b96b5ac88a87.png",
      mapUrl: "https://maps.google.com/?q=Lodha+Supremus+Kolshet+Road+Thane",
    },
    {
      id: "pune-office",
      city: "Pune",
      badge: "Head Office",
      address:
        "Floor 8, Office 810 & 811, Nyati Emporious, Baner, Pune, Maharashtra 411045",
      hours: "Mon - Fri: 9:30 AM - 6:30 PM",
      phone: "+91 98800 83870",
      email: "info@investoxpert.com",
      image: "/figma/457be19e26124c1f.png",
      mapUrl: "https://maps.google.com/?q=Nyati+Emporious+Baner+Pune",
    },
    {
      id: "bangalore-office",
      city: "Bangalore",
      badge: "Head Office",
      address:
        "307, Joy Life, 1st & 2nd Floor, 3rd Block, HRBR Layout, Bengaluru, Karnataka 560043",
      hours: "Mon - Fri: 9:30 AM - 6:30 PM",
      phone: "+91 98800 83870",
      email: "info@investoxpert.com",
      image: "/figma/8a38c2fc0c15beba.png",
      mapUrl: "https://maps.google.com/?q=HRBR+Layout+Bengaluru",
    },
    {
      id: "hyderabad-office",
      city: "Hyderabad",
      badge: "Head Office",
      address:
        "Manjeera Trinity Corporate, #206, JNTU-HITECH City Road, KPHB 3rd Phase, Kukatpally, Telangana 500072",
      hours: "Mon - Fri: 9:30 AM - 6:30 PM",
      phone: "+91 98800 83870",
      email: "info@investoxpert.com",
      image: "/figma/e9aa233cad70433a.png",
      mapUrl: "https://maps.google.com/?q=Manjeera+Trinity+Corporate+Hyderabad",
    },
    {
      id: "kolkata-office",
      city: "Kolkata",
      badge: "Head Office",
      address:
        "Mani Casadona, Unit No. 5WS2E, 5th Floor, Plot No. IIF/04, Action Area II-F, Newtown, Kolkata, West Bengal 700156",
      hours: "Mon - Fri: 9:30 AM - 6:30 PM",
      phone: "+91 98800 83870",
      email: "info@investoxpert.com",
      image: "/figma/65c6da95f412643c.png",
      mapUrl: "https://maps.google.com/?q=Mani+Casadona+Newtown+Kolkata",
    },
  ],
  testimonials: [
    {
      id: "rahul-nisha",
      name: "Rahul & Nisha Malhotra",
      city: "Noida",
      quote:
        "Buying a home seemed difficult at first, but the InvestoXpert team made everything easy to understand. They guided us at every step and helped us make the right decision without any pressure.",
      attribution: "— Rahul & Nisha Malhotra,",
      role: "Homebuyers, Noida",
      image: "/figma/8ff28c85e3a65170.png",
    },
    {
      id: "vikram-mehta",
      name: "Vikram Mehta",
      city: "Mumbai",
      quote:
        "Their market research on Thane West saved us months of site visits. Transparent pricing, honest comparisons, and seamless paperwork from booking to registration.",
      attribution: "— Vikram Mehta,",
      role: "Investor, Mumbai",
      image: "/figma/c7282fc7d8f1bd5b.png",
    },
    {
      id: "rahul-sharma",
      name: "Rahul Sharma",
      city: "Gurugram",
      quote:
        "From evaluating appreciation corridors on Dwarka Expressway to negotiating the best payment plan, InvestoXpert stood by our family like a true advisor.",
      attribution: "— Rahul Sharma,",
      role: "Homebuyer, Gurugram",
      image: "/figma/e5bfdaf0cbf68e1e.png",
    },
    {
      id: "rajeev-mehta",
      name: "Rajeev Mehta",
      city: "Pune",
      quote:
        "As a first-time investor looking for strong rental yield in Baner, their data-backed shortlists gave me complete confidence before committing capital.",
      attribution: "— Rajeev Mehta,",
      role: "Investor, Pune",
      image: "/figma/3ef3f607248784cb.png",
    },
  ],
  events: [
    {
      id: "mappic-2025",
      title: "Mappic 2025",
      city: "Delhi",
      attendees: "150+ Attendees",
      image: "/figma/36affc7e54c2ea26.png",
      wide: true,
    },
    {
      id: "ix-property-expo",
      title: "InvestoXpert Property Expo",
      city: "Noida",
      attendees: "350+ Attendees",
      image: "/figma/f69c3163e0237565.png",
    },
    {
      id: "maha-property-2024",
      title: "Maha Property Day 2024",
      city: "Noida",
      attendees: "500+ Attendees",
      image: "/figma/aaa3898a7f359765.png",
    },
    {
      id: "maha-property-day",
      title: "Maha Property Day",
      city: "Noida",
      attendees: "500+ Attendees",
      image: "/figma/f3860742c82fce34.png",
    },
  ],
  journeySteps: [
    {
      number: "01",
      title: "Select Property",
      subtitle: "Find Your Perfect Match",
      description:
        "Browse verified properties and choose the one that fits your needs and budget.",
      icon: "/figma/9f68944008b88e23.svg",
      image: "/figma/06ceec44ef29b9eb.png",
      side: "right",
    },
    {
      number: "02",
      title: "Meet Our Expert",
      subtitle: "Guidance Every Step of the Way",
      description:
        "Get expert advice to help you make the right decision with confidence.",
      icon: "/figma/9160d8a70c8293a0.svg",
      image: "/figma/57ed600160d5c3af.png",
      side: "left",
    },
    {
      number: "03",
      title: "Visit Property",
      subtitle: "See It for Yourself",
      description:
        "Schedule a visit and experience the property firsthand before making your choice.",
      icon: "/figma/85c2b67c4c01cbc6.svg",
      image: "/figma/605e95aef17ec615.png",
      side: "right",
    },
    {
      number: "04",
      title: "Loan Assistance",
      subtitle: "Easy Financing Options",
      description:
        "We help you find the right home loan with guidance throughout the process.",
      icon: "/figma/e9e8a7164dd180fb.svg",
      image: "/figma/1facdc5723ebdfe4.png",
      side: "left",
    },
    {
      number: "05",
      title: "Book Your Home",
      subtitle: "Make It Yours",
      description:
        "Complete the paperwork with our support and book your new home.",
      icon: "/figma/1b9ed7fc4387529e.svg",
      image: "/figma/112b216f3ee2d929.png",
      side: "right",
    },
    {
      number: "06",
      title: "Customer Support",
      subtitle: "We're Here for You",
      description:
        "Even after your purchase, we're here to help with any questions or assistance you need.",
      icon: "/figma/ce15da1f5c86acf3.svg",
      image: "/figma/f083e402155bf643.png",
      side: "left",
    },
  ],
  coreValues: [
    {
      id: "integrity",
      title: "Integrity",
      description:
        "We believe every relationship begins with trust. That's why transparency guides every recommendation we make.",
      icon: "/figma/f49267606578534e.svg",
    },
    {
      id: "accountability",
      title: "Accountability",
      description:
        "We take responsibility for outcomes, approaching every challenge with initiative, and a solutions-first mindset.",
      icon: "/figma/2154d31bf0003da2.svg",
    },
    {
      id: "client-commitment",
      title: "Client Commitment",
      description:
        "Our clients always come first. We listen carefully, understand their needs, and act with their best interests in mind.",
      icon: "/figma/5b2703945dea2f4c.svg",
    },
    {
      id: "excellence",
      title: "Excellence",
      description:
        "We continuously raise our standards and strive for exceptional execution in everything we do.",
      icon: "/figma/060ececc9f884ac5.svg",
    },
  ],
  faqs: [
    {
      id: "faq-1",
      question: "How does InvestoXpert help me choose the right property?",
      answer:
        "Our advisors evaluate your budget, investment horizon, preferred micro-markets, and risk profile against verified RERA-registered projects from Grade-A developers so you can compare options objectively before booking.",
    },
    {
      id: "faq-2",
      question: "Do you charge any fees for consultation?",
      answer:
        "No. Initial property advisory, shortlisting, site visits, and consultation sessions with InvestoXpert advisors are completely free for homebuyers and investors.",
    },
    {
      id: "faq-3",
      question: "Can I get expert guidance for NRI investments?",
      answer:
        "Yes. We have dedicated NRI advisory desks across India and Dubai offering virtual walkthroughs, FEMA/tax compliance coordination, POA assistance, and end-to-end documentation support.",
    },
    {
      id: "faq-4",
      question: "How do I schedule a site visit or consultation?",
      answer:
        "Click 'Schedule a Free Consultation' or 'Book Appointment' at any of our 8 Experience Centres. An advisor will confirm your preferred slot and arrange guided site visits.",
    },
    {
      id: "faq-5",
      question: "What documents are required to book a property?",
      answer:
        "Typically, you'll need valid ID & address proof (PAN card, Aadhaar/Passport), passport-size photographs, and the booking amount cheque or transfer confirmation. For loans, income proofs and bank statements are required.",
    },
  ],
};
