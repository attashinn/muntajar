"use client";

import { ArrowRight, Check, Calendar, ShieldCheck, Clock, Award, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { Container } from "@/components/layout/container";
import { transition } from "@/lib/motion";
import { CalendlyWidget } from "@/components/ui/calendly-widget";

const promises = [
  "No brokers or hidden charges — 100% direct application portal",
  "Confidential 1-on-1 consultation with senior mobility advisors",
  "Direct university shortlisting & scholarship eligibility audit",
];

export function CtaSection() {
  return (
    <section className="relative overflow-hidden bg-[#FAF9F7] border-t border-stone-200 py-20 md:py-28" id="book-free-consultation">
      <Container className="relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Info & Value Props (5 cols) */}
          <motion.div
            className="lg:col-span-5 space-y-6 pt-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={transition.slow}
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100/70 border border-amber-200 text-amber-900 text-xs font-semibold uppercase tracking-wider">
              <Calendar className="w-3.5 h-3.5 text-amber-600" />
              <span>Free 1-on-1 Consultation</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-950 leading-[1.15] tracking-tight">
              Ready to take the next step? Let&apos;s talk.
            </h2>

            <p className="text-stone-600 text-base md:text-lg leading-relaxed font-normal">
              Book a free 30-minute 1-on-1 session with our senior counsellors. Pick a time that suits your schedule — no obligation, zero broker sales pressure.
            </p>

            <div className="space-y-3 pt-2">
              {promises.map((item) => (
                <div key={item} className="flex items-start gap-3 text-xs sm:text-sm font-semibold text-stone-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* Key Trust Highlights */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-stone-200">
              <div className="bg-white p-4 rounded-2xl border border-stone-200 text-center space-y-0.5">
                <p className="text-2xl font-extrabold text-stone-950">99.4%</p>
                <p className="text-[11px] text-stone-500 font-medium">Visa Approval</p>
              </div>
              <div className="bg-white p-4 rounded-2xl border border-stone-200 text-center space-y-0.5">
                <p className="text-2xl font-extrabold text-stone-950">$4.2M+</p>
                <p className="text-[11px] text-stone-500 font-medium">Fees Saved</p>
              </div>
              <div className="bg-white p-4 rounded-2xl border border-stone-200 text-center space-y-0.5">
                <p className="text-2xl font-extrabold text-stone-950">150+</p>
                <p className="text-[11px] text-stone-500 font-medium">Partner Unis</p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Full-Width Calendly Box (7 cols) */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ ...transition.slow, delay: 0.15 }}
          >
            <div className="bg-white rounded-3xl border border-stone-200 overflow-hidden">
              <div className="bg-[#FAF9F7] px-6 py-4 border-b border-stone-200 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-stone-950">Select a Date & Time</p>
                    <p className="text-xs text-stone-500">30-Minute Free Consultation Slot</p>
                  </div>
                </div>
                <span className="text-[11px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                  ● Senior Advisors Online
                </span>
              </div>

              {/* Calendly Embed */}
              <div className="p-2 sm:p-4 bg-white">
                <CalendlyWidget height={720} />
              </div>
            </div>
          </motion.div>

        </div>
      </Container>
    </section>
  );
}
