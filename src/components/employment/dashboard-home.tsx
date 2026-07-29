"use client";

import * as React from "react";
import Link from "next/link";
import {
  ECard,
  ESection,
  EBadge,
  EProgress,
  EScoreDial,
  EStatCard,
  ETaskItem,
  EJourneyStepper,
  EEmptyState,
  EButton,
} from "@/components/employment/employment-ds";
import { HIRING_JOBS_CATALOG } from "@/lib/employment/hiring-jobs-catalog";
import type { WorkerAnalysisResult } from "@/lib/employment/analysis.types";
import {
  ArrowRight,
  Sparkles,
  FolderLock,
  Briefcase,
  FileText,
  Clock,
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  Building2,
  Calendar,
  User,
  Shield,
} from "lucide-react";

interface DashboardHomeProps {
  candidateName?: string;
  profileCompletion?: number;
  workflowStep?: number;
  documentsUploaded?: number;
  documentsTotal?: number;
  applicationsCount?: number;
  analysis?: WorkerAnalysisResult | null;
  pendingTasks?: Array<{
    id: string;
    title: string;
    description: string;
    priority: "high" | "medium" | "low";
    href: string;
    completed?: boolean;
  }>;
}

const JOURNEY_STEPS_META = [
  { number: 1, title: "Profile", status: "completed" as const, href: "/work/employment/profile" },
  { number: 2, title: "Documents", status: "completed" as const, href: "/work/employment/documents" },
  { number: 3, title: "AI Screen", status: "active" as const, href: "/work/employment/analysis" },
  { number: 4, title: "AI Report", status: "pending" as const, href: "/work/employment/analysis" },
  { number: 5, title: "Skills", status: "pending" as const, href: "/work/employment/skills" },
  { number: 6, title: "Job Match", status: "pending" as const, href: "/work/employment/jobs" },
  { number: 7, title: "Resume", status: "pending" as const, href: "/work/employment/builder" },
  { number: 8, title: "Apply", status: "pending" as const, href: "/work/employment/review" },
  { number: 9, title: "Track", status: "pending" as const, href: "/work/employment/tracker" },
];

const DEFAULT_TASKS = [
  {
    id: "1",
    title: "Upload GAMCA Medical Clearance",
    description: "Required before visa submission. Upload a valid medical certificate.",
    priority: "high" as const,
    href: "/work/employment/documents",
  },
  {
    id: "2",
    title: "Run AI Profile Analysis",
    description: "Your profile is ready. Start AI screening to get your employability score.",
    priority: "high" as const,
    href: "/work/employment/analysis",
  },
  {
    id: "3",
    title: "Add 2 more work experience entries",
    description: "More verified experience improves your match score significantly.",
    priority: "medium" as const,
    href: "/work/employment/experience",
  },
  {
    id: "4",
    title: "Add language certificates",
    description: "IELTS/TOEFL certificates increase eligibility for Middle East employers.",
    priority: "medium" as const,
    href: "/work/employment/languages",
  },
];

const TOP_JOBS = HIRING_JOBS_CATALOG.slice(0, 3);

const APPLICATION_TIMELINE = [
  { company: "Qatar Airways Catering", title: "Chef de Partie", status: "Under Review", date: "July 22, 2026", color: "amber" },
  { company: "Marriott Doha", title: "Sr. Chef de Partie", status: "Applied", date: "July 18, 2026", color: "stone" },
  { company: "Four Seasons Riyadh", title: "Chef de Partie", status: "Saved", date: "July 15, 2026", color: "stone" },
];

export function EmploymentDashboardHome({
  candidateName = "Mahmudul",
  profileCompletion = 74,
  workflowStep = 3,
  documentsUploaded = 4,
  documentsTotal = 8,
  applicationsCount = 2,
  analysis = null,
  pendingTasks = DEFAULT_TASKS,
}: DashboardHomeProps) {
  const readinessScore = analysis?.profileReadinessScore ?? Math.round((profileCompletion * 0.6) + (documentsUploaded / documentsTotal * 40));
  const matchedJobs = HIRING_JOBS_CATALOG.length;
  const completedSteps = workflowStep - 1;

  // Derive step statuses from workflowStep
  const journeySteps = JOURNEY_STEPS_META.map((s) => ({
    ...s,
    status: (
      s.number < workflowStep ? "completed" :
      s.number === workflowStep ? "active" :
      "pending"
    ) as "completed" | "active" | "pending" | "locked",
  }));

  // Blocker detection
  const blockers = pendingTasks.filter((t) => t.priority === "high" && !t.completed);

  return (
    <div className="space-y-8">

      {/* ── 1. GREETING ───────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <EBadge tone="amber" dot>Active Candidate</EBadge>
            <EBadge tone="neutral">{matchedJobs} Jobs Available</EBadge>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-stone-950">
            Welcome back, {candidateName}
          </h1>
          <p className="text-sm text-stone-500 mt-1 leading-relaxed">
            You&apos;re on Step {workflowStep} of 9 — {completedSteps} step{completedSteps !== 1 ? "s" : ""} completed. Here&apos;s what needs your attention today.
          </p>
        </div>
        <Link href="/work/employment/analysis">
          <EButton variant="primary" icon={Sparkles} className="shrink-0">
            Run AI Analysis
          </EButton>
        </Link>
      </div>

      {/* ── 2. BLOCKER ALERT ──────────────────────────────────────── */}
      {blockers.length > 0 && (
        <div className="flex items-start gap-3 p-4 rounded-xl bg-amber-50 border border-amber-200">
          <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-amber-900">
              {blockers.length} item{blockers.length > 1 ? "s" : ""} blocking your progress
            </p>
            <ul className="mt-1 space-y-0.5">
              {blockers.slice(0, 2).map((b) => (
                <li key={b.id} className="text-xs text-amber-800">
                  • <Link href={b.href} className="hover:underline font-medium">{b.title}</Link>
                </li>
              ))}
            </ul>
          </div>
          <Link href="/work/employment/documents">
            <EBadge tone="amber">Fix Now</EBadge>
          </Link>
        </div>
      )}

      {/* ── 3. JOURNEY STEPPER ────────────────────────────────────── */}
      <ECard className="overflow-hidden">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-sm font-bold text-stone-900">Your Journey</h2>
            <p className="text-xs text-stone-500 mt-0.5">Step {workflowStep} of 9 — {completedSteps} complete</p>
          </div>
          <EProgress value={(completedSteps / 9) * 100} showPct size="sm" className="w-28" />
        </div>
        <EJourneyStepper steps={journeySteps} />
      </ECard>

      {/* ── 4. STAT WIDGETS ───────────────────────────────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <EStatCard
          label="Placement Readiness"
          value={`${readinessScore}%`}
          sub="Based on profile + docs"
          icon={Shield}
          tone={readinessScore >= 75 ? "success" : readinessScore >= 50 ? "amber" : "warning"}
        />
        <EStatCard
          label="Matched Jobs"
          value={matchedJobs}
          sub="Qatar · KSA · UAE · Kuwait"
          icon={Briefcase}
          tone="amber"
        />
        <EStatCard
          label="Documents"
          value={`${documentsUploaded}/${documentsTotal}`}
          sub={documentsUploaded === documentsTotal ? "All uploaded ✓" : `${documentsTotal - documentsUploaded} missing`}
          icon={FolderLock}
          tone={documentsUploaded === documentsTotal ? "success" : "warning"}
        />
        <EStatCard
          label="Applications"
          value={applicationsCount}
          sub="2 under review"
          icon={FileText}
          tone="amber"
        />
      </div>

      {/* ── 5. MAIN CONTENT GRID ──────────────────────────────────── */}
      <div className="grid lg:grid-cols-3 gap-6">

        {/* Left column (2/3 width) */}
        <div className="lg:col-span-2 space-y-6">

          {/* Priority Tasks */}
          <ESection
            label="Today's Priority Tasks"
            description="Complete these to advance your journey."
            action={
              <Link href="/work/employment/profile" className="text-xs font-semibold text-stone-500 hover:text-stone-900 flex items-center gap-1 transition-colors">
                View all <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            }
          >
            <div className="space-y-2">
              {pendingTasks.slice(0, 4).map((task) => (
                <ETaskItem key={task.id} {...task} />
              ))}
            </div>
          </ESection>

          {/* Recommended Jobs */}
          <ESection
            label="Top Job Matches"
            description="Direct employer openings matched to your profile."
            action={
              <Link href="/work/employment/jobs">
                <EButton variant="ghost" size="sm" iconRight={ArrowRight}>View all {matchedJobs}</EButton>
              </Link>
            }
          >
            <div className="space-y-3">
              {TOP_JOBS.map((job) => (
                <ECard key={job.id} hoverable className="!p-4">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-stone-100 flex items-center justify-center text-stone-500 shrink-0 font-bold text-sm">
                      {job.company.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-[11px] font-bold text-stone-400 uppercase tracking-widest">{job.id} · {job.industry}</p>
                          <h3 className="text-sm font-bold text-stone-900 mt-0.5">{job.title}</h3>
                          <p className="text-xs text-stone-500 flex items-center gap-1 mt-0.5">
                            <Building2 className="w-3 h-3" />
                            {job.company} · {job.city}, {job.country}
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <EBadge tone="success">{job.salary}</EBadge>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 mt-3">
                        <Link href={`/work/employment/jobs?apply=${job.id}`}>
                          <EButton variant="primary" size="sm">Apply Now</EButton>
                        </Link>
                        <EButton variant="secondary" size="sm">Save</EButton>
                        <div className="ml-auto flex items-center gap-1 text-xs text-emerald-700 font-semibold">
                          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          92% match
                        </div>
                      </div>
                    </div>
                  </div>
                </ECard>
              ))}
            </div>
          </ESection>

        </div>

        {/* Right column (1/3 width) */}
        <div className="space-y-5">

          {/* Placement Readiness Dial */}
          <ECard className="flex flex-col items-center py-8 space-y-4">
            <EScoreDial value={readinessScore} size="lg" label="Placement Readiness" />
            <div className="w-full space-y-2 px-2">
              <EProgress value={profileCompletion} label="Profile" size="sm" />
              <EProgress value={(documentsUploaded / documentsTotal) * 100} label="Documents" size="sm" />
              <EProgress value={analysis ? 100 : 0} label="AI Analysis" size="sm" tone={analysis ? "emerald" : "stone"} />
            </div>
            {!analysis && (
              <Link href="/work/employment/analysis" className="w-full">
                <EButton variant="secondary" size="sm" icon={Sparkles} className="w-full justify-center">
                  Run AI Screening
                </EButton>
              </Link>
            )}
          </ECard>

          {/* Recent Applications */}
          <ECard>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-stone-900">Recent Applications</h3>
              <Link href="/work/employment/tracker" className="text-xs text-stone-400 hover:text-stone-700 font-semibold">
                Track all
              </Link>
            </div>
            <div className="space-y-3">
              {APPLICATION_TIMELINE.map((app, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-full bg-stone-100 flex items-center justify-center text-xs font-bold text-stone-500 shrink-0">
                    {app.company.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-stone-900 leading-snug">{app.title}</p>
                    <p className="text-[10px] text-stone-400 mt-0.5">{app.company}</p>
                  </div>
                  <EBadge
                    tone={app.status === "Under Review" ? "amber" : app.status === "Applied" ? "success" : "neutral"}
                    className="text-[10px] shrink-0"
                  >
                    {app.status}
                  </EBadge>
                </div>
              ))}
            </div>
          </ECard>

          {/* Advisor */}
          <ECard accent className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-stone-900 flex items-center justify-center text-white text-xs font-bold">A</div>
              <div>
                <p className="text-xs font-bold text-stone-900">Dr. Ariful Hasan</p>
                <p className="text-[10px] text-stone-400">Career Advisor · Assigned</p>
              </div>
              <EBadge tone="success" dot className="ml-auto">Online</EBadge>
            </div>
            <Link href="/work/employment/advisor">
              <EButton variant="secondary" size="sm" icon={User} className="w-full justify-center">
                Message Advisor
              </EButton>
            </Link>
          </ECard>

        </div>
      </div>

    </div>
  );
}
