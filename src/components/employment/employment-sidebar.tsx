"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { JOURNEY_STEPS, employmentNavItems } from "@/lib/employment/nav";
import { X, CheckCircle2, Sparkles, ChevronRight } from "lucide-react";
import { EProgress } from "./employment-ds";

interface EmploymentSidebarProps {
  open?: boolean;
  onClose?: () => void;
  profileComplete?: boolean;
  profileCompletion?: number;
  workflowStep?: number;
}

const NAV_GROUPS = [
  {
    label: "Journey",
    items: employmentNavItems.filter((i) => i.href === "/work/employment" || i.step !== undefined),
  },
  {
    label: "Tools",
    items: employmentNavItems.filter(
      (i) =>
        !i.step &&
        i.href !== "/work/employment" &&
        [
          "/work/employment/education",
          "/work/employment/experience",
          "/work/employment/languages",
          "/work/employment/advisor",
          "/work/employment/cover-letter",
          "/work/employment/payment",
          "/work/employment/confirmation",
          "/work/employment/submission",
          "/work/employment/receipt",
        ].includes(i.href),
    ),
  },
];

export function EmploymentSidebar({
  open,
  onClose,
  profileComplete = false,
  profileCompletion = 0,
  workflowStep = 1,
}: EmploymentSidebarProps) {
  const pathname = usePathname();

  // Determine which journey steps are complete/active/pending
  const stepStatuses = JOURNEY_STEPS.map((s) => {
    if ((s.step ?? 0) < workflowStep) return "completed";
    if ((s.step ?? 0) === workflowStep) return "active";
    return "pending";
  });

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/20 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex h-svh w-[268px] shrink-0 flex-col bg-white border-r border-stone-200 transition-transform duration-200 lg:static lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        {/* Logo */}
        <div className="flex h-14 shrink-0 items-center justify-between border-b border-stone-100 px-5">
          <Link href="/work/employment" className="flex items-center gap-2.5">
            <Image
              src="/images/logo.png"
              alt="Muntajar"
              width={26}
              height={26}
              className="rounded"
            />
            <span className="text-[15px] font-bold text-stone-900 tracking-tight">Muntajar</span>
          </Link>
          <button
            type="button"
            className="rounded-lg p-1.5 text-stone-400 hover:text-stone-600 hover:bg-stone-100 lg:hidden transition-colors"
            onClick={onClose}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Profile readiness mini-bar */}
        <div className="mx-4 mt-4 p-3.5 rounded-xl bg-stone-50 border border-stone-200 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-widest text-stone-400">
              Placement Readiness
            </span>
            <span className="text-xs font-bold text-stone-700 tabular-nums">
              {Math.round(profileCompletion)}%
            </span>
          </div>
          <EProgress value={profileCompletion} showPct={false} size="sm" />
          <div className="flex items-center gap-1.5">
            <div className="flex items-center gap-0.5">
              {JOURNEY_STEPS.map((s, i) => (
                <div
                  key={s.step}
                  className={cn(
                    "w-1.5 h-1.5 rounded-full",
                    stepStatuses[i] === "completed"
                      ? "bg-emerald-500"
                      : stepStatuses[i] === "active"
                        ? "bg-amber-500"
                        : "bg-stone-200",
                  )}
                />
              ))}
            </div>
            <span className="text-[10px] text-stone-400 font-medium">
              Step {workflowStep} of {JOURNEY_STEPS.length}
            </span>
          </div>
        </div>

        {/* Profile incomplete banner */}
        {!profileComplete && (
          <div className="mx-4 mt-3 p-3.5 rounded-xl bg-amber-50 border border-amber-200">
            <p className="text-xs font-bold text-amber-900">Complete your profile</p>
            <Link
              href="/work/employment/profile"
              onClick={onClose}
              className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-amber-700 hover:underline"
            >
              Continue setup <ChevronRight className="w-3 h-3" />
            </Link>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
          {/* Overview */}
          <NavLink
            href="/work/employment"
            pathname={pathname}
            onClick={onClose}
            label="Overview"
            Icon={employmentNavItems[0].icon}
            exact
          />

          {/* Journey steps */}
          <div>
            <p className="mb-2 px-2.5 text-[10px] font-bold uppercase tracking-widest text-stone-400">
              Your Journey
            </p>
            <div className="space-y-0.5">
              {JOURNEY_STEPS.map((step, i) => {
                const status = stepStatuses[i];
                const isActive = pathname.startsWith(step.href) && step.href !== "/work/employment";
                return (
                  <Link
                    key={step.step}
                    href={step.href}
                    prefetch={false}
                    onClick={onClose}
                    className={cn(
                      "flex items-center gap-3 rounded-xl px-2.5 py-2.5 transition-colors group",
                      isActive
                        ? "bg-stone-100 text-stone-900"
                        : "text-stone-600 hover:bg-stone-50 hover:text-stone-900",
                    )}
                  >
                    {/* Step number/check */}
                    <div
                      className={cn(
                        "w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold border shrink-0",
                        status === "completed" && "border-emerald-300 bg-emerald-50 text-emerald-700",
                        status === "active" && "border-amber-300 bg-amber-50 text-amber-800",
                        status === "pending" && "border-stone-200 bg-white text-stone-400",
                      )}
                    >
                      {status === "completed" ? <CheckCircle2 className="w-3.5 h-3.5" /> : step.step}
                    </div>
                    <span className="text-[13px] font-semibold leading-tight flex-1">{step.title}</span>
                    {status === "active" && (
                      <div className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Tools */}
          <div>
            <p className="mb-2 px-2.5 text-[10px] font-bold uppercase tracking-widest text-stone-400">
              Tools
            </p>
            <div className="space-y-0.5">
              {NAV_GROUPS[1].items.map((item) => (
                <NavLink
                  key={item.href}
                  href={item.href}
                  pathname={pathname}
                  onClick={onClose}
                  label={item.title}
                  Icon={item.icon}
                />
              ))}
            </div>
          </div>
        </nav>

        {/* Bottom: AI Analysis prompt if not done */}
        <div className="p-4 border-t border-stone-100">
          <Link
            href="/work/employment/analysis"
            onClick={onClose}
            className="flex items-center gap-2.5 p-3 rounded-xl bg-amber-50 border border-amber-200 hover:bg-amber-100 transition-colors group"
          >
            <div className="w-7 h-7 rounded-lg bg-amber-100 flex items-center justify-center shrink-0">
              <Sparkles className="w-3.5 h-3.5 text-amber-700" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-amber-900">AI Profile Analysis</p>
              <p className="text-[10px] text-amber-700">Run screening engine</p>
            </div>
            <ChevronRight className="w-3.5 h-3.5 text-amber-400 group-hover:text-amber-700 transition-colors" />
          </Link>
        </div>
      </aside>
    </>
  );
}

function NavLink({
  href,
  pathname,
  onClick,
  label,
  Icon,
  exact,
}: {
  href: string;
  pathname: string;
  onClick?: () => void;
  label: string;
  Icon: React.ElementType;
  exact?: boolean;
}) {
  const active = exact ? pathname === href : pathname.startsWith(href);
  return (
    <Link
      href={href}
      prefetch={false}
      onClick={onClick}
      className={cn(
        "flex items-center gap-3 rounded-xl px-2.5 py-2.5 transition-colors",
        active
          ? "bg-stone-100 text-stone-900"
          : "text-stone-600 hover:bg-stone-50 hover:text-stone-900",
      )}
    >
      <Icon
        className={cn("h-4 w-4 shrink-0", active ? "text-stone-800" : "text-stone-400")}
        strokeWidth={1.75}
      />
      <span className="text-[13px] font-semibold">{label}</span>
    </Link>
  );
}
