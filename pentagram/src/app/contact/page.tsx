// FILE: src/app/contact/page.tsx
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/motion";
import { SITE } from "@/lib/constants";
import { MapPin, Phone, Mail, Clock, ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";
import { submitContact } from "@/app/actions/submitContact";

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverState, setServerState] = useState<{
    success: boolean;
    message: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setServerState(null);

    const formData = new FormData(e.currentTarget);
    const payload = {
      firstName: formData.get("firstName") as string,
      lastName: formData.get("lastName") as string,
      email: formData.get("email") as string,
      phone: formData.get("phone") as string,
      interest: formData.get("interest") as string,
      message: formData.get("message") as string,
    };

    try {
      const res = await submitContact(payload);
      setServerState(res);
      if (res.success) {
        // Option to reset form: (e.target as HTMLFormElement).reset();
      }
    } catch (err) {
      setServerState({ success: false, message: "A network error occurred." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-stone-50 selection:bg-crimson selection:text-white">
      <div className="page-container py-32 md:py-48">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 mb-32">
          
          {/* Left Column - Details */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="h-full flex flex-col pt-4"
          >
            <motion.p
              variants={fadeUp}
              className="font-body text-sm font-semibold uppercase tracking-[0.2em] text-crimson mb-6"
            >
              Get in Touch
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="font-display text-5xl md:text-6xl text-obsidian leading-[1.1] tracking-tight mb-8"
            >
              Let's create a space <br className="hidden md:block" />
              that inspires.
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="font-body text-lg text-obsidian-600 max-w-md leading-relaxed mb-16"
            >
              Whether you're looking to remodel a single room or execute a complete turnkey interior project, our team in Gurugram is ready to hear from you.
            </motion.p>

            {/* Contact Info Groups */}
            <motion.div variants={fadeUp} className="space-y-10 mt-auto">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full border border-obsidian/10 flex items-center justify-center shrink-0">
                  <MapPin className="h-4 w-4 text-crimson" />
                </div>
                <div>
                  <h4 className="font-display text-lg text-obsidian mb-1">Our Studio</h4>
                  <p className="font-body text-obsidian-500 text-sm leading-relaxed">
                    {SITE.address.street}<br />
                    {SITE.address.city}, {SITE.address.state}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full border border-obsidian/10 flex items-center justify-center shrink-0">
                  <Phone className="h-4 w-4 text-crimson" />
                </div>
                <div>
                  <h4 className="font-display text-lg text-obsidian mb-1">Phone</h4>
                  <p className="font-body text-obsidian-500 text-sm leading-relaxed">
                    Main: <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="hover:text-crimson transition-colors">{SITE.phone}</a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full border border-obsidian/10 flex items-center justify-center shrink-0">
                  <Mail className="h-4 w-4 text-crimson" />
                </div>
                <div>
                  <h4 className="font-display text-lg text-obsidian mb-1">Email</h4>
                  <p className="font-body text-obsidian-500 text-sm leading-relaxed">
                    <a href={`mailto:${SITE.email}`} className="hover:text-crimson transition-colors">{SITE.email}</a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full border border-obsidian/10 flex items-center justify-center shrink-0">
                  <Clock className="h-4 w-4 text-crimson" />
                </div>
                <div>
                  <h4 className="font-display text-lg text-obsidian mb-1">Hours</h4>
                  <p className="font-body text-obsidian-500 text-sm leading-relaxed">
                    Monday — Saturday<br />
                    10:00 AM — 7:00 PM
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white p-8 md:p-12 shadow-sm border border-obsidian/5"
          >
            <h3 className="font-display text-3xl text-obsidian mb-8">Send us a message</h3>
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="firstName" className="font-body text-xs font-semibold uppercase tracking-wider text-obsidian-500">First Name *</label>
                  <input 
                    type="text" 
                    id="firstName" 
                    name="firstName"
                    required
                    maxLength={80}
                    autoComplete="given-name"
                    className="w-full bg-stone-50 border border-obsidian/10 px-4 py-3 font-body text-sm text-obsidian focus:outline-none focus:border-crimson transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="lastName" className="font-body text-xs font-semibold uppercase tracking-wider text-obsidian-500">Last Name *</label>
                  <input 
                    type="text" 
                    id="lastName" 
                    name="lastName"
                    required
                    maxLength={80}
                    autoComplete="family-name"
                    className="w-full bg-stone-50 border border-obsidian/10 px-4 py-3 font-body text-sm text-obsidian focus:outline-none focus:border-crimson transition-colors"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="email" className="font-body text-xs font-semibold uppercase tracking-wider text-obsidian-500">Email Address *</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email"
                  required
                  maxLength={160}
                  autoComplete="email"
                  className="w-full bg-stone-50 border border-obsidian/10 px-4 py-3 font-body text-sm text-obsidian focus:outline-none focus:border-crimson transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="phone" className="font-body text-xs font-semibold uppercase tracking-wider text-obsidian-500">Phone Number *</label>
                <input 
                  type="tel" 
                  id="phone" 
                  name="phone"
                  required
                  inputMode="tel"
                  autoComplete="tel"
                  maxLength={14}
                  className="w-full bg-stone-50 border border-obsidian/10 px-4 py-3 font-body text-sm text-obsidian focus:outline-none focus:border-crimson transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="interest" className="font-body text-xs font-semibold uppercase tracking-wider text-obsidian-500">Service Required</label>
                <select 
                  id="interest" 
                  name="interest"
                  className="w-full bg-stone-50 border border-obsidian/10 px-4 py-3 font-body text-sm text-obsidian focus:outline-none focus:border-crimson transition-colors"
                >
                  <option>Residential Interior</option>
                  <option>Commercial Interior</option>
                  <option>Turnkey Execution</option>
                  <option>Consultation only</option>
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="font-body text-xs font-semibold uppercase tracking-wider text-obsidian-500">Your Message</label>
                <textarea 
                  id="message" 
                  name="message"
                  rows={4}
                  maxLength={2000}
                  className="w-full bg-stone-50 border border-obsidian/10 px-4 py-3 font-body text-sm text-obsidian focus:outline-none focus:border-crimson transition-colors resize-none"
                  placeholder="Tell us about your project..."
                />
              </div>

              <div className="hidden" aria-hidden="true">
                <label htmlFor="company">Company</label>
                <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
              </div>

              {serverState && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`p-4 flex items-start gap-3 rounded-sm ${
                    serverState.success ? "bg-[#F3F6F4] text-[#2C4A3B]" : "bg-[#FDF4F4] text-[#9A2B2B]"
                  }`}
                >
                  {serverState.success ? (
                    <CheckCircle2 className="h-5 w-5 shrink-0" />
                  ) : (
                    <AlertCircle className="h-5 w-5 shrink-0" />
                  )}
                  <p className="font-body text-sm leading-relaxed">{serverState.message}</p>
                </motion.div>
              )}

              <button 
                type="submit" 
                disabled={isSubmitting || serverState?.success}
                className="w-full h-14 bg-obsidian text-white flex items-center justify-center gap-2 font-body text-sm font-medium tracking-[0.1em] hover:bg-obsidian-800 transition-colors mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "SUBMITTING..." : (serverState?.success ? "SENT" : "SUBMIT INQUIRY")} <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        </div>

        {/* Cinematic Map Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="relative w-full"
        >
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl md:text-4xl text-obsidian mb-4">Find us on the map</h2>
            <div className="w-12 h-px bg-crimson mx-auto" />
          </div>
          
          <div className="relative w-full h-[500px] border border-obsidian/5 bg-white shadow-sm overflow-hidden group">
            {/* The Map */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1623834.5620664456!2d75.65419492861233!3d29.582397984267992!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d238f6ff0da91%3A0xe43659128e10d73c!2sPentagram!5e1!3m2!1sen!2sin!4v1776618192049!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 grayscale-[0.8] contrast-125 opacity-80 transition-all duration-700 ease-in-out group-hover:grayscale-0 group-hover:opacity-100 group-hover:contrast-100"
            />
            
            {/* Decorative Overlay Frame to make it feel embedded and premium */}
            <div className="absolute inset-0 border-[16px] border-stone-50/50 pointer-events-none mix-blend-overlay" />
          </div>
        </motion.div>

      </div>
    </main>
  );
}
