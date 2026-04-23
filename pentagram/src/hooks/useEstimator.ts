"use client";

// FILE: src/hooks/useEstimator.ts
// Multi-step estimator state machine with calculation logic.

import { useState, useCallback, useMemo } from "react";
import type {
  EstimatorFormData,
} from "@/lib/types";
import { calculateEstimate } from "@/lib/estimator";

const INITIAL_DATA: EstimatorFormData = {
  propertyType: "2bhk",
  area: 950,
  rooms: ["living", "bedroom", "kitchen"],
  designStyle: "contemporary",
  packageTier: "premium",
  timeline: "2-3 months",
  name: "",
  email: "",
  phone: "",
  message: "",
};

const TOTAL_STEPS = 6;

export function useEstimator() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<EstimatorFormData>(INITIAL_DATA);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateField = useCallback(
    <K extends keyof EstimatorFormData>(key: K, value: EstimatorFormData[K]) => {
      setFormData((prev) => ({ ...prev, [key]: value }));
      setError(null);
    },
    []
  );

  const nextStep = useCallback(() => {
    setStep((s) => Math.min(s + 1, TOTAL_STEPS));
  }, []);

  const prevStep = useCallback(() => {
    setStep((s) => Math.max(s - 1, 1));
  }, []);

  const goToStep = useCallback((s: number) => {
    setStep(Math.max(1, Math.min(s, TOTAL_STEPS)));
  }, []);

  /* ——— Estimate calculation ——— */
  const estimate = useMemo(
    () =>
      calculateEstimate({
        area: formData.area || 950,
        packageTier: formData.packageTier,
        designStyle: formData.designStyle,
        rooms: formData.rooms,
      }),
    [formData.area, formData.packageTier, formData.designStyle, formData.rooms]
  );

  const progress = (step / TOTAL_STEPS) * 100;

  return {
    step,
    formData,
    estimate,
    progress,
    isSubmitting,
    isComplete,
    error,
    totalSteps: TOTAL_STEPS,
    updateField,
    nextStep,
    prevStep,
    goToStep,
    setIsSubmitting,
    setIsComplete,
    setError,
  };
}
