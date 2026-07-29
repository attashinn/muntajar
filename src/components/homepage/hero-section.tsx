"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Play, TrendingUp, Award, CheckCircle2 } from "lucide-react";
import { transition } from "@/lib/motion";
import { useLang } from "@/context/lang-context";
import { Logos3 } from "@/components/ui/logos3";

const PARTNER_LOGOS = [
  { name: "UK Universities", label: "UK Higher Education" },
  { name: "DAAD Germany", label: "German Academic Exchange" },
  { name: "Canada Immigration", label: "Express Entry Canada" },
  { name: "Chevening", label: "UK Government Grants" },
  { name: "Erasmus+", label: "European Commission" },
];

export function HeroSection() {
  const { lang } = useLang();

  return (
    <section className="relative bg-[#FAF9F7] text-stone-900 pt-28 sm:pt-32 lg:pt-36 pb-20 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
        
        {/* ── FINEDGE TWO-COLUMN HERO GRID ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* ── LEFT COLUMN: Text Content & CTAs ── */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-8 text-left">
            
            {/* Top Amber Pill Badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={transition.slow}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FEF3C7] border border-[#FDE68A] text-[#92400E] text-xs font-bold"
            >
              <span>{lang === "bn" ? "উচ্চশিক্ষা ও গ্লোবাল ক্যারিয়ার প্ল্যাটফর্ম" : "Study Abroad & Global Mobility"}</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...transition.slow, delay: 0.08 }}
              className={lang === "bn" ? "font-bold text-4xl sm:text-5xl lg:text-[3.8rem] leading-[1.2] tracking-normal text-stone-950" : "font-sans font-extrabold text-4xl sm:text-5xl lg:text-[4.2rem] leading-[1.06] tracking-[-0.035em] text-stone-950"}
            >
              {lang === "bn"
                ? "আপনার বৈশ্বিক ভবিষ্যতের প্রথম পদক্ষেপ।"
                : "The First Step Toward Your Global Future."}
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...transition.slow, delay: 0.16 }}
              className="text-stone-600 text-base sm:text-lg leading-relaxed max-w-lg font-normal"
            >
              {lang === "bn"
                ? "আমরা বিশ্বমানের বিশ্ববিদ্যালয় ভর্তি, স্কলারশিপ, সিএএস (CAS) লেটার এবং ১০০% ব্রোকার-মুক্ত ভিসা প্রসেসিং সুবিধা প্রদান করি।"
                : "We provide the resources, university admissions, CAS letters, and visa solutions you need to take full control of your international journey."}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...transition.slow, delay: 0.22 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <Link
                href="/check-eligibility"
                className="inline-flex items-center justify-center bg-stone-950 hover:bg-stone-800 text-white font-bold text-sm px-8 py-3.5 rounded-full transition-all shadow-md cursor-pointer"
              >
                {lang === "bn" ? "যোগ্যতা যাচাই করুন" : "Get Started"}
              </Link>

              <a
                href="#how-it-works"
                className="inline-flex items-center gap-2.5 bg-stone-100 hover:bg-stone-200 text-stone-900 font-bold text-sm px-6 py-3.5 rounded-full transition-all cursor-pointer"
              >
                <div className="w-5 h-5 rounded-full bg-stone-950 text-white flex items-center justify-center">
                  <Play className="w-2.5 h-2.5 fill-white ml-0.5" />
                </div>
                <span>{lang === "bn" ? "কীভাবে কাজ করে" : "How it works"}</span>
              </a>
            </motion.div>

            {/* Avatar Social Proof Stack */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ ...transition.slow, delay: 0.3 }}
              className="pt-4 flex items-center gap-4"
            >
              <div className="flex -space-x-3 overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80"
                  alt="Applicant"
                  width={40}
                  height={40}
                  className="inline-block h-10 w-10 rounded-full ring-2 ring-white object-cover"
                  unoptimized
                />
                <Image
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80"
                  alt="Applicant"
                  width={40}
                  height={40}
                  className="inline-block h-10 w-10 rounded-full ring-2 ring-white object-cover"
                  unoptimized
                />
                <Image
                  src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&q=80"
                  alt="Applicant"
                  width={40}
                  height={40}
                  className="inline-block h-10 w-10 rounded-full ring-2 ring-white object-cover"
                  unoptimized
                />
              </div>

              <div>
                <p className="text-sm font-extrabold text-stone-950 leading-none">12,000+</p>
                <p className="text-xs text-stone-500 font-medium mt-0.5">Total active applicants guided</p>
              </div>
            </motion.div>

          </div>

          {/* ── RIGHT COLUMN: FINEDGE Portrait Photo & Floating Data Cards ── */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
            
            {/* Main Portrait Frame */}
            <div className="relative w-full max-w-[480px] h-[520px] sm:h-[580px] rounded-3xl overflow-hidden border border-stone-200">
              <Image
                src="/muntajar-hero.png"
                alt="Muntajar Successful Applicant"
                fill
                priority
                className="object-cover object-center"
              />

              {/* Light gradient vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/40 via-transparent to-transparent" />
            </div>

            {/* Floating Overlay Card 1 (Top Left of Portrait) */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ ...transition.slow, delay: 0.35 }}
              className="absolute top-10 -left-4 sm:left-4 bg-white rounded-2xl p-4 border border-stone-200 flex items-center gap-3.5 max-w-[240px] z-20"
            >
              <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-600 flex items-center justify-center shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-stone-950">$12,500,000+</p>
                <p className="text-[10px] text-stone-500 font-medium">Scholarships Secured</p>
                <span className="inline-block text-[9px] font-extrabold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-md mt-1">
                  100% Tuition Grants
                </span>
              </div>
            </motion.div>

            {/* Floating Overlay Card 2 (Bottom Right of Portrait) */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ ...transition.slow, delay: 0.42 }}
              className="absolute bottom-10 -right-4 sm:right-4 bg-white rounded-2xl p-4 sm:p-5 border border-stone-200 space-y-2 max-w-[260px] z-20"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-extrabold text-stone-400 uppercase tracking-wider">Visa Success Rate</span>
                <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5" /> 99.4%
                </span>
              </div>

              <p className="text-xl font-extrabold text-stone-950">$5,640 USD / Mo</p>
              <p className="text-[11px] text-stone-500 font-medium">Average post-grad salary abroad</p>

              <div className="pt-2 border-t border-stone-100 flex items-center gap-2 text-xs font-semibold text-stone-700">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>150+ Partner Universities</span>
              </div>
            </motion.div>

          </div>

        </div>

        {/* ── BOTTOM SOCIAL PROOF RIBBON — Auto-scrolling Logo Carousel ── */}
        <div className="mt-20 pt-10 border-t border-stone-200/80">
          <Logos3
            heading="More than 10,000+ applicants are using Muntajar."
            logos={[
              { id: "1", description: "UK Universities" },
              { id: "2", description: "DAAD Germany" },
              { id: "3", description: "Canada Immigration" },
              { id: "4", description: "Chevening" },
              { id: "5", description: "Erasmus+" },
              { id: "6", description: "British Council" },
              { id: "7", description: "IELTS Official" },
              { id: "8", description: "Cambridge" },
              { id: "9", description: "IDP Education" },
              { id: "10", description: "Study in Europe" },
            ]}
          />
        </div>

      </div>
    </section>
  );
}
