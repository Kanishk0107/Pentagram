// FILE: src/lib/portfolio-data.ts
// Complete portfolio project data — NO client names, only location & style.
// Images map to /portfolio/[slug]/1.jpg, 2.jpg, etc.

export interface PortfolioProject {
  slug: string;
  title: string;
  location: string;
  category: PortfolioCategory;
  description: string;
  area: string;
  style: string;
  year: string;
  coverImage: string;
  images: string[];
  featured: boolean;
}

export type PortfolioCategory =
  | "all"
  | "residential"
  | "luxury-villa"
  | "compact";

export const PORTFOLIO_CATEGORIES: {
  value: PortfolioCategory;
  label: string;
}[] = [
  { value: "all", label: "All Projects" },
  { value: "residential", label: "Residential" },
  { value: "luxury-villa", label: "Luxury Villa" },
  { value: "compact", label: "Compact Homes" },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: "sector-27-residence",
    title: "The Ivory Loft",
    location: "Sector 27, Gurgaon",
    category: "residential",
    description:
      "A sprawling residence reimagined with warm ivory tones, bespoke walnut joinery, and dramatic ambient lighting. Every room channels a curated east-meets-west dialogue.",
    area: "3,200 sq.ft",
    style: "Contemporary Warm",
    year: "2024",
    coverImage: "/portfolio/sector-27-residence/1.jpg",
    images: Array.from({ length: 8 }, (_, i) => `/portfolio/sector-27-residence/${i + 1}.jpg`),
    featured: true,
  },
  {
    slug: "primanti-classic",
    title: "Primanti Heritage",
    location: "Tata Primanti, Gurgaon",
    category: "luxury-villa",
    description:
      "A villa that honours classical proportions while breathing through modern materials — fluted marble, brass inlays, and hand-finished plaster walls.",
    area: "4,500 sq.ft",
    style: "Neo-Classical",
    year: "2024",
    coverImage: "/portfolio/primanti-classic/1.jpg",
    images: Array.from({ length: 7 }, (_, i) => `/portfolio/primanti-classic/${i + 1}.jpg`),
    featured: true,
  },
  {
    slug: "cleo-county-elegance",
    title: "Cleo Atelier",
    location: "Cleo County, Noida",
    category: "residential",
    description:
      "Soft pastels meet structured geometry in this apartment designed for a young creative couple — an atelier of light, texture, and intentional restraint.",
    area: "2,100 sq.ft",
    style: "Modern Minimal",
    year: "2023",
    coverImage: "/portfolio/cleo-county-elegance/1.jpg",
    images: Array.from({ length: 7 }, (_, i) => `/portfolio/cleo-county-elegance/${i + 1}.jpg`),
    featured: false,
  },
  {
    slug: "palm-drive-luxury",
    title: "Palm Drive Suite",
    location: "Emaar Palm Drive, Gurgaon",
    category: "luxury-villa",
    description:
      "A single statement room that distils the entire Pentagram philosophy — monolithic stone, liquid brass, and controlled natural light.",
    area: "5,800 sq.ft",
    style: "Luxury Minimal",
    year: "2023",
    coverImage: "/portfolio/palm-drive-luxury/1.jpg",
    images: ["/portfolio/palm-drive-luxury/1.jpg"],
    featured: true,
  },
  {
    slug: "uptown-modern",
    title: "Uptown Horizon",
    location: "Ireo Uptown, Gurgaon",
    category: "residential",
    description:
      "Panoramic city views framed by blackened steel and floor-to-ceiling glass. An urban penthouse that lets the skyline do the talking.",
    area: "3,400 sq.ft",
    style: "Urban Industrial",
    year: "2023",
    coverImage: "/portfolio/uptown-modern/1.jpg",
    images: Array.from({ length: 7 }, (_, i) => `/portfolio/uptown-modern/${i + 1}.jpg`),
    featured: true,
  },
  {
    slug: "mountville-retreat",
    title: "Mountville Sanctuary",
    location: "Mapsko Mountville, Faridabad",
    category: "compact",
    description:
      "Proof that soul doesn't need square footage. A compact three-bedroom elevated through multi-functional furniture, hidden storage, and a curated colour story.",
    area: "1,450 sq.ft",
    style: "Scandinavian Warm",
    year: "2022",
    coverImage: "/portfolio/mountville-retreat/1.jpg",
    images: Array.from({ length: 6 }, (_, i) => `/portfolio/mountville-retreat/${i + 1}.jpg`),
    featured: false,
  },
  {
    slug: "victory-valley-serenity",
    title: "Valley Serenity",
    location: "Ireo Victory Valley, Gurgaon",
    category: "luxury-villa",
    description:
      "Spa-grade calm in every room — terrazzo flooring, muted sage walls, integrated LED coves, and a kitchen that could rival a Michelin-star studio.",
    area: "4,100 sq.ft",
    style: "Contemporary Zen",
    year: "2023",
    coverImage: "/portfolio/victory-valley-serenity/1.jpg",
    images: Array.from({ length: 7 }, (_, i) => `/portfolio/victory-valley-serenity/${i + 1}.jpg`),
    featured: true,
  },
  {
    slug: "gaur-city-contemporary",
    title: "Gaur Prism",
    location: "Gaur City, Greater Noida",
    category: "compact",
    description:
      "A young family's first home — vibrant accent walls, modular storage systems, and a playful kids' zone that grows with them.",
    area: "1,200 sq.ft",
    style: "Contemporary Playful",
    year: "2022",
    coverImage: "/portfolio/gaur-city-contemporary/1.jpg",
    images: Array.from({ length: 6 }, (_, i) => `/portfolio/gaur-city-contemporary/${i + 1}.jpg`),
    featured: false,
  },
  {
    slug: "primanti-modern",
    title: "Primanti Vogue",
    location: "Tata Primanti, Gurgaon",
    category: "luxury-villa",
    description:
      "High fashion translated into architecture — monochrome palettes, statement lighting, and furnishings sourced from across three continents.",
    area: "4,200 sq.ft",
    style: "Luxury Glam",
    year: "2021",
    coverImage: "/portfolio/primanti-modern/1.jpg",
    images: Array.from({ length: 6 }, (_, i) => `/portfolio/primanti-modern/${i + 1}.jpg`),
    featured: false,
  },
  {
    slug: "pioneer-park-studio",
    title: "Pioneer Canvas",
    location: "Pioneer Park, Gurgaon",
    category: "residential",
    description:
      "An art collector's apartment where every wall is a gallery — track lighting systems, rotating display niches, and a living room that doubles as a private salon.",
    area: "2,800 sq.ft",
    style: "Art-Deco Modern",
    year: "2023",
    coverImage: "/portfolio/pioneer-park-studio/1.jpg",
    images: Array.from({ length: 7 }, (_, i) => `/portfolio/pioneer-park-studio/${i + 1}.jpg`),
    featured: true,
  },
  {
    slug: "ourania-bespoke",
    title: "Ourania Signature",
    location: "TDI Ourania, Gurgaon",
    category: "residential",
    description:
      "Custom everything — from hand-poured concrete countertops to locally forged iron railings. A home that wears its craft on its sleeve.",
    area: "3,000 sq.ft",
    style: "Artisan Industrial",
    year: "2022",
    coverImage: "/portfolio/ourania-bespoke/1.jpg",
    images: Array.from({ length: 7 }, (_, i) => `/portfolio/ourania-bespoke/${i + 1}.jpg`),
    featured: false,
  },
  {
    slug: "victory-valley-opulent",
    title: "Valley Opulence",
    location: "Ireo Victory Valley, Gurgaon",
    category: "luxury-villa",
    description:
      "Gold leaf, Italian marble, and a private cinema room — unabashed opulence tempered by architectural discipline and impeccable spatial planning.",
    area: "4,600 sq.ft",
    style: "Luxury Opulent",
    year: "2024",
    coverImage: "/portfolio/victory-valley-opulent/1.jpg",
    images: Array.from({ length: 6 }, (_, i) => `/portfolio/victory-valley-opulent/${i + 1}.jpg`),
    featured: true,
  },
  {
    slug: "victory-valley-grand",
    title: "Valley Grand",
    location: "Ireo Victory Valley, Gurgaon",
    category: "luxury-villa",
    description:
      "The flagship project — a penthouse duplex with double-height living, a floating staircase, rooftop garden, and a material palette that reads like a design manifesto.",
    area: "6,200 sq.ft",
    style: "Grand Luxury",
    year: "2024",
    coverImage: "/portfolio/victory-valley-grand/1.jpg",
    images: Array.from({ length: 7 }, (_, i) => `/portfolio/victory-valley-grand/${i + 1}.jpg`),
    featured: true,
  },
];

// Featured projects for homepage showcase (8 best)
export const FEATURED_PROJECTS = PORTFOLIO_PROJECTS.filter((p) => p.featured);

// One hero image from each project for the homepage reel
export const SHOWCASE_IMAGES = PORTFOLIO_PROJECTS.map((p) => ({
  src: p.coverImage,
  title: p.title,
  location: p.location,
  slug: p.slug,
}));
