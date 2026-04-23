// FILE: src/app/services/[slug]/page.tsx
// Service detail page — built in P5.

import type { Metadata } from "next";
import { notFound } from "next/navigation";

const SERVICE_SLUGS = [
  "home-interiors",
  "commercial-interiors",
  "design-visualization",
  "turnkey-execution",
] as const;

type ServiceSlug = (typeof SERVICE_SLUGS)[number];

const SERVICE_META: Record<ServiceSlug, { title: string; description: string }> = {
  "home-interiors": {
    title: "Home Interiors",
    description:
      "Transform your home with Pentagram's bespoke residential interior design — living rooms, bedrooms, kitchens, and more in Gurgaon.",
  },
  "commercial-interiors": {
    title: "Commercial Interiors",
    description:
      "Elevate your workspace with Pentagram's commercial interior design — offices, co-working spaces, and corporate environments in Gurgaon.",
  },
  "design-visualization": {
    title: "Design Visualization",
    description:
      "See your space before it's built with Pentagram's photorealistic 3D rendering and DesignOS-powered visualization.",
  },
  "turnkey-execution": {
    title: "Turnkey Execution",
    description:
      "End-to-end interior execution by Pentagram — from materials procurement to on-site project management and handover.",
  },
};

export async function generateStaticParams() {
  return SERVICE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const meta = SERVICE_META[slug as ServiceSlug];
  if (!meta) return {};
  return {
    title: meta.title,
    description: meta.description,
  };
}

export default async function ServiceDetailPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;

  if (!SERVICE_SLUGS.includes(slug as ServiceSlug)) {
    notFound();
  }

  const meta = SERVICE_META[slug as ServiceSlug];

  return (
    <main className="min-h-screen section-padding">
      <div className="page-container text-center">
        <p className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-crimson mb-4">
          Service
        </p>
        <h1 className="font-display text-display-lg text-obsidian mb-4">
          {meta.title}
        </h1>
        <p className="font-body text-base text-obsidian-400 max-w-xl mx-auto">
          {meta.description}
        </p>
      </div>
    </main>
  );
}
