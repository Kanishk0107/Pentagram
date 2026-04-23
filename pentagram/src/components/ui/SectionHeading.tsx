"use client";

// FILE: src/components/ui/SectionHeading.tsx
// Reusable section heading block with label, title, and description.
// Animated with Framer Motion fadeUp on scroll.

import { motion } from "framer-motion";
import { fadeUp, viewportSettings } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  label?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  className?: string;
}

export default function SectionHeading({
  label,
  title,
  description,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportSettings}
      className={cn(
        "mb-12 md:mb-16",
        align === "center" && "text-center max-w-3xl mx-auto",
        align === "left" && "max-w-2xl",
        className
      )}
    >
      {label && (
        <span className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-crimson mb-4 block">
          {label}
        </span>
      )}
      <h2 className="font-display text-display-md text-obsidian mb-4">
        {title}
      </h2>
      {description && (
        <p className="font-body text-base md:text-lg text-obsidian-400 leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}
