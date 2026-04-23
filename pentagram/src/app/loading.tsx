// FILE: src/app/loading.tsx
// Root loading state — displayed during route transitions.

export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ivory">
      <div className="flex flex-col items-center gap-4">
        {/* Animated brand mark */}
        <div className="relative h-12 w-12">
          <div className="absolute inset-0 rounded-full border-2 border-linen" />
          <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-crimson" />
        </div>
        <p className="font-display text-sm tracking-[0.15em] text-obsidian-400">
          PENTAGRAM
        </p>
      </div>
    </div>
  );
}
