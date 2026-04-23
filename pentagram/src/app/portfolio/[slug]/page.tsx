// FILE: src/app/portfolio/[slug]/page.tsx
// Portfolio project detail page with gallery.

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PORTFOLIO_PROJECTS } from "@/lib/portfolio-data";
import ProjectGallery from "@/components/portfolio/ProjectGallery";

export async function generateStaticParams() {
  return PORTFOLIO_PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const project = PORTFOLIO_PROJECTS.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.title} — Portfolio`,
    description: project.description,
    openGraph: {
      images: [{ url: project.coverImage, width: 1200, height: 800 }],
    },
  };
}

export default async function PortfolioDetailPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const project = PORTFOLIO_PROJECTS.find((p) => p.slug === slug);

  if (!project) notFound();

  return (
    <main className="-mt-20">
      <ProjectGallery project={project} />
    </main>
  );
}
