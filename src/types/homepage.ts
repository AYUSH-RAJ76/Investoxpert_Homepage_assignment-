export type ProjectFilter =
  | "Newest"
  | "Highest ROI"
  | "Luxury"
  | "Ready To Move"
  | "Under construction";

export interface ProjectItem {
  id: string;
  name: string;
  city: string;
  location: string;
  price: string;
  unitType: string;
  possession: string;
  score: string;
  tag: string;
  image: string;
  developerLogo: string;
  developerName: string;
  categories: ProjectFilter[];
  scoreTinted?: boolean;
  featuredAction?: boolean;
}

export interface CityMarket {
  id: string;
  name: string;
  avgPrice: string;
  image: string;
}

export interface InsightItem {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  source: string;
  image: string;
}

export interface AwardItem {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  source: string;
  image: string;
  sourceLogo?: string;
}

export interface TrustFeature {
  id: string;
  title: string;
  description: string;
  bgColor: string;
  iconSrc: string;
  iconAlt: string;
}

export interface OfficeLocation {
  id: string;
  city: string;
  badge: "Head Office" | "Experience Centre";
  address: string;
  hours: string;
  phone: string;
  email: string;
  image: string;
  mapUrl: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  city: string;
  quote: string;
  attribution: string;
  role: string;
  image: string;
}

export interface EventItem {
  id: string;
  title: string;
  city: string;
  attendees: string;
  image: string;
  wide?: boolean;
}

export interface JourneyStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  image: string;
  side: "right" | "left";
}

export interface CoreValueItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface HomepageData {
  renderedAt: string;
  projectFilters: ProjectFilter[];
  projectCities: string[];
  projects: ProjectItem[];
  cityMarkets: CityMarket[];
  insights: InsightItem[];
  awards: AwardItem[];
  trustFeatures: TrustFeature[];
  offices: OfficeLocation[];
  testimonials: TestimonialItem[];
  events: EventItem[];
  journeySteps: JourneyStep[];
  coreValues: CoreValueItem[];
  faqs: FaqItem[];
}
