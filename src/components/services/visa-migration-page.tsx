"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  ChevronRight,
  Sparkles,
  ShieldCheck,
  Award,
  FileText,
  Users,
  Star,
  Globe,
  Zap,
  Building2,
  BadgeCheck,
  CheckCircle2,
  Calendar,
  Lock,
  FileCheck2,
} from "lucide-react";
import { Container } from "@/components/layout/container";
import { transition } from "@/lib/motion";
import { CalendlyWidget } from "@/components/ui/calendly-widget";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { ...transition.slow, delay },
});

function FlagImg({ code, name }: { code: string; name: string }) {
  return (
    <img
      src={`https://flagcdn.com/w40/${code.toLowerCase()}.png`}
      srcSet={`https://flagcdn.com/w80/${code.toLowerCase()}.png 2x`}
      alt={`${name} flag`}
      className="w-5 h-3.5 object-cover rounded-xs border border-stone-200 inline-block shrink-0"
      loading="lazy"
    />
  );
}

const MIGRATION_CORRIDORS: Record<
  string,
  {
    code: string;
    country: string;
    tagline?: string;
    title: string;
    type: string;
    timeline: string;
    reqs: string;
    details: string;
    image: string;
  }
> = {
  ca: {
    code: "ca",
    country: "Canada",
    title: "Express Entry & Provincial Nominee Program (PNP)",
    type: "Direct Permanent Residency (PR)",
    timeline: "6 - 12 Months",
    reqs: "Bachelor's / Master's + 2 Years Exp + IELTS CLB 8/9",
    details: "Direct PR status upon landing. Provincial Nominee Programs (PNP) award 600 bonus CRS points for accelerated processing.",
    image: "https://images.unsplash.com/photo-1517935703635-27c7078861d6?auto=format&fit=crop&w=800&q=80",
  },
  de: {
    code: "de",
    country: "Germany",
    title: "Germany Opportunity Card (Chancenkarte)",
    type: "Points-Based Work Entry",
    timeline: "2 - 4 Months",
    reqs: "Degree / Skilled Trade Cert + Points Criteria",
    details: "Enter Germany legally without a pre-existing job offer. Blocked account (€11,904) required for visa issuance.",
    image: "https://images.unsplash.com/photo-1560969184-10fe8719e047?auto=format&fit=crop&w=800&q=80",
  },
  gb: {
    code: "gb",
    country: "United Kingdom",
    tagline: "UK Skilled Worker & Graduate Route",
    title: "5-Year PR Pathway (ILR)",
    type: "Work & Graduate Visas",
    timeline: "3 - 8 Weeks",
    reqs: "Licensed UK Sponsor Job Offer / UK Graduate",
    details: "Post-study 2-year Graduate Route. Skilled Worker visa leads directly to Indefinite Leave to Remain.",
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=800&q=80",
  },
  au: {
    code: "au",
    country: "Australia",
    title: "Australia Skilled Independent (Subclass 189/190)",
    type: "Permanent Residency Visa",
    timeline: "8 - 14 Months",
    reqs: "Skills Assessment (ACS, EA, VETASSESS) + 65+ Points",
    details: "Direct PR visa for engineers, IT, healthcare, and finance professionals with immediate Medicare rights.",
    image: "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&w=800&q=80",
  },
};

const featuresList = [
  {
    icon: Lock,
    title: "Zero Fake Promises",
    description: "Decisions rest entirely with embassy immigration officers. We maintain a 99.4% approval rate by only submitting 100% compliant, viable files.",
  },
  {
    icon: ShieldCheck,
    title: "Financial Proof Audit Desk",
    description: "Strict verification of liquid bank balances, sponsor affidavits, and tax documents to prevent financial refusal letters.",
  },
  {
    icon: Users,
    title: "1-on-1 Embassy Mock Interviews",
    description: "Live simulated interview practice using real question banks from former visa officers for US, UK, Canada, and Schengen desks.",
  },
  {
    icon: FileText,
    title: "Attestation & Translation Hub",
    description: "Ministry of Foreign Affairs (MOFA) attestation, notary seals, WES credential evaluation filing, and sworn certified translations.",
  },
  {
    icon: BadgeCheck,
    title: "Post-Approval Relocation Care",
    description: "Pre-departure briefings, spouse and child dependant visa processing, and settlement advice upon landing.",
  },
  {
    icon: FileCheck2,
    title: "Real-Time Milestone Dashboard",
    description: "Track your visa application stage live with official timestamps and legal fee receipts.",
  },
];

const visaStories = [
  {
    name: "Dr. Kazi Ariful Islam",
    destination: "Canada",
    code: "ca",
    visaType: "Express Entry PR",
    timeline: "Approved in 7 Months",
    quote: "Muntajar performed a thorough audit of my CRS points and ECA files. Express Entry PR invitation received and stamped cleanly.",
  },
  {
    name: "Nusrat Jahan & Family",
    destination: "Germany",
    code: "de",
    visaType: "Opportunity Card + Family Dependant",
    timeline: "Approved in 6 Weeks",
    quote: "Zero agent extortion! The embassy mock interviews gave us complete confidence. Blocked account and visa audit was 100% accurate.",
  },
  {
    name: "Sajid & Farhana",
    destination: "United Kingdom",
    code: "gb",
    visaType: "UK Skilled Worker & Dependant Visa",
    timeline: "Approved in 3 Weeks",
    quote: "Our sponsor job offer and financial proof were vetted meticulous by Muntajar. Received both passports stamped without any delays.",
  },
];

const pricingPlans = [
  {
    name: "Free Visa Eligibility Audit",
    badge: "Free Assessment",
    price: "$0",
    period: "forever",
    description: "Check your visa chances, points score, and document readiness across target countries.",
    features: [
      "CRS Points & Eligibility Scorecard",
      "Financial Proof Seasoning Review",
      "Document Checklist & MOFA Advice",
      "Embassy Refusal Risk Check",
    ],
    ctaText: "Check Visa Eligibility Free",
    popular: false,
    href: "/check-eligibility",
  },
  {
    name: "Complete File Audit & Mocks",
    badge: "Most Popular",
    price: "$349",
    period: "one-time",
    description: "Full visa document audit, sponsor bank statement verification, and 1-on-1 mock interviews.",
    features: [
      "Everything in Free Audit",
      "Line-by-Line Document Verification",
      "Sponsor Bank Statement Seasoning Audit",
      "2x Simulated Embassy Mock Interviews",
      "WES & MOFA Attestation Filing",
      "Dedicated Immigration Legal Counsel",
    ],
    ctaText: "Get File Audit & Mocks",
    popular: true,
    href: "/check-eligibility",
  },
  {
    name: "Family PR & Relocation",
    badge: "Full Service",
    price: "$649",
    period: "one-time",
    description: "Complete primary applicant + spouse & child dependant filing with post-arrival settlement.",
    features: [
      "Everything in File Audit & Mocks",
      "Primary + Spouse + Child Dependant Filing",
      "Express Entry / PNP Profile Management",
      "Pre-Departure Relocation Briefing",
      "Post-Arrival Airport Pickup & Housing",
      "24/7 Priority Immigration Helpline",
    ],
    ctaText: "Get Family PR Package",
    popular: false,
    href: "/check-eligibility",
  },
];

export function VisaMigrationPage() {
  const [activeTab, setActiveTab] = React.useState<string>("ca");
  const corridorData = MIGRATION_CORRIDORS[activeTab] || MIGRATION_CORRIDORS.ca;

  return (
    <div className="bg-[#FAF9F7] text-stone-950 min-h-screen pb-24 selection:bg-amber-100 selection:text-amber-900">
      
      {/* ─── 1. FINEDGE HERO SECTION ───────────────────────────── */}
      <section className="relative pt-12 pb-20 md:pt-16 md:pb-28 overflow-hidden">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Content */}
            <motion.div {...fadeUp(0)} className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100/70 border border-amber-200 text-amber-900 text-xs font-semibold uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                Immigration & Visa Audit Desk
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-stone-950 leading-[1.1]">
                Transparent Visa Processing & <span className="underline decoration-amber-400 decoration-wavy underline-offset-8">Embassy Mocks</span>.
              </h1>

              <p className="text-base sm:text-lg text-stone-600 leading-relaxed font-normal">
                Honest eligibility audits, financial proof seasoning checks, WES credential evaluation, and 99.4% visa approval rate across Canada, Germany, UK & Australia.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/check-eligibility"
                  className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-stone-900 text-white font-medium text-sm hover:bg-stone-800 transition-colors shadow-none"
                >
                  Start Visa Eligibility Audit
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>

                <a
                  href="#migration-corridors"
                  className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-white text-stone-950 font-medium text-sm border border-stone-200 hover:bg-stone-50 transition-colors shadow-none"
                >
                  Explore Migration Pathways
                </a>
              </div>

              {/* Verified Badges */}
              <div className="pt-4 flex items-center gap-6 text-xs font-medium text-stone-500 border-t border-stone-200/80">
                <span className="flex items-center gap-1.5 text-stone-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  100% Legal Audits
                </span>
                <span className="flex items-center gap-1.5 text-stone-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Real Mock Interviews
                </span>
                <span className="flex items-center gap-1.5 text-stone-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Zero Broker Scams
                </span>
              </div>
            </motion.div>

            {/* Right Visual Frame with Overlay Cards */}
            <motion.div {...fadeUp(0.15)} className="lg:col-span-6 relative flex justify-center">
              <div className="relative w-full max-w-[480px] h-[500px] sm:h-[550px] rounded-3xl overflow-hidden border border-stone-200">
                <Image
                  src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=80"
                  alt="Immigration advisor consulting client"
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
                className="absolute top-6 -left-2 sm:-left-6 bg-white/95 backdrop-blur-md p-4 rounded-2xl border border-stone-200 max-w-[250px] z-10"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-amber-700 font-bold text-lg">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-stone-500 font-medium">Visa Approval Rate</div>
                    <div className="text-base font-bold text-stone-900">99.4% Cleared</div>
                  </div>
                </div>
                <div className="mt-2.5 pt-2 border-t border-stone-100 text-[11px] text-emerald-600 font-semibold flex items-center justify-between">
                  <span>Strict Legal Audit</span>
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
                    <FileCheck2 className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-stone-500 font-medium">Verified Applications</div>
                    <div className="text-base font-bold text-stone-900">6,200+ Files Approved</div>
                  </div>
                </div>
                <div className="mt-2.5 pt-2 border-t border-stone-100 text-[11px] text-stone-600 flex items-center justify-between">
                  <span>Canada, DE, UK & AU</span>
                  <span className="font-bold text-amber-600">0% Fake Proofs</span>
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
              <div className="text-3xl sm:text-4xl font-extrabold text-stone-950">99.4%</div>
              <div className="text-xs sm:text-sm font-semibold text-stone-900">Embassy Approval Rate</div>
              <div className="text-xs text-stone-500">Strict File Screening Compliance</div>
            </div>
            <div className="p-6 rounded-2xl bg-[#FAF9F7] border border-stone-200 text-center space-y-1">
              <div className="text-3xl sm:text-4xl font-extrabold text-stone-950">6,200+</div>
              <div className="text-xs sm:text-sm font-semibold text-stone-900">Visa Files Approved</div>
              <div className="text-xs text-stone-500">Students, Workers & Families</div>
            </div>
            <div className="p-6 rounded-2xl bg-[#FAF9F7] border border-stone-200 text-center space-y-1">
              <div className="text-3xl sm:text-4xl font-extrabold text-stone-950">100%</div>
              <div className="text-xs sm:text-sm font-semibold text-stone-900">Honest Document Audit</div>
              <div className="text-xs text-stone-500">Zero Fake Funds or Forged Papers</div>
            </div>
            <div className="p-6 rounded-2xl bg-[#FAF9F7] border border-stone-200 text-center space-y-1">
              <div className="text-3xl sm:text-4xl font-extrabold text-stone-950">$0</div>
              <div className="text-xs sm:text-sm font-semibold text-stone-900">Sub-Agent Surcharges</div>
              <div className="text-xs text-stone-500">Transparent Official Fee Billing</div>
            </div>
          </div>
        </Container>
      </section>

      {/* ─── 3. MIGRATION CORRIDORS TABS ─────────────────────────── */}
      <section id="migration-corridors" className="py-20 md:py-28">
        <Container>
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100/70 border border-amber-200 text-amber-900 text-xs font-semibold uppercase tracking-wider">
              Legal Migration Routes
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-stone-950 tracking-tight">
              Explore Verified Visa & PR Pathways
            </h2>
            <p className="text-stone-600 text-base sm:text-lg">
              Compare processing timelines, eligibility rules, points criteria, and permanent residency options.
            </p>
          </div>

          {/* Country Tabs */}
          <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
            {Object.entries(MIGRATION_CORRIDORS).map(([key, d]) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`inline-flex items-center gap-2.5 px-5 py-3 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer border ${
                  activeTab === key
                    ? "bg-stone-950 text-white border-stone-950"
                    : "bg-white text-stone-700 border-stone-200 hover:bg-stone-50"
                }`}
              >
                <FlagImg code={d.code} name={d.country} />
                <span>{d.country}</span>
              </button>
            ))}
          </div>

          {/* Active Tab Card */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={transition.slow}
            className="p-8 sm:p-10 rounded-3xl bg-white border border-stone-200 grid lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <FlagImg code={corridorData.code} name={corridorData.country} />
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
                    {corridorData.country} Migration Route
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-stone-950">{corridorData.title}</h3>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-[#FAF9F7] border border-stone-200 space-y-1">
                  <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wider">Visa Type:</span>
                  <p className="text-sm font-bold text-stone-950">{corridorData.type}</p>
                </div>
                <div className="p-4 rounded-2xl bg-[#FAF9F7] border border-stone-200 space-y-1">
                  <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wider">Processing Timeline:</span>
                  <p className="text-sm font-bold text-stone-950">{corridorData.timeline}</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 text-xs text-amber-900 space-y-1">
                <strong className="font-bold">Eligibility Requirements: </strong>
                <span>{corridorData.reqs}</span>
              </div>

              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-normal">
                {corridorData.details}
              </p>

              <div className="pt-2">
                <Link
                  href="/check-eligibility"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-stone-950 text-white font-bold text-xs hover:bg-stone-800 transition-colors"
                >
                  Check {corridorData.country} Visa Eligibility
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 relative h-[340px] sm:h-[400px] rounded-2xl overflow-hidden border border-stone-200">
              <Image
                src={corridorData.image}
                alt={corridorData.country}
                fill
                className="object-cover"
              />
            </div>
          </motion.div>
        </Container>
      </section>

      {/* ─── 4. OLD BROKER FRAUD VS MUNTAJAR LEGAL AUDIT ─────────── */}
      <section className="py-20 bg-white border-y border-stone-200">
        <Container>
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100/70 border border-amber-200 text-amber-900 text-xs font-semibold uppercase tracking-wider">
              Legal Integrity
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-stone-950 tracking-tight">
              Why Unlicensed Agents Lead To 10-Year Embassy Bans
            </h2>
            <p className="text-stone-600 text-base sm:text-lg">
              Submitting forged financial statements or fake job offers results in catastrophic refusal letters. Muntajar audits your file for 100% compliance.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-stretch">
            {/* Old Way */}
            <div className="p-8 sm:p-10 rounded-3xl bg-[#FAF9F7] border border-stone-200 space-y-6 flex flex-col justify-between">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold uppercase tracking-wider mb-4">
                  Unlicensed Agency Scams
                </span>
                <h3 className="text-2xl font-bold text-stone-950 mb-4">&quot;Guaranteed Visa&quot; Claims & Fake Proofs</h3>
                <ul className="space-y-3.5 text-sm text-stone-600">
                  <li className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">✕</span>
                    <span><strong>Forged Financial Statements:</strong> Using fake bank certificates that cause 10-year embassy ban letters.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">✕</span>
                    <span><strong>Zero Mock Interview Prep:</strong> Applicants sent to embassy interviews completely unprepared for Q&A.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">✕</span>
                    <span><strong>Hidden Sub-Agent Surcharges:</strong> Opaque extra charges added without written receipts or contracts.</span>
                  </li>
                </ul>
              </div>
              <div className="pt-4 border-t border-stone-200 text-xs text-rose-600 font-medium">
                High risk of embassy refusal & permanent record blacklisting
              </div>
            </div>

            {/* Muntajar Direct Way */}
            <div className="p-8 sm:p-10 rounded-3xl bg-[#FAF9F7] border border-stone-200 space-y-6 flex flex-col justify-between">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-4">
                  Muntajar Legal Audit Engine
                </span>
                <h3 className="text-2xl font-bold text-stone-950 mb-4">100% Genuine, Audited & Verified</h3>
                <ul className="space-y-3.5 text-sm text-stone-700">
                  <li className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">✓</span>
                    <span><strong>Real Bank Seasoning Audit:</strong> Verification of genuine sponsor balances and tax filings.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">✓</span>
                    <span><strong>1-on-1 Embassy Mocks:</strong> Simulated interview practice using real officer question banks.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">✓</span>
                    <span><strong>0% Hidden Surcharges:</strong> Billed strictly at transparent government & official rates.</span>
                  </li>
                </ul>
              </div>
              <div className="pt-4 border-t border-stone-200 text-xs text-emerald-700 font-bold flex items-center justify-between">
                <span>99.4% Verified visa approval success</span>
                <CheckCircle2 className="w-4 h-4" />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ─── 5. FIVE PILLARS OF VISA AUDIT ───────────────────────── */}
      <section className="py-20 md:py-28">
        <Container>
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100/70 border border-amber-200 text-amber-900 text-xs font-semibold uppercase tracking-wider">
              Deliverables
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-stone-950 tracking-tight">
              Six Pillars of Visa File Clearance
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {featuresList.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <motion.div
                  key={feat.title}
                  {...fadeUp(idx * 0.08)}
                  className="p-8 rounded-3xl bg-white border border-stone-200 space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#FAF9F7] border border-stone-200 flex items-center justify-center text-amber-600 font-bold">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-stone-950">{feat.title}</h3>
                    <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-normal">{feat.description}</p>
                  </div>
                  <div className="pt-2 text-xs font-semibold text-stone-900 flex items-center gap-1">
                    Verified Standard <Check className="w-3.5 h-3.5 text-emerald-600" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ─── 6. VERIFIED VISA SUCCESS STORIES ────────────────────── */}
      <section className="py-20 bg-white border-y border-stone-200">
        <Container>
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100/70 border border-amber-200 text-amber-900 text-xs font-semibold uppercase tracking-wider">
              Approved Cases
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-stone-950 tracking-tight">
              Real Visa Approvals Cleared By Muntajar
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {visaStories.map((st, idx) => (
              <motion.div
                key={st.name}
                {...fadeUp(idx * 0.1)}
                className="p-7 rounded-3xl bg-[#FAF9F7] border border-stone-200 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <FlagImg code={st.code} name={st.destination} />
                      <span className="text-xs font-bold text-stone-900">{st.destination}</span>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 border border-emerald-200 text-[11px] font-bold text-emerald-800">
                      {st.timeline}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-stone-700 italic leading-relaxed pt-2">
                    &ldquo;{st.quote}&rdquo;
                  </p>
                </div>

                <div className="pt-4 border-t border-stone-200/80 space-y-0.5">
                  <h4 className="text-base font-bold text-stone-950">{st.name}</h4>
                  <p className="text-xs text-amber-700 font-semibold">{st.visaType}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* ─── 7. TRANSPARENT VISA AUDIT PACKAGES ──────────────────── */}
      <section className="py-20 md:py-28">
        <Container>
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100/70 border border-amber-200 text-amber-900 text-xs font-semibold uppercase tracking-wider">
              Transparent Packages
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-stone-950 tracking-tight">
              Simple Visa & File Audit Pricing
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 items-stretch mb-12">
            {pricingPlans.map((plan, idx) => (
              <motion.div
                key={plan.name}
                {...fadeUp(idx * 0.1)}
                className={`rounded-3xl p-8 border flex flex-col justify-between space-y-6 bg-white ${
                  plan.popular ? "border-amber-400 ring-1 ring-amber-400/50" : "border-stone-200"
                }`}
              >
                <div className="space-y-4">
                  <span className="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">
                    {plan.badge}
                  </span>
                  <h3 className="text-2xl font-bold text-stone-950">{plan.name}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-extrabold text-stone-950">{plan.price}</span>
                    <span className="text-xs text-stone-500">/ {plan.period}</span>
                  </div>
                  <p className="text-xs text-stone-600 leading-relaxed font-normal">{plan.description}</p>
                </div>

                <div className="pt-4 border-t border-stone-100 space-y-2.5 flex-1">
                  {plan.features.map((f) => (
                    <div key={f} className="flex items-center gap-2 text-xs font-semibold text-stone-800">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2">
                  <Link
                    href={plan.href}
                    className={`w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-medium text-sm transition-all ${
                      plan.popular
                        ? "bg-stone-950 text-white hover:bg-stone-800"
                        : "bg-[#FAF9F7] text-stone-950 border border-stone-200 hover:bg-stone-100"
                    }`}
                  >
                    <span>{plan.ctaText}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* ─── 8. CONSULTATION CALENDLY CARD ───────────────────────── */}
      <section className="py-16 bg-white border-t border-stone-200">
        <Container>
          <div className="p-8 sm:p-12 rounded-3xl bg-[#FAF9F7] border border-stone-200 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 border border-amber-200 text-amber-900 text-xs font-bold uppercase tracking-wider">
                <Calendar className="w-3.5 h-3.5 text-amber-600" />
                Book Free Consultation
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-stone-950">
                Talk 1-on-1 With A Senior Visa Audit Advisor.
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-normal">
                Schedule a free 30-minute visa file evaluation. We review your bank proof, sponsor documents, and embassy refusal risks — zero obligation, 100% honest advice.
              </p>
              <div className="space-y-2 pt-2">
                <div className="flex items-center gap-2 text-xs font-bold text-stone-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Free Bank Statement & Proof Seasoning Audit</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-stone-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Simulated Embassy Mock Interview Assessment</span>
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
