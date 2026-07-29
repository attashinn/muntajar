"use client";

import { AuthenticateWithRedirectCallback } from "@clerk/nextjs";

export default function SSOCallbackPage() {
  return (
    <div className="flex min-h-[100svh] flex-col items-center justify-center gap-4 bg-stone-50 px-6">
      <AuthenticateWithRedirectCallback
        signInFallbackRedirectUrl="/dashboard"
        signUpFallbackRedirectUrl="/dashboard"
        signInForceRedirectUrl="/dashboard"
        signUpForceRedirectUrl="/dashboard"
      />
      <div id="clerk-captcha" />
      <p className="text-sm text-stone-500">Finishing sign in…</p>
    </div>
  );
}
