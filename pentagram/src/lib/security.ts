import { createHash } from "node:crypto";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_ATTEMPTS = 5;
const requestLog = new Map<string, number[]>();

function cleanupExpired(now: number, timestamps: number[]) {
  return timestamps.filter((timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS);
}

export function fingerprintRequest(input: {
  action: string;
  ipAddress: string;
  userAgent: string;
}) {
  return createHash("sha256")
    .update(`${input.action}:${input.ipAddress}:${input.userAgent}`)
    .digest("hex");
}

export function assertRateLimit(key: string) {
  const now = Date.now();
  const recent = cleanupExpired(now, requestLog.get(key) ?? []);

  if (recent.length >= RATE_LIMIT_MAX_ATTEMPTS) {
    requestLog.set(key, recent);
    throw new Error("RATE_LIMITED");
  }

  recent.push(now);
  requestLog.set(key, recent);
}

export function assertTrustedOrigin(origin: string | null, allowedOrigin: string) {
  if (!origin) {
    return;
  }

  const normalizedAllowedOrigin = new URL(allowedOrigin).origin;
  const normalizedOrigin = new URL(origin).origin;

  if (normalizedOrigin !== normalizedAllowedOrigin) {
    throw new Error("UNTRUSTED_ORIGIN");
  }
}

export function normalizeIpAddress(forwardedFor: string | null) {
  if (!forwardedFor) {
    return "unknown";
  }

  return forwardedFor.split(",")[0]?.trim() || "unknown";
}
