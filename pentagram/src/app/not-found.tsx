"use client";

// FILE: src/app/not-found.tsx
// Custom 404 Not Found page aligned with the brand aesthetic.

import Link from "next/link";
import { MoveLeft } from "lucide-react";
import { PageTransition } from "@/components/layout";

export default function NotFound() {
  return (
    <PageTransition className="min-h-[80vh] flex flex-col items-center justify-center section-padding text-center bg-ivory">
      <div className="max-w-md mx-auto">
        <span className="font-display text-[8rem] sm:text-[12rem] font-bold text-obsidian/5 leading-none select-none">
          404
        </span>
        <h1 className="font-display text-display-md text-obsidian mb-6 -mt-12 sm:-mt-20 relative z-10">
          Space Not Found
        </h1>
        <p className="font-body text-base text-obsidian-400 mb-10 leading-relaxed">
          The page you're looking for seems to have been redesigned or no longer
          exists in our floor plan. Let's get you back to familiar ground.
        </p>
        <Link href="/" className="btn-primary inline-flex">
          <MoveLeft className="h-4 w-4" />
          Return to HomePage
        </Link>
      </div>
    </PageTransition>
  );
}
