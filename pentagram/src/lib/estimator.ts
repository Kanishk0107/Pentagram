import { PACKAGE_TIERS } from "@/lib/constants";
import type {
  DesignStyle,
  EstimateResult,
  PackageTier,
  RoomType,
} from "@/lib/types";

export function calculateEstimate(input: {
  area: number;
  designStyle: DesignStyle;
  packageTier: PackageTier;
  rooms: RoomType[];
}): EstimateResult {
  const tier = PACKAGE_TIERS.find((item) => item.value === input.packageTier);
  const pricePerSqFt = tier?.pricePerSqFt ?? 2200;

  const styleMultipliers: Record<DesignStyle, number> = {
    contemporary: 1,
    modern: 1.05,
    minimalist: 0.95,
    luxury: 1.3,
    traditional: 1.1,
  };

  const styleMultiplier = styleMultipliers[input.designStyle] ?? 1;
  const roomFactor = 1 + Math.max(input.rooms.length - 3, 0) * 0.05;
  const basePrice = Math.round(input.area * pricePerSqFt * styleMultiplier * roomFactor);
  const designFee = Math.round(basePrice * 0.08);
  const executionCost = Math.round(basePrice * 0.12);
  const totalEstimate = basePrice + designFee + executionCost;

  return {
    basePrice,
    designFee,
    executionCost,
    totalEstimate,
    breakdown: [
      { category: "Materials & Furnishings", amount: Math.round(basePrice * 0.45) },
      { category: "Modular Work", amount: Math.round(basePrice * 0.25) },
      { category: "Civil & Carpentry", amount: Math.round(basePrice * 0.18) },
      { category: "Electrical & Plumbing", amount: Math.round(basePrice * 0.12) },
      { category: "Design Fee", amount: designFee },
      { category: "Project Management", amount: executionCost },
    ],
  };
}
