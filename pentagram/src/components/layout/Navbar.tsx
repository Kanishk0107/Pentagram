"use client";

// FILE: src/components/layout/Navbar.tsx
// Premium sticky navigation with transparent-to-solid scroll effect,
// services dropdown, mobile drawer, and brand CTA.

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, Phone, ArrowRight } from "lucide-react";
import { NAV_ITEMS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  /* ——— Scroll listener ——— */
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* ——— Lock body scroll when mobile menu open ——— */
  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);

  /* ——— Close mobile on route change ——— */
  useEffect(() => {
    setIsMobileOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  const toggleDropdown = useCallback((label: string) => {
    setActiveDropdown((prev) => (prev === label ? null : label));
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          isScrolled
            ? "bg-ivory/95 backdrop-blur-md shadow-sm border-b border-linen"
            : "bg-transparent"
        )}
      >
        <nav className="page-container flex items-center justify-between h-20">
          {/* ——— Logo ——— */}
          <Link
            href="/"
            className="relative flex items-center gap-3 group"
            aria-label="Pentagram — Home"
          >
            <Image
              src="/logo.png"
              alt="Pentagram"
              width={160}
              height={40}
              className="h-9 w-auto"
              priority
            />
          </Link>

          {/* ——— Desktop Navigation ——— */}
          <ul className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <li
                key={item.href}
                className="relative"
                onMouseEnter={() =>
                  item.children ? setActiveDropdown(item.label) : undefined
                }
                onMouseLeave={() =>
                  item.children ? setActiveDropdown(null) : undefined
                }
              >
                {item.children ? (
                  /* ——— Dropdown trigger ——— */
                  <>
                    <button
                      className={cn(
                        "flex items-center gap-1 px-4 py-2 text-sm font-body font-medium transition-colors duration-200 rounded-sm",
                        isActive(item.href)
                          ? "text-crimson"
                          : "text-obsidian-600 hover:text-crimson"
                      )}
                      onClick={() => toggleDropdown(item.label)}
                      aria-expanded={activeDropdown === item.label}
                    >
                      {item.label}
                      <ChevronDown
                        className={cn(
                          "h-3.5 w-3.5 transition-transform duration-200",
                          activeDropdown === item.label ? "rotate-180" : ""
                        )}
                      />
                    </button>

                    {/* Dropdown menu */}
                    <AnimatePresence>
                      {activeDropdown === item.label && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.2, ease: "easeOut" }}
                          className="absolute top-full left-0 pt-2"
                        >
                          <div className="bg-white rounded-md shadow-xl border border-linen/80 py-2 min-w-[220px]">
                            {/* Parent link */}
                            <Link
                              href={item.href}
                              className="flex items-center gap-2 px-4 py-2.5 text-sm font-body font-medium text-obsidian hover:bg-ivory transition-colors"
                            >
                              All {item.label}
                              <ArrowRight className="h-3.5 w-3.5 ml-auto opacity-40" />
                            </Link>
                            <div className="h-px bg-linen mx-3 my-1" />
                            {item.children.map((child) => (
                              <Link
                                key={child.href}
                                href={child.href}
                                className={cn(
                                  "block px-4 py-2.5 text-sm font-body transition-colors",
                                  isActive(child.href)
                                    ? "text-crimson bg-crimson/5"
                                    : "text-obsidian-500 hover:text-crimson hover:bg-ivory"
                                )}
                              >
                                {child.label}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </>
                ) : (
                  /* ——— Standard link ——— */
                  <Link
                    href={item.href}
                    className={cn(
                      "block px-4 py-2 text-sm font-body font-medium transition-colors duration-200 rounded-sm",
                      isActive(item.href)
                        ? "text-crimson"
                        : "text-obsidian-600 hover:text-crimson"
                    )}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          {/* ——— Desktop CTA + Mobile toggle ——— */}
          <div className="flex items-center gap-3">
            {/* Phone CTA — desktop only */}
            <a
              href="tel:+919217983737"
              className="hidden lg:flex items-center gap-2 text-sm font-body font-medium text-obsidian-500 hover:text-crimson transition-colors"
              aria-label="Call Pentagram"
            >
              <Phone className="h-4 w-4" />
              <span className="hidden xl:inline">+91 92179 83737</span>
            </a>

            {/* Get Estimate CTA — desktop only */}
            <Link
              href="/estimator"
              className="hidden lg:inline-flex btn-primary text-xs px-5 py-2.5"
            >
              Free Estimate
            </Link>

            {/* Mobile hamburger */}
            <button
              className="lg:hidden p-2 text-obsidian hover:text-crimson transition-colors"
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              aria-label={isMobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileOpen}
            >
              {isMobileOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* ——— Mobile Drawer ——— */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-40 bg-obsidian/30 backdrop-blur-sm lg:hidden"
              onClick={() => setIsMobileOpen(false)}
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-[85vw] max-w-sm bg-ivory shadow-2xl lg:hidden overflow-y-auto"
            >
              <div className="flex flex-col h-full">
                {/* Drawer header */}
                <div className="flex items-center justify-between p-6 border-b border-linen">
                  <Image
                    src="/logo.png"
                    alt="Pentagram"
                    width={120}
                    height={32}
                    className="h-7 w-auto"
                  />
                  <button
                    onClick={() => setIsMobileOpen(false)}
                    className="p-1 text-obsidian-400 hover:text-crimson transition-colors"
                    aria-label="Close menu"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Drawer nav */}
                <nav className="flex-1 py-4">
                  {NAV_ITEMS.map((item, i) => (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      {item.children ? (
                        <div>
                          <button
                            className={cn(
                              "flex items-center justify-between w-full px-6 py-3.5 text-base font-body font-medium transition-colors",
                              isActive(item.href)
                                ? "text-crimson"
                                : "text-obsidian"
                            )}
                            onClick={() => toggleDropdown(item.label)}
                          >
                            {item.label}
                            <ChevronDown
                              className={cn(
                                "h-4 w-4 transition-transform duration-200",
                                activeDropdown === item.label
                                  ? "rotate-180"
                                  : ""
                              )}
                            />
                          </button>
                          <AnimatePresence>
                            {activeDropdown === item.label && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                                className="overflow-hidden bg-linen/30"
                              >
                                <Link
                                  href={item.href}
                                  className="block px-10 py-2.5 text-sm font-body text-obsidian-500 hover:text-crimson"
                                >
                                  All {item.label}
                                </Link>
                                {item.children.map((child) => (
                                  <Link
                                    key={child.href}
                                    href={child.href}
                                    className={cn(
                                      "block px-10 py-2.5 text-sm font-body",
                                      isActive(child.href)
                                        ? "text-crimson"
                                        : "text-obsidian-400 hover:text-crimson"
                                    )}
                                  >
                                    {child.label}
                                  </Link>
                                ))}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      ) : (
                        <Link
                          href={item.href}
                          className={cn(
                            "block px-6 py-3.5 text-base font-body font-medium transition-colors",
                            isActive(item.href)
                              ? "text-crimson"
                              : "text-obsidian hover:text-crimson"
                          )}
                        >
                          {item.label}
                        </Link>
                      )}
                    </motion.div>
                  ))}
                </nav>

                {/* Drawer footer */}
                <div className="p-6 border-t border-linen space-y-3">
                  <Link
                    href="/estimator"
                    className="btn-primary w-full text-center"
                  >
                    Get Free Estimate
                  </Link>
                  <a
                    href="tel:+919217983737"
                    className="btn-secondary w-full text-center"
                  >
                    <Phone className="h-4 w-4" />
                    Call Studio
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
