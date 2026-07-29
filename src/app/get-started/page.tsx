import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Toaster } from "sonner";
import { OnboardingWizard } from "@/components/student/onboarding-wizard";
import { getCurrentUser } from "@/server/auth/session";
import { getStudentProfile, hasStudentPaid } from "@/lib/student/queries";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Get Started",
  description:
    "Tell us where you want to study — Muntajar matches universities to your profile.",
};

export default async function GetStartedPage() {
  const session = await getCurrentUser();

  if (session) {
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { serviceType: true },
    });
    if (user?.serviceType === "EMPLOYMENT") {
      redirect("/work/employment");
    }
  }

  const profile = session
    ? await getStudentProfile(session.user.id)
    : null;
  const hasPaid = session ? await hasStudentPaid(session.user.id) : false;

  if (profile?.isComplete && hasPaid) {
    redirect("/dashboard");
  }

  return (
    <>
      <OnboardingWizard
        startAtPayment={!!profile?.isComplete && !hasPaid}
        initial={
          profile
            ? {
                degreeLevel: profile.degreeLevel,
                preferredCourses: profile.preferredCourses,
                targetCountries: profile.targetCountries,
                gpa: profile.gpa,
                board: profile.board,
                nationality: profile.nationality,
                ieltsOverall: profile.ieltsOverall,
                toeflScore: profile.toeflScore,
                budget: profile.budget ? Number(profile.budget) : null,
                budgetCurrency: profile.budgetCurrency,
              }
            : null
        }
      />
      <Toaster position="top-center" />
    </>
  );
}
