"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  GraduationCap,
  Award,
  BookOpen,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  TrendingUp,
  Globe,
  FileText,
  Building2,
  Clock,
  ChevronRight,
  Zap,
  RefreshCw,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface MatchProgram {
  id: string;
  university: string;
  country: string;
  flag: string;
  program: string;
  scholarship: string;
  matchScore: number;
  deadline: string;
  tuition: string;
  badge: string;
}

const DEFAULT_MATCHES: MatchProgram[] = [
  {
    id: "oxford",
    university: "University of Oxford",
    country: "United Kingdom",
    flag: "🇬🇧",
    program: "MSc Computer Science & AI",
    scholarship: "Clarendon Full Scholarship (£24,500/yr)",
    matchScore: 96,
    deadline: "Jan 20, 2027",
    tuition: "Full Grant",
    badge: "Top Match",
  },
  {
    id: "tum",
    university: "Technical University of Munich (TUM)",
    country: "Germany",
    flag: "🇩🇪",
    program: "M.Sc. Data Engineering & Analytics",
    scholarship: "Bavarian Public Merit Grant (Tuition-Free)",
    matchScore: 94,
    deadline: "May 31, 2027",
    tuition: "€0 Tuition",
    badge: "Tuition Free",
  },
  {
    id: "utoronto",
    university: "University of Toronto",
    country: "Canada",
    flag: "🇨🇦",
    program: "Master of Applied Computing (MAC)",
    scholarship: "CAD $18,000 Applied Research Fellowship",
    matchScore: 91,
    deadline: "Feb 15, 2027",
    tuition: "Partial Award",
    badge: "STEM Pathway",
  },
  {
    id: "imperial",
    university: "Imperial College London",
    country: "United Kingdom",
    flag: "🇬🇧",
    program: "MSc AI & Machine Learning",
    scholarship: "DeepMind AI Excellence Scholarship",
    matchScore: 89,
    deadline: "Mar 01, 2027",
    tuition: "£15,000 Bursary",
    badge: "AI Preferred",
  },
];

export function StudentDashboardClient({
  userName = "Demo Student",
}: {
  userName?: string;
}) {
  const [matches, setMatches] = useState<MatchProgram[]>(DEFAULT_MATCHES);
  const [isMatching, setIsMatching] = useState(false);
  const [matchedSuccess, setMatchedSuccess] = useState(false);

  const handleRunAiMatcher = () => {
    setIsMatching(true);
    setMatchedSuccess(false);
    setTimeout(() => {
      setIsMatching(false);
      setMatchedSuccess(true);
    }, 1200);
  };

  return (
    <div className="space-y-8">
      {/* ── TOP HERO BANNER ── */}
      <div className="rounded-3xl border border-stone-200 bg-white p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-200 text-xs font-extrabold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-amber-700" />
                AI Scholar Engine Active
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold">
                94% Admission Ready
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-stone-950 tracking-tight">
              Hello, {userName} 👋
            </h1>
            <p className="text-stone-600 text-sm sm:text-base font-medium max-w-2xl">
              Your study abroad profile is evaluated against 150+ international partner universities and real-time scholarship grants.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleRunAiMatcher}
              disabled={isMatching}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-amber-500 hover:bg-amber-600 active:scale-95 text-white font-extrabold text-xs sm:text-sm shadow-md transition-all cursor-pointer border border-amber-400"
            >
              <Sparkles className={cn("w-4 h-4 text-amber-100", isMatching && "animate-spin")} />
              <span>{isMatching ? "AI Matching..." : "Run AI University Matcher"}</span>
            </button>

            <Link
              href="/get-started"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-stone-950 hover:bg-stone-800 text-white font-extrabold text-xs sm:text-sm transition-all cursor-pointer"
            >
              <span>Edit Scholar Bio</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Live Matching Notification */}
        {matchedSuccess && (
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-950 flex items-center justify-between text-xs font-bold animate-in fade-in">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>AI Match Engine refreshed: 4 High-Probability University Scholarships identified for your profile!</span>
            </div>
            <button onClick={() => setMatchedSuccess(false)} className="text-emerald-700 hover:underline text-[11px]">
              Dismiss
            </button>
          </div>
        )}

        {/* ── METRICS GRID ── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-2 border-t border-stone-100">
          <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200/80 space-y-1">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-stone-400 block">AI Eligibility Score</span>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-black text-stone-950">94%</span>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">Excellent</span>
            </div>
            <p className="text-[11px] text-stone-500 font-medium">Qualified for UK, EU & North America</p>
          </div>

          <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200/80 space-y-1">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-stone-400 block">Scholarship Matches</span>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-black text-stone-950">4</span>
              <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">Grants Ready</span>
            </div>
            <p className="text-[11px] text-stone-500 font-medium">Up to £24,500 annual funding</p>
          </div>

          <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200/80 space-y-1">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-stone-400 block">Active Applications</span>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-black text-stone-950">2</span>
              <span className="text-xs font-bold text-sky-700 bg-sky-50 px-2 py-0.5 rounded-full border border-sky-200">In Review</span>
            </div>
            <p className="text-[11px] text-stone-500 font-medium">Oxford & TUM Portals</p>
          </div>

          <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200/80 space-y-1">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-stone-400 block">Verified Documents</span>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-black text-stone-950">5 / 5</span>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">Verified</span>
            </div>
            <p className="text-[11px] text-stone-500 font-medium">Transcripts & Passport Verified</p>
          </div>
        </div>
      </div>

      {/* ── MAIN CONTENT TWO COLUMN GRID ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN (8 COLS): AI UNIVERSITY MATCHES & APPLICATIONS */}
        <div className="lg:col-span-8 space-y-8">
          {/* AI University Matcher Card */}
          <div className="rounded-3xl border border-stone-200 bg-white p-6 sm:p-7 shadow-xs space-y-5">
            <div className="flex items-center justify-between border-b border-stone-100 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-black text-stone-950 tracking-tight">AI Recommended Universities</h2>
                  <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[10px] font-extrabold uppercase border border-amber-200">
                    4 High Probability
                  </span>
                </div>
                <p className="text-xs text-stone-500 font-medium mt-0.5">
                  Matched against your GPA, research background, IELTS score, and tuition budget.
                </p>
              </div>

              <button
                type="button"
                onClick={handleRunAiMatcher}
                className="text-xs font-extrabold text-amber-700 hover:text-amber-800 flex items-center gap-1 cursor-pointer"
              >
                <RefreshCw className={cn("w-3.5 h-3.5", isMatching && "animate-spin")} />
                <span>Refresh AI</span>
              </button>
            </div>

            {/* University Cards Grid */}
            <div className="space-y-4">
              {matches.map((item) => (
                <div
                  key={item.id}
                  className="p-5 rounded-2xl border border-stone-200/90 bg-[#FAF9F7] hover:bg-white hover:border-stone-300 transition-all space-y-3 group"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-white border border-stone-200 flex items-center justify-center text-xl shrink-0 shadow-2xs">
                        {item.flag}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-base font-extrabold text-stone-950 group-hover:text-amber-700 transition-colors">
                            {item.university}
                          </h3>
                          <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 text-[10px] font-extrabold border border-emerald-200">
                            {item.matchScore}% Match
                          </span>
                        </div>
                        <p className="text-xs font-bold text-stone-700 mt-0.5">{item.program}</p>
                        <p className="text-[11px] text-stone-500 font-medium">{item.country} • Deadline: {item.deadline}</p>
                      </div>
                    </div>

                    <div className="sm:text-right shrink-0">
                      <span className="inline-block px-3 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200 text-xs font-extrabold">
                        {item.scholarship}
                      </span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-stone-200/60 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-4 text-stone-500 font-medium">
                      <span>🎓 Tuition: <strong className="text-stone-900">{item.tuition}</strong></span>
                      <span>⚡ Status: <strong className="text-emerald-700">Open for Intake</strong></span>
                    </div>
                    <Link
                      href="/dashboard/recommendations"
                      className="font-extrabold text-stone-950 hover:text-amber-700 flex items-center gap-1 text-xs"
                    >
                      <span>Start Application</span>
                      <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN (4 COLS): AI SOP AUDITOR & VISA RADAR */}
        <div className="lg:col-span-4 space-y-6">
          {/* AI SOP Evaluator Card */}
          <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-sky-100 text-sky-800 flex items-center justify-center font-bold">
                  <BookOpen className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-extrabold text-stone-950">AI SOP & Essay Evaluator</h3>
              </div>
              <span className="text-xs font-black text-sky-800 bg-sky-50 px-2.5 py-0.5 rounded-full border border-sky-200">
                88% Score
              </span>
            </div>

            <p className="text-xs text-stone-600 leading-relaxed font-medium">
              Your Statement of Purpose has been audited by Muntajar's AI Admissions Engine.
            </p>

            <div className="space-y-2 text-xs">
              <div className="p-3 rounded-2xl bg-stone-50 border border-stone-200 space-y-1">
                <div className="flex justify-between font-bold text-stone-900">
                  <span>Academic Intent & Clarity</span>
                  <span className="text-emerald-700">92/100</span>
                </div>
                <div className="h-1.5 w-full bg-stone-200 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-600 rounded-full" style={{ width: "92%" }} />
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-stone-50 border border-stone-200 space-y-1">
                <div className="flex justify-between font-bold text-stone-900">
                  <span>Research Project Deliverables</span>
                  <span className="text-amber-700">84/100</span>
                </div>
                <div className="h-1.5 w-full bg-stone-200 rounded-full overflow-hidden">
                  <div className="h-full bg-amber-500 rounded-full" style={{ width: "84%" }} />
                </div>
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 text-amber-950 text-xs font-semibold space-y-1">
              <div className="flex items-center gap-1.5 font-extrabold text-amber-900">
                <Zap className="w-3.5 h-3.5 text-amber-700" />
                <span>AI Recommendation</span>
              </div>
              <p className="text-[11px] text-amber-900 leading-snug">
                Elaborate on your final-year undergraduate thesis outcomes to increase Oxford & TUM acceptance odds by 35%.
              </p>
            </div>
          </div>

          {/* AI Visa & CAS Clearance Radar Card */}
          <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-extrabold text-stone-950">Visa & CAS Readiness Radar</h3>
              </div>
              <span className="text-xs font-black text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                Verified
              </span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-stone-50 border border-stone-200 font-bold text-stone-900">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Passport Validity (2029)</span>
                </div>
                <span className="text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">Passed</span>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-xl bg-stone-50 border border-stone-200 font-bold text-stone-900">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>IELTS 7.5 Overall Certificate</span>
                </div>
                <span className="text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">Passed</span>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-xl bg-stone-50 border border-stone-200 font-bold text-stone-900">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-amber-600" />
                  <span>Sponsor Bank Solvency Audit</span>
                </div>
                <span className="text-[10px] text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full">In Progress</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
