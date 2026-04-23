// FILE: src/app/services/page.tsx
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/motion";
import { ArrowRight, Compass, Layers, Hammer, Cpu } from "lucide-react";
import Link from "next/link";

const SERVICES = [
  {
    id: "residential",
    title: "Bespoke Residential",
    description: "Tailored home interiors that reflect your personality. From minimalist modern apartments to opulent villas, we craft living spaces that balance aesthetics with everyday comfort.",
    icon: Compass,
    image: "/portfolio/primanti-classic/hero.jpg",
    features: ["Space Planning", "Custom Furniture", "Lighting Design", "Material Selection"]
  },
  {
    id: "commercial",
    title: "Commercial & Office",
    description: "Strategic workspace design that boosts productivity and embodies your brand identity. We create environments that inspire employees and impress clients.",
    icon: Layers,
    image: "/portfolio/sector-27-residence/hero.jpg", // Replace with relevant if exact commercial doesn't exist
    features: ["Brand Integration", "Ergonomic Layouts", "Acoustic Solutions", "Reception Areas"]
  },
  {
    id: "turnkey",
    title: "Turnkey Execution",
    description: "A seamless end-to-end experience. Through Verdoire Interiors, we handle everything from civil changes and MEP to final styling, ensuring zero stress for you.",
    icon: Hammer,
    image: "/portfolio/pioneer-park-studio/hero.jpg",
    features: ["Project Management", "Quality Control", "Vendor Coordination", "Timely Handover"]
  },
  {
    id: "ai-design",
    title: "AI-Driven Visualization",
    description: "See your home before it's built. Powered by DesignOS, we provide hyper-realistic 3D walkthroughs ensuring total clarity on design decisions.",
    icon: Cpu,
    image: "/portfolio/mountville-retreat/hero.jpg",
    features: ["Real-time 3D", "Virtual Walkthroughs", "Lighting Simulation", "Rapid Iterations"]
  }
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-background selection:bg-crimson selection:text-white pb-24">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden border-b border-obsidian/5">
        <div className="page-container">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="max-w-4xl"
          >
            <motion.p
              variants={fadeUp}
              className="font-body text-sm font-semibold uppercase tracking-[0.2em] text-crimson mb-6"
            >
              Our Expertise
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="font-display text-5xl md:text-7xl text-obsidian leading-[1.05] tracking-tight mb-8"
            >
              Comprehensive design solutions, <span className="italic text-obsidian-700 font-light">flawlessly</span> executed.
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="font-body text-lg md:text-xl text-obsidian-400 max-w-2xl leading-relaxed"
            >
              Whether it's a cozy studio apartment or a sprawling corporate office, our suite of specialized interior services is designed to manage every detail from concept to handover.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-24">
        <div className="page-container">
          <div className="space-y-32">
            {SERVICES.map((service, index) => {
              const isEven = index % 2 === 0;
              const Icon = service.icon;
              
              return (
                <div 
                  key={service.id} 
                  id={service.id}
                  className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 lg:gap-24 items-center`}
                >
                  {/* Image Div */}
                  <motion.div 
                    initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full lg:w-1/2 aspect-[4/5] md:aspect-square relative overflow-hidden bg-stone-100"
                  >
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                      quality={80}
                    />
                  </motion.div>

                  {/* Content Div */}
                  <div className="w-full lg:w-1/2">
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                    >
                      <div className="h-12 w-12 rounded-full border border-obsidian/10 flex items-center justify-center mb-8">
                        <Icon className="h-5 w-5 text-crimson" />
                      </div>
                      
                      <h2 className="font-display text-4xl text-obsidian mb-6">{service.title}</h2>
                      <p className="font-body text-lg text-obsidian-600 mb-8 leading-relaxed">
                        {service.description}
                      </p>
                      
                      <div className="mb-10">
                        <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-obsidian mb-4">Core Focus Areas</h4>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {service.features.map(feature => (
                            <li key={feature} className="flex items-center gap-2 font-body text-obsidian-500 text-sm">
                              <div className="h-1.5 w-1.5 rounded-full bg-crimson shrink-0" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <Link 
                        href="/contact" 
                        className="inline-flex items-center gap-2 font-body text-sm font-semibold uppercase tracking-widest text-obsidian border-b border-obsidian pb-1 hover:text-crimson hover:border-crimson transition-colors"
                      >
                        Inquire Now <ArrowRight className="h-4 w-4" />
                      </Link>
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-stone-50 border-t border-stone-200">
        <div className="page-container text-center max-w-3xl">
          <h2 className="font-display text-4xl mb-6 text-obsidian">Ready to elevate your space?</h2>
          <p className="font-body text-lg text-obsidian-600 mb-10">
            Let's discuss how our multidisciplinary team can bring your vision into reality. We offer transparent pricing and timeline commitments from day one.
          </p>
          <Link 
            href="/estimator" 
            className="inline-flex h-14 items-center justify-center bg-obsidian text-white px-8 font-body text-sm font-medium tracking-[0.1em] hover:bg-obsidian-800 transition-colors"
          >
            GET A FREE ESTIMATE
          </Link>
        </div>
      </section>
    </main>
  );
}
