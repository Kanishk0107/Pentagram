// FILE: src/app/careers/page.tsx
"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CareersPage() {
  return (
    <main className="min-h-screen bg-stone-50 selection:bg-crimson selection:text-white pt-32 pb-24">
      <div className="page-container max-w-4xl">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          <motion.div variants={fadeUp} className="mb-16">
            <h1 className="font-display text-5xl md:text-6xl text-obsidian mb-6">Join Pentagram</h1>
            <p className="font-body text-base text-obsidian-500 max-w-2xl leading-relaxed">
              We are always on the lookout for visionary architects, interior designers, and 3D visualization artists in Gurgaon. If you are passionate about blending technology (AI) with timeless physical craftsmanship, we want to hear from you.
            </p>
          </motion.div>

          {/* Open Positions List */}
          <motion.div variants={fadeUp} className="space-y-6">
            <h3 className="font-display text-2xl text-obsidian mt-12 mb-8">Open Positions</h3>
            
            <div className="group border border-obsidian/10 bg-white p-6 md:p-8 hover:border-crimson transition-colors relative overflow-hidden">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <h4 className="font-display text-xl text-obsidian mb-2">Senior Interior Designer</h4>
                  <p className="font-body text-sm text-obsidian-500">Gurgaon, HR &middot; Full Time &middot; 5+ Years Exp.</p>
                </div>
                <Link 
                  href="mailto:careers@pentagram.design?subject=Application for Senior Interior Designer" 
                  className="inline-flex items-center gap-2 font-body text-sm font-semibold uppercase tracking-widest text-crimson"
                >
                  Apply Now <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="group border border-obsidian/10 bg-white p-6 md:p-8 hover:border-crimson transition-colors relative overflow-hidden">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <h4 className="font-display text-xl text-obsidian mb-2">3D Visualization Artist (DesignOS)</h4>
                  <p className="font-body text-sm text-obsidian-500">Gurgaon, HR &middot; Full Time &middot; 3+ Years Exp.</p>
                </div>
                <Link 
                  href="mailto:careers@pentagram.design?subject=Application for 3D Visualization Artist" 
                  className="inline-flex items-center gap-2 font-body text-sm font-semibold uppercase tracking-widest text-crimson"
                >
                  Apply Now <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

          </motion.div>

          <motion.div variants={fadeUp} className="pt-16 mt-16 border-t border-obsidian/10">
            <h3 className="font-display text-2xl text-obsidian mb-4">Don't see your role?</h3>
            <p className="font-body text-obsidian-600 mb-6">
              Send your resume and portfolio to us anyway. We are growing fast and always looking for exceptional talent.
            </p>
            <Link 
              href="mailto:careers@pentagram.design" 
              className="inline-flex h-12 items-center justify-center bg-obsidian text-white px-8 font-body text-sm font-medium tracking-[0.1em] hover:bg-obsidian-800 transition-colors"
            >
              EMAIL RESUME
            </Link>
          </motion.div>

        </motion.div>
      </div>
    </main>
  );
}
