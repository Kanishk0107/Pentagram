"use client";

// FILE: src/components/layout/Footer.tsx
// Premium footer with brand summary, navigation columns, social links,
// studio details, legal links, and newsletter signup.

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Instagram,
  Linkedin,
  Youtube,
  MapPin,
  Phone,
  Mail,
  ArrowUpRight,
} from "lucide-react";
import { SITE, NAV_ITEMS, FOOTER_LEGAL, SOCIAL_LINKS } from "@/lib/constants";
import { fadeUp, staggerContainer, viewportSettings } from "@/lib/motion";

const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="bg-obsidian text-white relative overflow-hidden">
      {/* ——— Decorative top border ——— */}
      <div className="h-px bg-gradient-to-r from-transparent via-crimson to-transparent" />

      {/* ——— Main footer content ——— */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportSettings}
        className="page-container section-padding"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* ——— Brand column ——— */}
          <motion.div variants={fadeUp} className="lg:col-span-4">
            <Image
              src="/logo.png"
              alt="Pentagram"
              width={140}
              height={36}
              className="h-8 w-auto brightness-0 invert mb-6"
            />
            <p className="font-body text-sm text-white/60 leading-relaxed mb-6 max-w-xs">
              {SITE.description}
            </p>

            {/* Social links */}
            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.map((link) => {
                const Icon =
                  link.icon === "Instagram"
                    ? Instagram
                    : link.icon === "Linkedin"
                    ? Linkedin
                    : link.icon === "Youtube"
                    ? Youtube
                    : Instagram;

                return (
                  <a
                    key={link.platform}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center h-10 w-10 rounded-full border border-white/10 text-white/50 hover:border-crimson hover:text-crimson hover:bg-crimson/10 transition-all duration-300"
                    aria-label={`Follow Pentagram on ${link.platform}`}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </motion.div>

          {/* ——— Quick Links ——— */}
          <motion.div variants={fadeUp} className="lg:col-span-2">
            <h3 className="font-display text-base font-medium mb-5 text-white/90">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {NAV_ITEMS.filter((item) => item.href !== "/").map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-body text-sm text-white/50 hover:text-crimson transition-colors duration-200 inline-flex items-center gap-1 group"
                  >
                    {item.label}
                    <ArrowUpRight className="h-3 w-3 opacity-0 -translate-y-0.5 translate-x-0.5 group-hover:opacity-100 transition-all duration-200" />
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* ——— Services column ——— */}
          <motion.div variants={fadeUp} className="lg:col-span-3">
            <h3 className="font-display text-base font-medium mb-5 text-white/90">
              Services
            </h3>
            <ul className="space-y-3">
              {(NAV_ITEMS.find((i) => i.label === "Services")?.children ?? []).map(
                (service) => (
                  <li key={service.href}>
                    <Link
                      href={service.href}
                      className="font-body text-sm text-white/50 hover:text-crimson transition-colors duration-200 inline-flex items-center gap-1 group"
                    >
                      {service.label}
                      <ArrowUpRight className="h-3 w-3 opacity-0 -translate-y-0.5 translate-x-0.5 group-hover:opacity-100 transition-all duration-200" />
                    </Link>
                  </li>
                )
              )}
            </ul>
          </motion.div>

          {/* ——— Studio Details ——— */}
          <motion.div variants={fadeUp} className="lg:col-span-3">
            <h3 className="font-display text-base font-medium mb-5 text-white/90">
              Visit Our Studio
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-crimson mt-0.5 shrink-0" />
                <span className="font-body text-sm text-white/50 leading-relaxed">
                  {SITE.address.street},<br />
                  {SITE.address.city}, {SITE.address.state} {SITE.address.zip}
                </span>
              </li>
              <li>
                <a
                  href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-3 font-body text-sm text-white/50 hover:text-crimson transition-colors"
                >
                  <Phone className="h-4 w-4 text-crimson shrink-0" />
                  {SITE.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="flex items-center gap-3 font-body text-sm text-white/50 hover:text-crimson transition-colors"
                >
                  <Mail className="h-4 w-4 text-crimson shrink-0" />
                  {SITE.email}
                </a>
              </li>
            </ul>

            {/* CTA */}
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 mt-6 text-sm font-body font-medium text-crimson hover:text-crimson-300 transition-colors"
            >
              Book a Consultation
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {/* ——— Bottom bar ——— */}
      <div className="border-t border-white/10">
        <div className="page-container py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-white/30">
            © {currentYear} {SITE.legalName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {FOOTER_LEGAL.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-body text-xs text-white/30 hover:text-white/60 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* ——— Large background brand text ——— */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 font-display text-[12vw] font-bold text-white/[0.02] pointer-events-none select-none whitespace-nowrap leading-none"
        aria-hidden="true"
      >
        PENTAGRAM
      </div>
    </footer>
  );
}
