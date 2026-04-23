"use server";

// FILE: src/app/actions/submitEstimate.ts
// Server Action — saves estimate lead to Supabase.
// Security: server-side validation, honeypot, server-computed pricing
//           (client totalEstimate is IGNORED — recalculated here).

import { createServerSupabaseClient } from "@/lib/supabase/server";
import { calculateEstimate } from "@/lib/estimator";
import type { ActionResponse, DesignStyle, PackageTier, RoomType } from "@/lib/types";

interface EstimatePayload {
  propertyType: string;
  area: number;
  rooms: string[];
  designStyle: string;
  packageTier: string;
  timeline: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  // Client sends totalEstimate — we recalculate server-side and ignore client value
  totalEstimate?: number;
  // honeypot — must be empty
  company?: string;
}

const ALLOWED_PROPERTY_TYPES = ["1bhk", "2bhk", "3bhk", "4bhk", "villa", "office", "retail"];
const ALLOWED_DESIGN_STYLES: DesignStyle[] = ["contemporary", "modern", "minimalist", "luxury", "traditional"];
const ALLOWED_PACKAGE_TIERS: PackageTier[] = ["essential", "premium", "luxury"];
const ALLOWED_ROOMS: RoomType[] = ["living", "bedroom", "kitchen", "bathroom", "study", "dining", "balcony"];

const MIN_AREA = 100;
const MAX_AREA = 50_000;

export async function submitEstimate(
  payload: EstimatePayload
): Promise<ActionResponse> {
  try {
    // ── Honeypot check ───────────────────────────────────────────────────
    if (payload.company && payload.company.trim().length > 0) {
      return { success: true, message: "Your estimate has been saved!" };
    }

    // ── Required field validation ────────────────────────────────────────
    if (!payload.name?.trim() || !payload.email?.trim() || !payload.phone?.trim()) {
      return {
        success: false,
        message: "Please fill in all required contact fields.",
      };
    }

    // ── Length guards ────────────────────────────────────────────────────
    if (payload.name.trim().length > 160) {
      return { success: false, message: "Name is too long." };
    }
    if (payload.message && payload.message.length > 5000) {
      return { success: false, message: "Message is too long." };
    }

    // ── Email validation ─────────────────────────────────────────────────
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
      return { success: false, message: "Please enter a valid email address." };
    }

    // ── Phone validation ─────────────────────────────────────────────────
    const rawPhone = payload.phone.replace(/\D/g, "");
    if (rawPhone.length < 7 || rawPhone.length > 15) {
      return { success: false, message: "Please enter a valid phone number." };
    }

    // ── Allowlist validation for enum fields ─────────────────────────────
    const safePropertyType = ALLOWED_PROPERTY_TYPES.includes(payload.propertyType)
      ? payload.propertyType
      : "2bhk";

    const safeDesignStyle: DesignStyle = ALLOWED_DESIGN_STYLES.includes(
      payload.designStyle as DesignStyle
    )
      ? (payload.designStyle as DesignStyle)
      : "contemporary";

    const safePackageTier: PackageTier = ALLOWED_PACKAGE_TIERS.includes(
      payload.packageTier as PackageTier
    )
      ? (payload.packageTier as PackageTier)
      : "premium";

    const safeRooms: RoomType[] = Array.isArray(payload.rooms)
      ? (payload.rooms.filter((r) => ALLOWED_ROOMS.includes(r as RoomType)) as RoomType[])
      : [];

    // ── Area clamping (server-side) ──────────────────────────────────────
    const safeArea = Math.min(Math.max(Number(payload.area) || 950, MIN_AREA), MAX_AREA);

    // ── Recalculate pricing SERVER-SIDE ──────────────────────────────────
    // CRITICAL: Never trust the client's totalEstimate value
    const serverEstimate = calculateEstimate({
      area: safeArea,
      designStyle: safeDesignStyle,
      packageTier: safePackageTier,
      rooms: safeRooms,
    });

    // ── Database insert ──────────────────────────────────────────────────
    const supabase = createServerSupabaseClient();

    const { error } = await supabase.from("estimates").insert({
      property_type: safePropertyType,
      area_sqft: safeArea,
      rooms: safeRooms,
      design_style: safeDesignStyle,
      package_tier: safePackageTier,
      timeline: payload.timeline?.slice(0, 100) || null,
      name: payload.name.trim().slice(0, 160),
      email: payload.email.trim().toLowerCase().slice(0, 160),
      phone: rawPhone,
      message: payload.message?.trim().slice(0, 5000) || null,
      total_estimate: serverEstimate.totalEstimate, // ← server-computed only
      status: "new",
    });

    if (error) {
      console.error("[submitEstimate] DB error:", error.code, error.message);
      return {
        success: false,
        message: "Something went wrong. Please try again or call us directly.",
      };
    }

    return {
      success: true,
      message: "Your estimate has been saved! Our team will reach out within 24 hours.",
    };
  } catch (err) {
    console.error("[submitEstimate] Unexpected error", err);
    return {
      success: false,
      message: "An unexpected error occurred. Please try again.",
    };
  }
}
