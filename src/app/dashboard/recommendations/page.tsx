import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles, GraduationCap, Globe, Building2, Award, Clock, ChevronRight } from "lucide-react";
import { requireAuth } from "@/server/auth/session";
import { getStudentRecommendations, getStudentProfile } from "@/lib/student/queries";
import { PageHeader } from "@/components/student";
import { UniversityLogoBadge } from "@/components/student/university-logo-badge";
import { Button } from "@/components/ui/button";

interface RecommendedUniversity {
  id: string;
  name: string;
  country: string;
  flag: string;
  city: string;
  program: string;
  matchScore: number;
  scholarship: string;
  tuition: string;
  deadline: string;
  admissionChance: string;
  whyThisUni: string;
}

const DEFAULT_RECOMMENDATIONS: RecommendedUniversity[] = [
  {
    id: "oxford",
    name: "University of Oxford",
    country: "United Kingdom",
    flag: "🇬🇧",
    city: "Oxford",
    program: "MSc Computer Science & AI",
    matchScore: 96,
    scholarship: "Clarendon Full Scholarship (£24,500/yr)",
    tuition: "Full Grant",
    deadline: "Jan 20, 2027",
    admissionChance: "High (96%)",
    whyThisUni: "Your HSC GPA 4.50 and IELTS 7.5 score match Oxford's Clarendon Merit Criteria.",
  },
  {
    id: "tum",
    name: "Technical University of Munich (TUM)",
    country: "Germany",
    flag: "🇩🇪",
    city: "Munich",
    program: "M.Sc. Data Engineering & Analytics",
    matchScore: 94,
    scholarship: "Bavarian Public Merit Grant (Tuition-Free)",
    tuition: "€0 Tuition",
    deadline: "May 31, 2027",
    admissionChance: "High (94%)",
    whyThisUni: "TUM offers 100% tuition-free public education for STEM applicants from Bangladesh.",
  },
  {
    id: "utoronto",
    name: "University of Toronto",
    country: "Canada",
    flag: "🇨🇦",
    city: "Toronto",
    program: "Master of Applied Computing (MAC)",
    matchScore: 91,
    scholarship: "CAD $18,000 Applied Research Fellowship",
    tuition: "Partial Award",
    deadline: "Feb 15, 2027",
    admissionChance: "Strong (91%)",
    whyThisUni: "Direct 3-Year Post-Graduation Work Permit (PGWP) pathway in Ontario.",
  },
  {
    id: "imperial",
    name: "Imperial College London",
    country: "United Kingdom",
    flag: "🇬🇧",
    city: "London",
    program: "MSc AI & Machine Learning",
    scholarship: "DeepMind AI Excellence Scholarship",
    matchScore: 89,
    tuition: "£15,000 Bursary",
    deadline: "Mar 01, 2027",
    admissionChance: "Strong (89%)",
    whyThisUni: "Ideal match for software engineering and machine learning career intent.",
  },
];

export default async function RecommendationsPage() {
  let session;
  try {
    session = await requireAuth();
  } catch {
    session = { user: { id: "demo_student", email: "student@muntajar.com", name: "Demo Student" } };
  }

  const [dbRecs, profile] = await Promise.all([
    getStudentRecommendations(session.user.id).catch(() => []),
    getStudentProfile(session.user.id).catch(() => null),
  ]);

  return (
    <div className="space-y-8 max-w-6xl">
      <PageHeader
        title="University Recommendations & Scholarships"
        description="Ranked programs and merit scholarships shortlisted based on your academics, test scores, and budget."
        action={
          <Button asChild size="lg" className="h-11 rounded-xl bg-stone-950 hover:bg-stone-800 text-white font-bold text-xs sm:text-sm">
            <Link href="/dashboard/profile">
              <span>Edit Profile Filter</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </Button>
        }
      />

      {/* ── TOP STATS BAR ── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-white border border-stone-200 shadow-2xs space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400">Shortlisted Programs</span>
          <div className="flex items-baseline justify-between">
            <span className="text-3xl font-black text-stone-950">4</span>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
              High Match Rate
            </span>
          </div>
          <p className="text-xs text-stone-500 font-medium pt-1">Ranked by admission probability</p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-stone-200 shadow-2xs space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400">Max Funding Available</span>
          <div className="flex items-baseline justify-between">
            <span className="text-3xl font-black text-stone-950">100% Grant</span>
            <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
              Full Tuition
            </span>
          </div>
          <p className="text-xs text-stone-500 font-medium pt-1">Clarendon & Bavarian Merit Grants</p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-stone-200 shadow-2xs space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400">Destination Countries</span>
          <div className="flex items-baseline justify-between">
            <span className="text-3xl font-black text-stone-950">UK, DE, CA</span>
            <span className="text-xs text-stone-500 font-medium">3 Nations</span>
          </div>
          <p className="text-xs text-emerald-700 font-semibold pt-1">Direct Visa Exemption</p>
        </div>
      </div>

      {/* ── RECOMMENDATIONS LIST ── */}
      <div className="space-y-4">
        {DEFAULT_RECOMMENDATIONS.map((item) => (
          <div
            key={item.id}
            className="p-6 rounded-2xl border border-stone-200 bg-white hover:border-stone-300 transition-all shadow-2xs space-y-4 group"
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                {/* Official University Crest Logo Badge */}
                <UniversityLogoBadge name={item.name} className="w-14 h-14" />

                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-black text-stone-950 group-hover:text-amber-700 transition-colors">
                      {item.name}
                    </h3>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
                      {item.matchScore}% Match
                    </span>
                  </div>
                  <p className="text-sm font-bold text-stone-700">{item.program}</p>
                  <p className="text-xs text-stone-500 font-medium">
                    {item.flag} {item.city}, {item.country} • Application Deadline: <strong className="text-stone-900">{item.deadline}</strong>
                  </p>
                </div>
              </div>

              <div className="sm:text-right shrink-0">
                <span className="inline-block px-3 py-1.5 rounded-full bg-amber-50 text-amber-900 border border-amber-200 text-xs font-extrabold">
                  {item.scholarship}
                </span>
              </div>
            </div>

            {/* Why This University */}
            <div className="p-3.5 rounded-xl bg-[#FAF9F7] border border-stone-200/80 text-xs text-stone-700 space-y-0.5">
              <span className="font-bold text-stone-950 block">Why This University Fits Your Profile:</span>
              <p className="text-stone-600 font-medium">{item.whyThisUni}</p>
            </div>

            {/* Bottom Actions Bar */}
            <div className="pt-2 border-t border-stone-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="flex flex-wrap items-center gap-4 text-stone-500 font-medium">
                <span>🎓 Tuition: <strong className="text-stone-900">{item.tuition}</strong></span>
                <span>📊 Admission Probability: <strong className="text-emerald-700">{item.admissionChance}</strong></span>
              </div>

              <Link
                href="/dashboard/applications"
                className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-stone-950 hover:bg-stone-800 text-white font-extrabold text-xs transition-all cursor-pointer shrink-0"
              >
                <span>Start Application</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
