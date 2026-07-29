"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Globe2,
  Sparkles,
  CheckCircle2,
  GraduationCap,
  Briefcase,
  ShieldCheck,
  Calendar,
  Building2,
  Search,
} from "lucide-react";
import { Container } from "@/components/layout/container";
import { transition } from "@/lib/motion";
import { destinationDetails } from "@/lib/pages-data";
import { destinationPhotos, images } from "@/lib/images";
import type { PathwayTag } from "@/lib/homepage-data";
import { cn } from "@/lib/utils";
import { CalendlyWidget } from "@/components/ui/calendly-widget";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { ...transition.slow, delay },
});

function flagUrl(code: string) {
  return `https://flagcdn.com/w160/${code.toLowerCase()}.png`;
}

const FILTERS = [
  { id: "All", label: "All Destinations" },
  { id: "Study", label: "Study Abroad" },
  { id: "Work", label: "Skilled Work" },
  { id: "Visa", label: "PR & Visa Pathways" },
];

export function DestinationsPageContent() {
  const [filter, setFilter] = React.useState<string>("All");
  const [searchQuery, setSearchQuery] = React.useState<string>("");

  const filteredDestinations = React.useMemo(() => {
    return destinationDetails.filter((d) => {
      const matchesFilter = filter === "All" ? true : d.pathways.includes(filter as PathwayTag);
      const matchesSearch =
        d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.region.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.fullDescription.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [filter, searchQuery]);

  return (
    <div className="bg-[#FAF9F7] text-stone-950 min-h-screen pt-12 pb-24 selection:bg-amber-100 selection:text-amber-900">
      
      {/* ─── 1. FINEDGE HERO SECTION ───────────────────────────── */}
      <section className="relative pt-12 pb-20 md:pt-16 md:pb-24 overflow-hidden">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Content */}
            <motion.div {...fadeUp(0)} className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100/70 border border-amber-200 text-amber-900 text-xs font-semibold uppercase tracking-wider">
                <Globe2 className="w-3.5 h-3.5 text-amber-600" />
                Global Reach & Destinations
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-stone-950 leading-[1.1]">
                Explore Where <span className="underline decoration-amber-400 decoration-wavy underline-offset-8">Muntajar</span> Can Take You.
              </h1>

              <p className="text-base sm:text-lg text-stone-600 font-normal leading-relaxed">
                From top tuition-free European universities to ethical workforce corridors, browse verified study, work, and visa pathways across 45+ countries.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/check-eligibility"
                  className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-stone-900 text-white font-medium text-sm hover:bg-stone-800 transition-colors shadow-none"
                >
                  Check Your Country Eligibility
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>

                <a
                  href="#destinations-grid"
                  className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-white text-stone-950 font-medium text-sm border border-stone-200 hover:bg-stone-50 transition-colors shadow-none"
                >
                  Browse 45+ Destinations
                </a>
              </div>

              {/* Verified Badges */}
              <div className="pt-4 flex items-center gap-6 text-xs font-medium text-stone-500 border-t border-stone-200/80">
                <span className="flex items-center gap-1.5 text-stone-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Direct Uni Admissions
                </span>
                <span className="flex items-center gap-1.5 text-stone-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  ILO Ethical Work Visas
                </span>
                <span className="flex items-center gap-1.5 text-stone-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  0% Middleman Fees
                </span>
              </div>
            </motion.div>

            {/* Right Visual Frame with Overlay Cards */}
            <motion.div {...fadeUp(0.15)} className="lg:col-span-6 relative flex justify-center">
              <div className="relative w-full max-w-[480px] h-[480px] sm:h-[520px] rounded-3xl overflow-hidden border border-stone-200">
                <Image
                  src="https://images.unsplash.com/photo-1488646953014-85cb44e25817?auto=format&fit=crop&w=1200&q=80"
                  alt="Traveler planning international destinations"
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/40 via-transparent to-transparent" />
              </div>

              {/* Floating Top Left Overlay Card */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ ...transition.slow, delay: 0.3 }}
                className="absolute top-6 -left-2 sm:-left-6 bg-white/95 backdrop-blur-md p-4 rounded-2xl border border-stone-200 max-w-[240px] z-10"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-amber-700 font-bold text-lg">
                    <Globe2 className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-stone-500 font-medium">Global Network</div>
                    <div className="text-base font-bold text-stone-900">45+ Countries</div>
                  </div>
                </div>
                <div className="mt-2.5 pt-2 border-t border-stone-100 text-[11px] text-emerald-600 font-semibold flex items-center justify-between">
                  <span>Study & Work Corridors</span>
                  <span className="text-stone-400 font-normal">• Verified</span>
                </div>
              </motion.div>

              {/* Floating Bottom Right Overlay Card */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ ...transition.slow, delay: 0.45 }}
                className="absolute -bottom-6 -right-2 sm:-right-6 bg-white/95 backdrop-blur-md p-4 rounded-2xl border border-stone-200 max-w-[260px] z-10"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold text-lg">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-stone-500 font-medium">Visa Approval Rate</div>
                    <div className="text-base font-bold text-stone-900">99.4% Approved</div>
                  </div>
                </div>
                <div className="mt-2.5 pt-2 border-t border-stone-100 text-[11px] text-stone-600 flex items-center justify-between">
                  <span>Strict Legal Audit</span>
                  <span className="font-bold text-amber-600">0% Commission</span>
                </div>
              </motion.div>
            </motion.div>

          </div>
        </Container>
      </section>

      {/* ─── 2. IMPACT METRICS BAR ───────────────────────────────── */}
      <section className="py-12 border-y border-stone-200 bg-white">
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            <div className="p-6 rounded-2xl bg-[#FAF9F7] border border-stone-200 text-center space-y-1">
              <div className="text-3xl sm:text-4xl font-extrabold text-stone-950">45+</div>
              <div className="text-xs sm:text-sm font-semibold text-stone-900">Global Destination Countries</div>
              <div className="text-xs text-stone-500">Europe, Asia, Americas & Oceania</div>
            </div>
            <div className="p-6 rounded-2xl bg-[#FAF9F7] border border-stone-200 text-center space-y-1">
              <div className="text-3xl sm:text-4xl font-extrabold text-stone-950">150+</div>
              <div className="text-xs sm:text-sm font-semibold text-stone-900">Direct Partner Universities</div>
              <div className="text-xs text-stone-500">Direct Admission & Scholarship Portals</div>
            </div>
            <div className="p-6 rounded-2xl bg-[#FAF9F7] border border-stone-200 text-center space-y-1">
              <div className="text-3xl sm:text-4xl font-extrabold text-stone-950">100%</div>
              <div className="text-xs sm:text-sm font-semibold text-stone-900">ILO-Compliant Job Placements</div>
              <div className="text-xs text-stone-500">Legal Contracts & Wage Protection</div>
            </div>
            <div className="p-6 rounded-2xl bg-[#FAF9F7] border border-stone-200 text-center space-y-1">
              <div className="text-3xl sm:text-4xl font-extrabold text-stone-950">99.4%</div>
              <div className="text-xs sm:text-sm font-semibold text-stone-900">Visa Success Rate</div>
              <div className="text-xs text-stone-500">Pre-Embassy Document Audit</div>
            </div>
          </div>
        </Container>
      </section>

      {/* ─── 3. SEARCH & DESTINATIONS GRID ───────────────────────── */}
      <section id="destinations-grid" className="py-20 md:py-28">
        <Container>
          
          {/* Header & Controls */}
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100/70 border border-amber-200 text-amber-900 text-xs font-semibold uppercase tracking-wider">
                Country Directory
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-stone-950 tracking-tight">
                Browse Destination Pathways
              </h2>
            </div>

            {/* Search Input Box */}
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-stone-400 absolute left-4 top-3.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search country or region..."
                className="w-full pl-11 pr-4 py-2.5 bg-white rounded-full border border-stone-200 text-xs text-stone-950 focus:outline-none focus:border-stone-950 transition-colors"
              />
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={cn(
                  "px-5 py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer border whitespace-nowrap",
                  filter === f.id
                    ? "bg-stone-950 text-white border-stone-950"
                    : "bg-white text-stone-700 border-stone-200 hover:bg-stone-50",
                )}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Destinations Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDestinations.map((dest, idx) => (
              <motion.div
                key={dest.id}
                {...fadeUp(idx * 0.08)}
                className="bg-white rounded-3xl border border-stone-200 overflow-hidden flex flex-col justify-between hover:border-stone-300 hover:-translate-y-1 transition-all duration-300 group"
              >
                <div>
                  {/* Photo Header */}
                  <div className="relative w-full h-[220px] overflow-hidden">
                    <Image
                      src={destinationPhotos[dest.id] ?? images.hero.destinations}
                      alt={dest.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950/60 via-transparent to-transparent" />

                    {/* Flag & Name Overlay */}
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                      <div className="flex items-center gap-2.5 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/40 shadow-xs">
                        <div className="relative w-5 h-3.5 rounded-xs overflow-hidden shrink-0 border border-stone-200">
                          <Image
                            src={flagUrl(dest.flagCode)}
                            alt={`${dest.name} flag`}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <span className="text-xs font-bold text-stone-950">{dest.name}</span>
                      </div>

                      <span className="text-[10px] font-bold uppercase tracking-wider text-white bg-stone-950/60 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/20">
                        {dest.region}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 space-y-3">
                    <h3 className="text-xl font-bold text-stone-950 group-hover:text-amber-700 transition-colors leading-snug">
                      {dest.shortDescription}
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-normal">
                      {dest.fullDescription}
                    </p>
                  </div>
                </div>

                {/* Footer Pathways Row */}
                <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-stone-100">
                  <div className="flex items-center gap-1.5">
                    {dest.pathways.map((p) => (
                      <span
                        key={p}
                        className={cn(
                          "px-2.5 py-0.5 rounded-full text-[11px] font-bold border",
                          p === "Study" && "bg-amber-50 text-amber-800 border-amber-200",
                          p === "Work" && "bg-emerald-50 text-emerald-800 border-emerald-200",
                          p === "Visa" && "bg-sky-50 text-sky-800 border-sky-200",
                        )}
                      >
                        {p}
                      </span>
                    ))}
                  </div>

                  <Link
                    href="/check-eligibility"
                    className="inline-flex items-center text-xs font-bold text-stone-950 hover:text-amber-700 transition-colors"
                  >
                    <span>Apply</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

        </Container>
      </section>

      {/* ─── 4. CONSULTATION CALENDLY CARD ───────────────────────── */}
      <section className="py-16 bg-white border-t border-stone-200">
        <Container>
          <div className="p-8 sm:p-12 rounded-3xl bg-[#FAF9F7] border border-stone-200 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 border border-amber-200 text-amber-900 text-xs font-bold uppercase tracking-wider">
                <Calendar className="w-3.5 h-3.5 text-amber-600" />
                Book Country Consultation
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-stone-950">
                Need Help Shortlisting Your Target Destination?
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-normal">
                Book a free 30-minute 1-on-1 session with our senior advisors. We evaluate your CGPA, budget, language score, and career goals to map your exact destination.
              </p>
              <div className="space-y-2 pt-2">
                <div className="flex items-center gap-2 text-xs font-bold text-stone-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Free Country & Budget Mapping</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-stone-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Direct University & Job Portal Match</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white rounded-2xl border border-stone-200 p-2 sm:p-4">
              <CalendlyWidget height={640} />
            </div>
          </div>
        </Container>
      </section>

    </div>
  );
}
