import { z } from "zod";
import {
  DESIGN_STYLES,
  PACKAGE_TIERS,
  PROPERTY_TYPES,
  ROOM_OPTIONS,
  SITE,
} from "@/lib/constants";

const indianPhoneRegex = /^[6-9]\d{9}$/;
const propertyTypes = PROPERTY_TYPES.map((item) => item.value);
const designStyles = DESIGN_STYLES.map((item) => item.value);
const packageTiers = PACKAGE_TIERS.map((item) => item.value);
const roomTypes = ROOM_OPTIONS.map((item) => item.value);

const trimmedText = (max: number) =>
  z.string().trim().min(1).max(max);

const optionalTrimmedText = (max: number) =>
  z.string().trim().max(max).optional().transform((value) => value || "");

export const contactSchema = z.object({
  firstName: trimmedText(80),
  lastName: trimmedText(80),
  email: z.string().trim().email().max(160),
  phone: z
    .string()
    .transform((value) => value.replace(/\D/g, ""))
    .refine((value) => indianPhoneRegex.test(value), "Please enter a valid 10-digit Indian mobile number."),
  interest: z.string().trim().max(120).default("General enquiry"),
  message: optionalTrimmedText(2000),
  company: z.string().trim().max(0).optional().default(""),
});

export const estimateSchema = z.object({
  propertyType: z.enum(propertyTypes as [string, ...string[]]),
  area: z.number().int().min(300).max(10000),
  rooms: z.array(z.enum(roomTypes as [string, ...string[]])).min(1).max(roomTypes.length),
  designStyle: z.enum(designStyles as [string, ...string[]]),
  packageTier: z.enum(packageTiers as [string, ...string[]]),
  timeline: z.string().trim().min(2).max(80),
  name: trimmedText(120),
  email: z.string().trim().email().max(160),
  phone: z
    .string()
    .transform((value) => value.replace(/\D/g, ""))
    .refine((value) => indianPhoneRegex.test(value), "Please enter a valid 10-digit Indian mobile number."),
  message: optionalTrimmedText(2000),
  company: z.string().trim().max(0).optional().default(""),
});

export function flattenZodErrors(error: z.ZodError) {
  return Object.fromEntries(
    Object.entries(error.flatten().fieldErrors).filter(([, value]) => Boolean(value?.length))
  ) as Record<string, string[]>;
}

export const trustedSiteOrigin = SITE.url;
