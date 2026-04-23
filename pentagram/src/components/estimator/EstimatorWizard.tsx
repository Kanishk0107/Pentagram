"use client";

// FILE: src/components/estimator/EstimatorWizard.tsx
// Complete 6-step estimator wizard with inline step components.

import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  Ruler,
  LayoutGrid,
  Palette,
  Package,
  User,
  ArrowLeft,
  ArrowRight,
  Check,
  Loader2,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { useEstimator } from "@/hooks/useEstimator";
import { submitEstimate } from "@/app/actions/submitEstimate";
import {
  PROPERTY_TYPES,
  DESIGN_STYLES,
  PACKAGE_TIERS,
  ROOM_OPTIONS,
} from "@/lib/constants";
import { cn } from "@/lib/utils";
import { formatINR } from "@/lib/utils";
import type { PropertyType, DesignStyle, RoomType, PackageTier } from "@/lib/types";

const STEP_ICONS = [Home, Ruler, LayoutGrid, Palette, Package, User];
const STEP_LABELS = [
  "Property",
  "Area",
  "Rooms",
  "Style",
  "Package",
  "Contact",
];

const slideVariants = {
  enter: (dir: number) => ({
    x: dir > 0 ? 60 : -60,
    opacity: 0,
  }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({
    x: dir < 0 ? 60 : -60,
    opacity: 0,
  }),
};

export default function EstimatorWizard() {
  const est = useEstimator();

  const handleSubmit = async () => {
    est.setIsSubmitting(true);
    est.setError(null);

    const result = await submitEstimate({
      ...est.formData,
      totalEstimate: est.estimate.totalEstimate,
    });

    est.setIsSubmitting(false);

    if (result.success) {
      est.setIsComplete(true);
    } else {
      est.setError(result.message);
    }
  };

  /* ——— Success state ——— */
  if (est.isComplete) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-16 px-6"
      >
        <div className="inline-flex items-center justify-center h-20 w-20 rounded-full bg-green-50 mb-6">
          <CheckCircle2 className="h-10 w-10 text-green-500" />
        </div>
        <h2 className="font-display text-display-sm text-obsidian mb-3">
          Estimate Submitted
        </h2>
        <p className="font-body text-obsidian-400 max-w-md mx-auto mb-2">
          Your estimated project cost:
        </p>
        <p className="font-display text-3xl text-crimson font-semibold mb-6">
          {formatINR(est.estimate.totalEstimate)}
        </p>
        <p className="font-body text-sm text-obsidian-400 max-w-md mx-auto mb-8">
          Our design team will review your requirements and reach out within 24
          hours with a detailed proposal.
        </p>
        <a href="/contact" className="btn-primary">
          Book a Consultation
        </a>
      </motion.div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* ——— Progress bar ——— */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-3">
          {STEP_LABELS.map((label, i) => {
            const Icon = STEP_ICONS[i];
            const stepNum = i + 1;
            const isActive = est.step === stepNum;
            const isDone = est.step > stepNum;

            return (
              <button
                key={label}
                onClick={() => isDone && est.goToStep(stepNum)}
                className={cn(
                  "flex flex-col items-center gap-1.5 transition-all duration-200",
                  isDone && "cursor-pointer",
                  !isDone && !isActive && "cursor-default"
                )}
                disabled={!isDone && !isActive}
              >
                <div
                  className={cn(
                    "flex items-center justify-center h-10 w-10 rounded-full border-2 transition-all duration-300",
                    isActive && "border-crimson bg-crimson text-white scale-110",
                    isDone && "border-crimson bg-crimson/10 text-crimson",
                    !isActive && !isDone && "border-linen text-obsidian-300"
                  )}
                >
                  {isDone ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <Icon className="h-4 w-4" />
                  )}
                </div>
                <span
                  className={cn(
                    "text-[10px] font-body font-medium hidden sm:block",
                    isActive ? "text-crimson" : "text-obsidian-300"
                  )}
                >
                  {label}
                </span>
              </button>
            );
          })}
        </div>
        <div className="h-1 bg-linen rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-crimson to-gold rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${est.progress}%` }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
        </div>
      </div>

      {/* ——— Step content ——— */}
      <div className="bg-white rounded-lg border border-linen p-6 md:p-8 min-h-[340px] relative overflow-hidden">
        <AnimatePresence mode="wait" custom={1}>
          <motion.div
            key={est.step}
            custom={1}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.25, ease: "easeInOut" }}
          >
            {est.step === 1 && <StepProperty est={est} />}
            {est.step === 2 && <StepArea est={est} />}
            {est.step === 3 && <StepRooms est={est} />}
            {est.step === 4 && <StepStyle est={est} />}
            {est.step === 5 && <StepPackage est={est} />}
            {est.step === 6 && <StepContact est={est} />}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ——— Live estimate preview ——— */}
      {est.step > 1 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 flex items-center justify-center gap-2 py-3 px-4 bg-obsidian/5 rounded-lg"
        >
          <Sparkles className="h-4 w-4 text-gold" />
          <span className="font-body text-sm text-obsidian-500">
            Estimated cost:
          </span>
          <span className="font-display text-lg font-semibold text-crimson">
            {formatINR(est.estimate.totalEstimate)}
          </span>
        </motion.div>
      )}

      {/* ——— Error message ——— */}
      {est.error && (
        <p className="mt-3 text-center text-sm font-body text-red-500">
          {est.error}
        </p>
      )}

      {/* ——— Navigation ——— */}
      <div className="mt-6 flex items-center justify-between">
        <button
          onClick={est.prevStep}
          disabled={est.step === 1}
          className={cn(
            "btn-ghost",
            est.step === 1 && "opacity-0 pointer-events-none"
          )}
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>

        {est.step < est.totalSteps ? (
          <button onClick={est.nextStep} className="btn-primary">
            Continue
            <ArrowRight className="h-4 w-4" />
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            disabled={est.isSubmitting}
            className="btn-primary"
          >
            {est.isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Submitting…
              </>
            ) : (
              <>
                Get My Estimate
                <Check className="h-4 w-4" />
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   STEP COMPONENTS (inline for token efficiency)
   ═══════════════════════════════════════════════ */

type StepProps = { est: ReturnType<typeof useEstimator> };

function StepProperty({ est }: StepProps) {
  return (
    <div>
      <h3 className="font-display text-xl text-obsidian mb-2">
        What type of property?
      </h3>
      <p className="font-body text-sm text-obsidian-400 mb-6">
        Select your property type so we can tailor the estimate.
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {PROPERTY_TYPES.map((pt) => (
          <button
            key={pt.value}
            onClick={() => {
              est.updateField("propertyType", pt.value as PropertyType);
              est.updateField("area", pt.defaultArea);
            }}
            className={cn(
              "p-4 rounded-lg border-2 text-left transition-all duration-200",
              est.formData.propertyType === pt.value
                ? "border-crimson bg-crimson/5 shadow-sm"
                : "border-linen hover:border-crimson/30"
            )}
          >
            <Home
              className={cn(
                "h-5 w-5 mb-2",
                est.formData.propertyType === pt.value
                  ? "text-crimson"
                  : "text-obsidian-300"
              )}
            />
            <p className="font-body text-sm font-medium text-obsidian">
              {pt.label}
            </p>
            <p className="font-body text-xs text-obsidian-400 mt-0.5">
              ~{pt.defaultArea} sq.ft
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}

function StepArea({ est }: StepProps) {
  return (
    <div>
      <h3 className="font-display text-xl text-obsidian mb-2">
        Carpet area (sq. ft.)
      </h3>
      <p className="font-body text-sm text-obsidian-400 mb-6">
        Adjust the approximate carpet area of your space.
      </p>
      <div className="space-y-6">
        <div className="text-center">
          <span className="font-display text-4xl text-crimson font-semibold">
            {est.formData.area}
          </span>
          <span className="font-body text-sm text-obsidian-400 ml-2">
            sq. ft.
          </span>
        </div>
        <input
          type="range"
          min={300}
          max={10000}
          step={50}
          value={est.formData.area}
          onChange={(e) => est.updateField("area", Number(e.target.value))}
          className="w-full accent-crimson h-2 rounded-full cursor-pointer"
        />
        <div className="flex justify-between font-body text-xs text-obsidian-400">
          <span>300 sq.ft</span>
          <span>10,000 sq.ft</span>
        </div>
      </div>
    </div>
  );
}

function StepRooms({ est }: StepProps) {
  const toggle = (room: RoomType) => {
    const current = est.formData.rooms;
    const updated = current.includes(room)
      ? current.filter((r) => r !== room)
      : [...current, room];
    est.updateField("rooms", updated as RoomType[]);
  };

  return (
    <div>
      <h3 className="font-display text-xl text-obsidian mb-2">
        Which rooms to design?
      </h3>
      <p className="font-body text-sm text-obsidian-400 mb-6">
        Select all the rooms you want included.
      </p>
      <div className="grid grid-cols-2 gap-3">
        {ROOM_OPTIONS.map((room) => {
          const selected = est.formData.rooms.includes(room.value as RoomType);
          return (
            <button
              key={room.value}
              onClick={() => toggle(room.value as RoomType)}
              className={cn(
                "flex items-center gap-3 p-4 rounded-lg border-2 text-left transition-all duration-200",
                selected
                  ? "border-crimson bg-crimson/5"
                  : "border-linen hover:border-crimson/30"
              )}
            >
              <div
                className={cn(
                  "flex items-center justify-center h-6 w-6 rounded-md border-2 transition-all",
                  selected
                    ? "bg-crimson border-crimson text-white"
                    : "border-obsidian-200"
                )}
              >
                {selected && <Check className="h-3.5 w-3.5" />}
              </div>
              <span className="font-body text-sm font-medium text-obsidian">
                {room.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function StepStyle({ est }: StepProps) {
  return (
    <div>
      <h3 className="font-display text-xl text-obsidian mb-2">
        Preferred design style
      </h3>
      <p className="font-body text-sm text-obsidian-400 mb-6">
        Choose the aesthetic that resonates with you.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {DESIGN_STYLES.map((style) => (
          <button
            key={style.value}
            onClick={() =>
              est.updateField("designStyle", style.value as DesignStyle)
            }
            className={cn(
              "p-4 rounded-lg border-2 text-left transition-all duration-200",
              est.formData.designStyle === style.value
                ? "border-crimson bg-crimson/5 shadow-sm"
                : "border-linen hover:border-crimson/30"
            )}
          >
            <Palette
              className={cn(
                "h-5 w-5 mb-2",
                est.formData.designStyle === style.value
                  ? "text-crimson"
                  : "text-obsidian-300"
              )}
            />
            <p className="font-body text-sm font-medium text-obsidian">
              {style.label}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}

function StepPackage({ est }: StepProps) {
  return (
    <div>
      <h3 className="font-display text-xl text-obsidian mb-2">
        Select your package
      </h3>
      <p className="font-body text-sm text-obsidian-400 mb-6">
        Each tier uses different materials and finish levels.
      </p>
      <div className="space-y-3">
        {PACKAGE_TIERS.map((tier) => (
          <button
            key={tier.value}
            onClick={() =>
              est.updateField("packageTier", tier.value as PackageTier)
            }
            className={cn(
              "w-full flex items-center justify-between p-5 rounded-lg border-2 text-left transition-all duration-200",
              est.formData.packageTier === tier.value
                ? "border-crimson bg-crimson/5 shadow-sm"
                : "border-linen hover:border-crimson/30"
            )}
          >
            <div>
              <p className="font-body text-sm font-semibold text-obsidian">
                {tier.label}
              </p>
              <p className="font-body text-xs text-obsidian-400 mt-0.5">
                {tier.description}
              </p>
            </div>
            <div className="text-right shrink-0 ml-4">
              <p className="font-display text-lg font-semibold text-crimson">
                ₹{tier.pricePerSqFt}
              </p>
              <p className="font-body text-[10px] text-obsidian-400">
                per sq.ft
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function StepContact({ est }: StepProps) {
  return (
    <div>
      <h3 className="font-display text-xl text-obsidian mb-2">
        Your contact details
      </h3>
      <p className="font-body text-sm text-obsidian-400 mb-6">
        We&apos;ll send your detailed estimate and follow up within 24 hours.
      </p>
      <div className="space-y-4">
        <div>
          <label className="block font-body text-xs font-medium text-obsidian-500 mb-1.5">
            Full Name *
          </label>
          <input
            type="text"
            value={est.formData.name}
            onChange={(e) => est.updateField("name", e.target.value)}
            placeholder="Your full name"
            maxLength={120}
            autoComplete="name"
            className="w-full px-4 py-3 rounded-lg border border-linen bg-white font-body text-sm text-obsidian placeholder:text-obsidian-300 focus:outline-none focus:border-crimson focus:ring-1 focus:ring-crimson/20 transition-colors"
          />
        </div>
        <div>
          <label className="block font-body text-xs font-medium text-obsidian-500 mb-1.5">
            Email Address *
          </label>
          <input
            type="email"
            value={est.formData.email}
            onChange={(e) => est.updateField("email", e.target.value)}
            placeholder="you@example.com"
            maxLength={160}
            autoComplete="email"
            className="w-full px-4 py-3 rounded-lg border border-linen bg-white font-body text-sm text-obsidian placeholder:text-obsidian-300 focus:outline-none focus:border-crimson focus:ring-1 focus:ring-crimson/20 transition-colors"
          />
        </div>
        <div>
          <label className="block font-body text-xs font-medium text-obsidian-500 mb-1.5">
            Phone Number *
          </label>
          <input
            type="tel"
            value={est.formData.phone}
            onChange={(e) => est.updateField("phone", e.target.value)}
            placeholder="92179 83737"
            inputMode="tel"
            autoComplete="tel"
            maxLength={14}
            className="w-full px-4 py-3 rounded-lg border border-linen bg-white font-body text-sm text-obsidian placeholder:text-obsidian-300 focus:outline-none focus:border-crimson focus:ring-1 focus:ring-crimson/20 transition-colors"
          />
        </div>
        <div>
          <label className="block font-body text-xs font-medium text-obsidian-500 mb-1.5">
            Anything else? (optional)
          </label>
          <textarea
            value={est.formData.message}
            onChange={(e) => est.updateField("message", e.target.value)}
            placeholder="Tell us about your vision…"
            rows={3}
            maxLength={2000}
            className="w-full px-4 py-3 rounded-lg border border-linen bg-white font-body text-sm text-obsidian placeholder:text-obsidian-300 focus:outline-none focus:border-crimson focus:ring-1 focus:ring-crimson/20 transition-colors resize-none"
          />
        </div>
        <div className="hidden" aria-hidden="true">
          <label className="block font-body text-xs font-medium text-obsidian-500 mb-1.5">
            Company
          </label>
          <input
            type="text"
            value={est.formData.company ?? ""}
            onChange={(e) => est.updateField("company", e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            className="w-full px-4 py-3 rounded-lg border border-linen bg-white font-body text-sm text-obsidian"
          />
        </div>
      </div>
    </div>
  );
}
