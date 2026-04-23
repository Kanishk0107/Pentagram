"use server";

// FILE: src/app/actions/submitContact.ts
// Server Action — saves contact form lead to Supabase.
// Security: server-side validation, honeypot check, input sanitisation,
//           area/estimate clamping, no trust in client-computed values.

import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { ActionResponse } from "@/lib/types";

interface ContactPayload {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
  // honeypot — must be empty
  _hp?: string;
}

export async function submitContact(
  payload: ContactPayload
): Promise<ActionResponse> {
  try {
    // ── Honeypot check (bot trap) ────────────────────────────────────────
    if (payload._hp && payload._hp.trim().length > 0) {
      // Silently succeed — don't reveal the trap to bots
      return { success: true, message: "Your message has been sent!" };
    }

    // ── Required field validation ────────────────────────────────────────
    if (
      !payload.firstName?.trim() ||
      !payload.lastName?.trim() ||
      !payload.email?.trim() ||
      !payload.phone?.trim()
    ) {
      return {
        success: false,
        message: "Please fill in all required contact fields.",
      };
    }

    // ── Length guards ────────────────────────────────────────────────────
    if (payload.firstName.trim().length > 80) {
      return { success: false, message: "First name is too long." };
    }
    if (payload.lastName.trim().length > 80) {
      return { success: false, message: "Last name is too long." };
    }
    if (payload.message && payload.message.length > 5000) {
      return { success: false, message: "Message is too long." };
    }

    // ── Email validation ─────────────────────────────────────────────────
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
      return { success: false, message: "Please enter a valid email address." };
    }
    if (payload.email.length > 160) {
      return { success: false, message: "Email address is too long." };
    }

    // ── Phone validation (Indian mobile + international fallback) ────────
    const rawPhone = payload.phone.replace(/\D/g, "");
    if (rawPhone.length < 7 || rawPhone.length > 15) {
      return {
        success: false,
        message: "Please enter a valid phone number.",
      };
    }

    // ── Allowed interest values ──────────────────────────────────────────
    const ALLOWED_INTERESTS = [
      "Residential Interior",
      "Commercial Interior",
      "Turnkey Execution",
      "Consultation only",
    ];
    const safeInterest = ALLOWED_INTERESTS.includes(payload.interest)
      ? payload.interest
      : "General Inquiry";

    // ── Database insert ──────────────────────────────────────────────────
    const supabase = createServerSupabaseClient();

    const { error } = await supabase.from("contacts").insert({
      first_name: payload.firstName.trim().slice(0, 80),
      last_name: payload.lastName.trim().slice(0, 80),
      email: payload.email.trim().toLowerCase().slice(0, 160),
      phone: rawPhone,
      interest: safeInterest,
      message: payload.message?.trim().slice(0, 5000) || null,
      status: "new",
    });

    if (error) {
      console.error("[submitContact] DB error:", error.code, error.message);
      return {
        success: false,
        message: "Something went wrong. Please try again or call us directly.",
      };
    }

    return {
      success: true,
      message: "Your message has been sent! Our team will reach out shortly.",
    };
  } catch (err) {
    console.error("[submitContact] Unexpected error", err);
    return {
      success: false,
      message: "An unexpected error occurred. Please try again.",
    };
  }
}
