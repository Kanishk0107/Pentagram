// FILE: src/lib/constants.ts
// Centralised site data: metadata, navigation, social links, and brand content.

import type { NavItem, SocialLink, Stat, FAQItem } from "./types";

/* ═══════════════════════════════════════════════
   SITE METADATA
   ═══════════════════════════════════════════════ */

export const SITE = {
  name: "Pentagram",
  legalName: "Pentagram Expert",
  tagline: "Luxury Interiors, Engineered with Intelligence",
  description:
    "Pentagram is an AI-powered interior design and execution studio serving Gurugram and Delhi NCR. We blend technology with craft to create spaces that inspire.",
  url: "https://pentagram.expert",
  phone: "+91 92179 83737",
  email: "care@pentagram.expert",
  address: {
    street: "Opp. DLF Alameda, Near Whiteland Mall, Sector 71",
    city: "Gurugram",
    state: "Haryana",
    zip: "",
    country: "India",
  },
  social: {
    instagram: "https://www.instagram.com/pentagram.expert/",
    facebook: "https://www.facebook.com/pentagramexpert",
    linkedin: "https://www.linkedin.com/company/pentagramexpert/",
    youtube: "https://www.youtube.com/@pentagramexpert",
  },
} as const;

/* ═══════════════════════════════════════════════
   PRIMARY NAVIGATION
   ═══════════════════════════════════════════════ */

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Home Interiors", href: "/services#residential", description: "Bespoke living spaces crafted around your lifestyle, from concept to handover." },
      { label: "Commercial Interiors", href: "/services#commercial", description: "High-performance workspaces and brand environments that drive productivity." },
      { label: "Turnkey Execution", href: "/services#turnkey", description: "End-to-end project management — design, procurement, and on-site delivery." },
      { label: "Design Visualization", href: "/services#ai-design", description: "Photorealistic 3D renders and AI-powered layouts before a single nail is hammered." },
    ],
  },

  { label: "Portfolio", href: "/portfolio" },
  { label: "Estimator", href: "/estimator" },
  { label: "About", href: "/about" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_LEGAL: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Payment Terms", href: "/payment-terms" },
];

/* ═══════════════════════════════════════════════
   SOCIAL LINKS
   ═══════════════════════════════════════════════ */

export const SOCIAL_LINKS: SocialLink[] = [
  { platform: "Instagram", href: SITE.social.instagram, icon: "Instagram" },
  { platform: "Facebook", href: SITE.social.facebook, icon: "Facebook" },
  { platform: "LinkedIn", href: SITE.social.linkedin, icon: "Linkedin" },
  { platform: "YouTube", href: SITE.social.youtube, icon: "Youtube" },
];

/* ═══════════════════════════════════════════════
   STATS
   ═══════════════════════════════════════════════ */

export const STATS: Stat[] = [
  { value: 200, suffix: "+", label: "Projects Delivered" },
  { value: 50, suffix: "K+", label: "Sq. Ft. Designed" },
  { value: 98, suffix: "%", label: "Client Satisfaction" },
  { value: 8, suffix: "+", label: "Years of Excellence" },
];

/* ═══════════════════════════════════════════════
   FAQ
   ═══════════════════════════════════════════════ */

export const FAQS: FAQItem[] = [
  {
    question: "What areas do you serve?",
    answer:
      "We primarily serve Gurgaon and the greater Delhi NCR region, including Noida, Faridabad, and parts of South Delhi. For large-scale commercial projects, we also take on assignments across major Indian metros.",
    category: "general",
  },
  {
    question: "How does Pentagram DesignOS work?",
    answer:
      "DesignOS is our proprietary AI-powered platform that handles layout optimization, 3D visualization, accurate costing, and real-time project tracking. It ensures precision at every stage — from concept to handover — reducing errors and accelerating timelines by up to 30%.",
    category: "technology",
  },
  {
    question: "What is the typical project timeline?",
    answer:
      "A standard 2–3 BHK home interior project takes 45–75 days from design sign-off to handover. Commercial projects vary based on scope, but our DesignOS platform helps us compress timelines significantly compared to industry averages.",
    category: "process",
  },
  {
    question: "Do you provide a cost estimate before starting?",
    answer:
      "Absolutely. We offer a free initial estimate through our online Estimator tool and refine it during our first consultation. Every project receives a detailed, itemised cost breakdown before any work begins.",
    category: "pricing",
  },
  {
    question: "Can I see 3D renders before execution begins?",
    answer:
      "Yes. Every project includes photorealistic 3D renders of each room so you can visualise the final result and request changes before any material is ordered or work begins on site.",
    category: "process",
  },
  {
    question: "What warranty do you offer?",
    answer:
      "We offer a comprehensive 10-year warranty on modular installations and a 1-year warranty on civil and carpentry work. All materials sourced through Pentagram carry their original manufacturer warranties as well.",
    category: "general",
  },
];

/* ═══════════════════════════════════════════════
   WHATSAPP
   ═══════════════════════════════════════════════ */

export const WHATSAPP_NUMBER = "919217983737";
export const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hi Pentagram! I'm interested in learning more about your interior design services."
);
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

/* ═══════════════════════════════════════════════
   ESTIMATOR CONFIGURATION
   ═══════════════════════════════════════════════ */

export const PROPERTY_TYPES = [
  { value: "1bhk", label: "1 BHK", defaultArea: 550 },
  { value: "2bhk", label: "2 BHK", defaultArea: 950 },
  { value: "3bhk", label: "3 BHK", defaultArea: 1400 },
  { value: "4bhk", label: "4 BHK / Penthouse", defaultArea: 2200 },
  { value: "villa", label: "Villa / Independent", defaultArea: 3500 },
  { value: "office", label: "Office", defaultArea: 1200 },
  { value: "retail", label: "Retail / Showroom", defaultArea: 800 },
] as const;

export const DESIGN_STYLES = [
  { value: "contemporary", label: "Contemporary" },
  { value: "modern", label: "Modern" },
  { value: "minimalist", label: "Minimalist" },
  { value: "luxury", label: "Luxury" },
  { value: "traditional", label: "Traditional Indian" },
] as const;

export const PACKAGE_TIERS = [
  {
    value: "essential",
    label: "Essential",
    pricePerSqFt: 1500,
    description: "Quality materials with smart design choices",
  },
  {
    value: "premium",
    label: "Premium",
    pricePerSqFt: 2200,
    description: "Premium finishes with imported accents",
  },
  {
    value: "luxury",
    label: "Luxury",
    pricePerSqFt: 3500,
    description: "Bespoke materials, handcrafted details, end-to-end curation",
  },
] as const;

export const ROOM_OPTIONS = [
  { value: "living", label: "Living Room" },
  { value: "bedroom", label: "Bedroom" },
  { value: "kitchen", label: "Kitchen" },
  { value: "bathroom", label: "Bathroom" },
  { value: "study", label: "Study / Office" },
  { value: "dining", label: "Dining Area" },
  { value: "balcony", label: "Balcony" },
] as const;
