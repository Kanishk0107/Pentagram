// FILE: src/lib/types.ts
// Shared TypeScript interfaces for the entire Pentagram application.

/* ═══════════════════════════════════════════════
   NAVIGATION
   ═══════════════════════════════════════════════ */

export interface NavItem {
  label: string;
  href: string;
  description?: string;
  children?: NavItem[];
}

export interface SocialLink {
  platform: string;
  href: string;
  icon: string;
}

/* ═══════════════════════════════════════════════
   SERVICES
   ═══════════════════════════════════════════════ */

export interface Service {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  icon: string;
  image: string;
  features: string[];
  deliverables: string[];
  timeline: string;
  scope: string[];
}

/* ═══════════════════════════════════════════════
   PORTFOLIO
   ═══════════════════════════════════════════════ */

export type ProjectCategory =
  | "residential"
  | "commercial"
  | "hospitality"
  | "retail";

export interface PortfolioProject {
  slug: string;
  title: string;
  category: ProjectCategory;
  location: string;
  area: string;
  duration: string;
  coverImage: string;
  images: string[];
  summary: string;
  challenge: string;
  approach: string;
  outcome: string;
  materials: string[];
  featured: boolean;
}

/* ═══════════════════════════════════════════════
   ESTIMATOR
   ═══════════════════════════════════════════════ */

export type PropertyType = "1bhk" | "2bhk" | "3bhk" | "4bhk" | "villa" | "office" | "retail";
export type DesignStyle = "contemporary" | "modern" | "minimalist" | "luxury" | "traditional";
export type RoomType = "living" | "bedroom" | "kitchen" | "bathroom" | "study" | "dining" | "balcony";
export type PackageTier = "essential" | "premium" | "luxury";

export interface EstimatorFormData {
  propertyType: PropertyType;
  area: number;
  rooms: RoomType[];
  designStyle: DesignStyle;
  packageTier: PackageTier;
  timeline: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  company?: string;
}

export interface EstimateResult {
  basePrice: number;
  designFee: number;
  executionCost: number;
  totalEstimate: number;
  breakdown: {
    category: string;
    amount: number;
  }[];
}

/* ═══════════════════════════════════════════════
   TESTIMONIALS
   ═══════════════════════════════════════════════ */

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  content: string;
  rating: number;
  image?: string;
  projectType: string;
}

/* ═══════════════════════════════════════════════
   TEAM & CAREERS
   ═══════════════════════════════════════════════ */

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  bio: string;
}

export interface CareerPosition {
  id: string;
  title: string;
  department: string;
  type: "full-time" | "part-time" | "internship";
  location: string;
  description: string;
  requirements: string[];
}

export interface CareerApplicationData {
  positionId: string;
  name: string;
  email: string;
  phone: string;
  experience: string;
  portfolio: string;
  resumeUrl: string;
  coverLetter: string;
}

/* ═══════════════════════════════════════════════
   FORMS (Contact / Inquiry)
   ═══════════════════════════════════════════════ */

export interface InquiryFormData {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  budget: string;
  timeline: string;
  message: string;
  source: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

/* ═══════════════════════════════════════════════
   FAQ
   ═══════════════════════════════════════════════ */

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

/* ═══════════════════════════════════════════════
   STATS
   ═══════════════════════════════════════════════ */

export interface Stat {
  value: number;
  label: string;
  suffix?: string;
}

/* ═══════════════════════════════════════════════
   SEO & METADATA
   ═══════════════════════════════════════════════ */

export interface PageSEO {
  title: string;
  description: string;
  canonical: string;
  ogImage?: string;
}

/* ═══════════════════════════════════════════════
   SERVER ACTION RESPONSES
   ═══════════════════════════════════════════════ */

export interface ActionResponse<T = null> {
  success: boolean;
  message: string;
  data?: T;
  errors?: Record<string, string[]>;
}
