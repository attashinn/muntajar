"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { GraduationCap, Briefcase, Globe, ArrowRight, Loader2 } from "lucide-react";
import { PageLayout } from "@/components/layout/page-layout";
import { PageHero } from "@/components/layout/page-hero";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { images } from "@/lib/images";
import { EditorialImage } from "@/components/layout/editorial-image";
import { toast } from "sonner";
import { CalendlyWidget } from "@/components/ui/calendly-widget";

const goals = [
  { id: "study", label: "Study Abroad", description: "Universities, courses and scholarships overseas", icon: GraduationCap },
  { id: "work", label: "Overseas Job", description: "Skilled and professional jobs abroad", icon: Briefcase },
  { id: "visa", label: "Visa & Migration", description: "Work, study, family or settlement visas", icon: Globe },
];

export default function CheckEligibilityPage() {
  const router = useRouter();
  const [step, setStep] = React.useState(1);
  const [selected, setSelected] = React.useState<string | null>(null);
  const [generating, setGenerating] = React.useState(false);

  const handleContinueToResult = async () => {
    if (generating) return;

    // Only generate recommendations for Study Abroad
    if (selected !== "study") {
      setStep(3);
      return;
    }

    setGenerating(true);
    try {
      const res = await fetch("/api/recommendations/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });

      if (res.ok) {
        toast.success("Generating your personalized recommendations...");
        router.push("/dashboard/recommendations");
        router.refresh();
      } else {
        const data = await res.json();
        if (res.status === 401) {
          toast.info("Please sign in to get personalized recommendations");
          window.location.href = "https://dash-muntajarx.vercel.app";
        } else if (res.status === 400) {
          toast.info("Please complete your profile first");
          router.push("/dashboard/profile");
        } else {
          toast.error(data.error || "Failed to generate recommendations");
        }
      }
    } catch {
      toast.error("Failed to generate recommendations");
    } finally {
      setGenerating(false);
    }
  };

  return (
    <PageLayout>
      <PageHero
        overline="Eligibility checker"
        title="Check your eligibility"
        description="Answer a few quick questions about your goals and profile to get a preliminary signal — before you book a consultation. It takes under a minute and nothing is saved."
        centered
        image={images.hero.eligibility}
        imageAlt="Students in a collaborative study session"
      />
      <section className="section-padding-sm">
        <Container className={step === 1 ? "max-w-2xl" : "max-w-4xl"}>
          <div className="flex items-center justify-center gap-2 mb-10">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium",
                  step >= s ? "bg-orange-500 text-white" : "bg-stone-200 text-stone-500",
                )}
              >
                {s}
              </div>
            ))}
          </div>

          {step === 1 && (
            <div>
              <h2 className="text-lg font-semibold text-stone-900 mb-6 text-center">What are you looking for?</h2>
              <div className="space-y-3">
                {goals.map((goal) => (
                  <button
                    key={goal.id}
                    type="button"
                    onClick={() => setSelected(goal.id)}
                    className={cn(
                      "w-full flex items-start gap-4 p-5 rounded-xl border text-left transition-all",
                      selected === goal.id ? "border-orange-300 bg-orange-50" : "border-stone-200 hover:border-stone-300",
                    )}
                  >
                    <goal.icon className="w-5 h-5 text-orange-500 mt-0.5 shrink-0" />
                    <div>
                      <p className="font-medium text-stone-900">{goal.label}</p>
                      <p className="text-sm text-stone-500 mt-0.5">{goal.description}</p>
                    </div>
                  </button>
                ))}
              </div>
              <Button className="w-full mt-6" disabled={!selected} onClick={() => setStep(2)}>
                Continue
              </Button>
            </div>
          )}

          {step === 2 && (
            <div>
              <EditorialImage
                src={images.editorial.campusWalk}
                alt="Students walking on a university campus"
                aspect="video"
                className="mb-8"
              />
              <div className="text-center mb-8">
                <h2 className="text-lg font-semibold text-stone-900 mb-2">Tell us about yourself</h2>
                <p className="text-stone-600">
                  Book a free 30-min consultation with our advisors — they&apos;ll review your profile, documents, and goals in detail.
                </p>
              </div>

              {/* Calendly inline booking */}
              <CalendlyWidget height={650} />

              <div className="text-center mt-6">
                <Button onClick={handleContinueToResult} disabled={generating} variant="outline">
                  {generating ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Generating recommendations...
                    </>
                  ) : (
                    "Skip — go straight to results"
                  )}
                </Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <div className="text-center p-6 rounded-2xl bg-orange-50 border border-orange-200 mb-8">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-orange-100 mb-4">
                  <span className="text-2xl">🎉</span>
                </div>
                <h2 className="text-xl font-semibold text-stone-900 mb-2">You may be eligible!</h2>
                <p className="text-stone-600">
                  Muntajar has pathways that match your goals. Book your <strong>free 30-min consultation</strong> below and we&apos;ll build your personalised roadmap.
                </p>
              </div>

              {/* Calendly inline booking */}
              <CalendlyWidget height={680} />

              <div className="flex justify-center mt-6">
                <Button variant="outline" asChild>
                  <Link href="/pricing">
                    Compare plans <ArrowRight className="ml-1 w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </div>
          )}
        </Container>
      </section>
    </PageLayout>
  );
}