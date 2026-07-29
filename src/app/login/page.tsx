import type { Metadata } from "next";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/navigation/footer";
import { LoginPortalPageContent } from "@/components/auth/login-portal-page";

export const metadata: Metadata = {
  title: "Portal Sign In | Muntajar — Global Mobility Platform",
  description: "Sign in to your Muntajar Student, Worker, or Investor portal to track applications, visa audits, or equity performance.",
};

export default function LoginPage() {
  return (
    <>
      <Navbar />
      <main>
        <LoginPortalPageContent />
      </main>
      <Footer />
    </>
  );
}
