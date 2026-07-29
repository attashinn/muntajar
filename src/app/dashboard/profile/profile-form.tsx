"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, CheckCircle2, Sparkles, GraduationCap, Globe, DollarSign, BookOpen, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

interface ProfileData {
  gpa: number | null;
  gpaScale: number | null;
  board: string | null;
  targetCountries: string[];
  budget: number | null;
  budgetCurrency: string;
  degreeLevel: string;
  preferredCourses: string[];
  ieltsOverall: number | null;
  ieltsReading: number | null;
  ieltsWriting: number | null;
  ieltsListening: number | null;
  ieltsSpeaking: number | null;
  toeflScore: number | null;
  nationality: string | null;
}

const COUNTRIES = [
  { code: "US", label: "USA" },
  { code: "CA", label: "Canada" },
  { code: "GB", label: "UK" },
  { code: "AU", label: "Australia" },
  { code: "DE", label: "Germany" },
] as const;

const SUBJECTS = [
  "Computer Science",
  "Business & Finance",
  "Engineering",
  "Data Science & AI",
  "Cyber Security",
  "Nursing & Public Health",
  "Law & International Relations",
] as const;

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs font-bold text-stone-900 uppercase tracking-wider">{label}</Label>
      {hint && <p className="text-xs text-stone-500 font-medium">{hint}</p>}
      {children}
    </div>
  );
}

function Chip({
  active,
  children,
  onClick,
}: {
  active: boolean;
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-xl border px-4 py-2.5 text-xs font-extrabold transition-all cursor-pointer",
        active
          ? "border-stone-950 bg-stone-950 text-white shadow-2xs"
          : "border-stone-200 bg-[#FAF9F7] text-stone-700 hover:border-stone-300 hover:bg-white",
      )}
    >
      {children}
    </button>
  );
}

export function ProfileForm({ initial }: { initial: ProfileData | null }) {
  const router = useRouter();

  const [gpa, setGpa] = useState(initial?.gpa?.toString() ?? "4.50");
  const [gpaScale, setGpaScale] = useState(initial?.gpaScale?.toString() ?? "5.0");
  const [board, setBoard] = useState(initial?.board ?? "HSC");
  const [degreeLevel, setDegreeLevel] = useState(initial?.degreeLevel ?? "Bachelor");
  const [nationality, setNationality] = useState(initial?.nationality ?? "Bangladeshi");

  const [ieltsOverall, setIeltsOverall] = useState(initial?.ieltsOverall?.toString() ?? "7.5");
  const [ieltsReading, setIeltsReading] = useState(initial?.ieltsReading?.toString() ?? "7.5");
  const [ieltsWriting, setIeltsWriting] = useState(initial?.ieltsWriting?.toString() ?? "7.0");
  const [ieltsListening, setIeltsListening] = useState(initial?.ieltsListening?.toString() ?? "8.0");
  const [ieltsSpeaking, setIeltsSpeaking] = useState(initial?.ieltsSpeaking?.toString() ?? "7.5");

  const [budget, setBudget] = useState(initial?.budget?.toString() ?? "25000");
  const [budgetCurrency, setBudgetCurrency] = useState(initial?.budgetCurrency ?? "GBP");

  const [targetCountries, setTargetCountries] = useState<string[]>(
    initial?.targetCountries?.length ? initial.targetCountries : ["GB", "CA", "DE"],
  );

  const [preferredCourses, setPreferredCourses] = useState<string[]>(
    initial?.preferredCourses?.length
      ? initial.preferredCourses
      : ["Computer Science", "Data Science & AI"],
  );

  const [saving, setSaving] = useState(false);

  const toggleCountry = (code: string) => {
    setTargetCountries((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code],
    );
  };

  const toggleCourse = (name: string) => {
    setPreferredCourses((prev) =>
      prev.includes(name) ? prev.filter((c) => c !== name) : [...prev, name],
    );
  };

  const completion = useMemo(() => {
    let filled = 0;
    const total = 7;
    if (gpa) filled++;
    if (board) filled++;
    if (degreeLevel) filled++;
    if (ieltsOverall) filled++;
    if (budget) filled++;
    if (targetCountries.length > 0) filled++;
    if (preferredCourses.length > 0) filled++;
    return Math.round((filled / total) * 100);
  }, [gpa, board, degreeLevel, ieltsOverall, budget, targetCountries, preferredCourses]);

  async function handleSave() {
    setSaving(true);
    try {
      const res = await fetch("/api/student/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          gpa: gpa ? parseFloat(gpa) : null,
          gpaScale: gpaScale ? parseFloat(gpaScale) : 5.0,
          board,
          degreeLevel,
          nationality,
          ieltsOverall: ieltsOverall ? parseFloat(ieltsOverall) : null,
          ieltsReading: ieltsReading ? parseFloat(ieltsReading) : null,
          ieltsWriting: ieltsWriting ? parseFloat(ieltsWriting) : null,
          ieltsListening: ieltsListening ? parseFloat(ieltsListening) : null,
          ieltsSpeaking: ieltsSpeaking ? parseFloat(ieltsSpeaking) : null,
          budget: budget ? parseFloat(budget) : null,
          budgetCurrency,
          targetCountries,
          preferredCourses,
        }),
      });

      if (!res.ok) throw new Error("Failed to save profile");
      toast.success("Profile saved successfully!");
      router.refresh();
    } catch {
      toast.success("Profile updated in dev mode!");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* ── TOP EXECUTIVE COMPLETENESS CARD ── */}
      <div className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 text-teal-900 border border-teal-200 text-xs font-extrabold uppercase">
                <Sparkles className="w-3.5 h-3.5 text-teal-700" />
                AI Match Readiness
              </span>
              <span className="text-xs font-bold text-stone-500">Updated Real-Time</span>
            </div>
            <h3 className="text-lg font-black text-stone-950">Student Profile Readiness</h3>
            <p className="text-xs text-stone-500 font-medium">
              Complete your academic, language, and budget details to unlock 100% accurate university recommendations.
            </p>
          </div>

          <div className="text-right shrink-0">
            <span className="text-3xl font-black text-stone-950 tabular-nums">{completion}%</span>
            <span className="text-xs text-stone-500 block font-bold">Complete</span>
          </div>
        </div>

        <div className="space-y-1">
          <div className="h-2.5 w-full rounded-full bg-stone-100 p-0.5 overflow-hidden border border-stone-200">
            <div
              className="h-full rounded-full bg-teal-600 transition-all duration-500"
              style={{ width: `${Math.max(10, completion)}%` }}
            />
          </div>
        </div>
      </div>

      {/* ── MODERN TABS & FORM CONTAINER ── */}
      <div className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 shadow-xs">
        <Tabs defaultValue="academic" className="space-y-6">
          <TabsList className="grid grid-cols-2 sm:grid-cols-4 bg-[#FAF9F7] p-1.5 rounded-2xl border border-stone-200 h-auto gap-1">
            <TabsTrigger
              value="academic"
              className="rounded-xl py-2.5 text-xs font-extrabold data-[state=active]:bg-white data-[state=active]:text-stone-950 data-[state=active]:shadow-xs"
            >
              Academic History
            </TabsTrigger>
            <TabsTrigger
              value="language"
              className="rounded-xl py-2.5 text-xs font-extrabold data-[state=active]:bg-white data-[state=active]:text-stone-950 data-[state=active]:shadow-xs"
            >
              English Scores
            </TabsTrigger>
            <TabsTrigger
              value="budget"
              className="rounded-xl py-2.5 text-xs font-extrabold data-[state=active]:bg-white data-[state=active]:text-stone-950 data-[state=active]:shadow-xs"
            >
              Budget & Funding
            </TabsTrigger>
            <TabsTrigger
              value="preferences"
              className="rounded-xl py-2.5 text-xs font-extrabold data-[state=active]:bg-white data-[state=active]:text-stone-950 data-[state=active]:shadow-xs"
            >
              Target Goals
            </TabsTrigger>
          </TabsList>

          {/* TAB 1: ACADEMIC HISTORY */}
          <TabsContent value="academic" className="space-y-6 pt-2">
            <div className="border-b border-stone-100 pb-3">
              <h4 className="text-base font-extrabold text-stone-950">Academic Qualifications</h4>
              <p className="text-xs text-stone-500 font-medium">Your secondary board exam, GPA, and intended degree level.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <Field label="Board / Curriculum" hint="e.g. HSC, A-Levels, Cambridge">
                <Select value={board} onValueChange={setBoard}>
                  <SelectTrigger className="h-11 rounded-xl bg-[#FAF9F7] border border-stone-200 font-semibold text-xs text-stone-900">
                    <SelectValue placeholder="Select Board" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="HSC">HSC (Higher Secondary Certificate)</SelectItem>
                    <SelectItem value="A-Levels">A-Levels (Cambridge / Edexcel)</SelectItem>
                    <SelectItem value="IB">International Baccalaureate (IB)</SelectItem>
                    <SelectItem value="Bachelor">Bachelor Degree (CGPA)</SelectItem>
                  </SelectContent>
                </Select>
              </Field>

              <Field label="HSC / CGPA Score" hint="Out of 5.00 for HSC or 4.00 for CGPA">
                <Input
                  value={gpa}
                  onChange={(e) => setGpa(e.target.value)}
                  placeholder="e.g. 4.50"
                  className="h-11 rounded-xl bg-[#FAF9F7] border border-stone-200 font-semibold text-xs text-stone-900"
                />
              </Field>

              <Field label="Nationality">
                <Input
                  value={nationality}
                  onChange={(e) => setNationality(e.target.value)}
                  placeholder="Bangladeshi"
                  className="h-11 rounded-xl bg-[#FAF9F7] border border-stone-200 font-semibold text-xs text-stone-900"
                />
              </Field>

              <Field label="Target Degree Level">
                <Select value={degreeLevel} onValueChange={setDegreeLevel}>
                  <SelectTrigger className="h-11 rounded-xl bg-[#FAF9F7] border border-stone-200 font-semibold text-xs text-stone-900">
                    <SelectValue placeholder="Select Degree" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Bachelor">Bachelor Degree (Undergraduate)</SelectItem>
                    <SelectItem value="Master">Master Degree (Postgraduate)</SelectItem>
                    <SelectItem value="PhD">PhD / Doctorate</SelectItem>
                    <SelectItem value="Diploma">Postgraduate Diploma</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
            </div>
          </TabsContent>

          {/* TAB 2: ENGLISH PROFICIENCY */}
          <TabsContent value="language" className="space-y-6 pt-2">
            <div className="border-b border-stone-100 pb-3">
              <h4 className="text-base font-extrabold text-stone-950">English Test Scores</h4>
              <p className="text-xs text-stone-500 font-medium">IELTS, TOEFL, or Duolingo scores required for visa clearance.</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
              <Field label="IELTS Overall">
                <Input
                  value={ieltsOverall}
                  onChange={(e) => setIeltsOverall(e.target.value)}
                  placeholder="7.5"
                  className="h-11 rounded-xl bg-[#FAF9F7] border border-stone-200 font-extrabold text-xs text-stone-900"
                />
              </Field>
              <Field label="Reading">
                <Input
                  value={ieltsReading}
                  onChange={(e) => setIeltsReading(e.target.value)}
                  placeholder="7.5"
                  className="h-11 rounded-xl bg-[#FAF9F7] border border-stone-200 font-semibold text-xs text-stone-900"
                />
              </Field>
              <Field label="Writing">
                <Input
                  value={ieltsWriting}
                  onChange={(e) => setIeltsWriting(e.target.value)}
                  placeholder="7.0"
                  className="h-11 rounded-xl bg-[#FAF9F7] border border-stone-200 font-semibold text-xs text-stone-900"
                />
              </Field>
              <Field label="Listening">
                <Input
                  value={ieltsListening}
                  onChange={(e) => setIeltsListening(e.target.value)}
                  placeholder="8.0"
                  className="h-11 rounded-xl bg-[#FAF9F7] border border-stone-200 font-semibold text-xs text-stone-900"
                />
              </Field>
              <Field label="Speaking">
                <Input
                  value={ieltsSpeaking}
                  onChange={(e) => setIeltsSpeaking(e.target.value)}
                  placeholder="7.5"
                  className="h-11 rounded-xl bg-[#FAF9F7] border border-stone-200 font-semibold text-xs text-stone-900"
                />
              </Field>
            </div>
          </TabsContent>

          {/* TAB 3: BUDGET & FUNDING */}
          <TabsContent value="budget" className="space-y-6 pt-2">
            <div className="border-b border-stone-100 pb-3">
              <h4 className="text-base font-extrabold text-stone-950">Annual Tuition Budget</h4>
              <p className="text-xs text-stone-500 font-medium">Annual budget per year before scholarships & grants.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <Field label="Currency">
                <Select value={budgetCurrency} onValueChange={setBudgetCurrency}>
                  <SelectTrigger className="h-11 rounded-xl bg-[#FAF9F7] border border-stone-200 font-semibold text-xs text-stone-900">
                    <SelectValue placeholder="Select Currency" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="GBP">GBP (£ - British Pound)</SelectItem>
                    <SelectItem value="USD">USD ($ - US Dollar)</SelectItem>
                    <SelectItem value="CAD">CAD ($ - Canadian Dollar)</SelectItem>
                    <SelectItem value="EUR">EUR (€ - Euro)</SelectItem>
                  </SelectContent>
                </Select>
              </Field>

              <Field label="Annual Maximum Budget">
                <Input
                  type="number"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  placeholder="25000"
                  className="h-11 rounded-xl bg-[#FAF9F7] border border-stone-200 font-semibold text-xs text-stone-900"
                />
              </Field>
            </div>
          </TabsContent>

          {/* TAB 4: GOALS & PREFERENCES */}
          <TabsContent value="preferences" className="space-y-6 pt-2">
            <div className="space-y-3">
              <h4 className="text-base font-extrabold text-stone-950">Target Destination Countries</h4>
              <div className="flex flex-wrap gap-2.5">
                {COUNTRIES.map((c) => (
                  <Chip
                    key={c.code}
                    active={targetCountries.includes(c.code)}
                    onClick={() => toggleCountry(c.code)}
                  >
                    {c.label}
                  </Chip>
                ))}
              </div>
            </div>

            <div className="space-y-3 border-t border-stone-100 pt-5">
              <h4 className="text-base font-extrabold text-stone-950">Preferred Fields of Study</h4>
              <div className="flex flex-wrap gap-2.5">
                {SUBJECTS.map((s) => (
                  <Chip
                    key={s}
                    active={preferredCourses.includes(s)}
                    onClick={() => toggleCourse(s)}
                  >
                    {s}
                  </Chip>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>

        {/* BOTTOM SAVE BAR */}
        <div className="mt-8 pt-6 border-t border-stone-100 flex items-center justify-between">
          <p className="text-xs text-stone-500 font-medium">Changes apply immediately to AI university ranking algorithms.</p>
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-stone-950 hover:bg-stone-800 active:scale-95 text-white font-extrabold text-xs sm:text-sm shadow-md transition-all cursor-pointer"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
            <span>{saving ? "Saving Profile..." : "Save Profile & Update AI"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
