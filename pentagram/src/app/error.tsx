"use client";

// FILE: src/app/error.tsx
// Global error boundary for unexpected runtime errors.

import { useEffect } from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";
import { PageTransition } from "@/components/layout";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Global Error boundary caught:", error);
  }, [error]);

  return (
    <PageTransition className="min-h-[80vh] flex flex-col items-center justify-center section-padding text-center bg-ivory">
      <div className="max-w-md mx-auto">
        <div className="inline-flex items-center justify-center h-20 w-20 rounded-full bg-red-50 text-red-500 mb-8">
          <AlertTriangle className="h-10 w-10" />
        </div>
        <h1 className="font-display text-display-sm text-obsidian mb-4">
          Unexpected Issue
        </h1>
        <p className="font-body text-base text-obsidian-400 mb-8 leading-relaxed">
          We hit a snag while rendering this space. Our structural team has been
          notified. Please try reloading the page.
        </p>
        <button onClick={() => reset()} className="btn-primary inline-flex">
          <RotateCcw className="h-4 w-4" />
          Try Again
        </button>
      </div>
    </PageTransition>
  );
}
