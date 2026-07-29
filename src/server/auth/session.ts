import { cache } from "react";
import { redirect } from "next/navigation";
import { authService } from "@/services/auth/auth.service";
import { UnauthorizedError } from "@/lib";
import type { AuthSession } from "@/types";

/** Deduped per request — layout + page share one Clerk/DB lookup. */
export const getCurrentUser = cache(async (): Promise<AuthSession | null> => {
  return authService.getSessionOrNull();
});

export const requireAuth = cache(async (): Promise<AuthSession> => {
  try {
    return await authService.getSession();
  } catch (error) {
    if (
      error instanceof UnauthorizedError ||
      (error as any)?.code === "UNAUTHORIZED" ||
      (error as any)?.name === "UnauthorizedError" ||
      (error as any)?.message === "Authentication required"
    ) {
      redirect("/login");
    }
    throw error;
  }
});

export async function requireRole(
  roles: AuthSession["user"]["role"][],
): Promise<AuthSession> {
  const session = await requireAuth();
  await authService.requireRole(session, roles);
  return session;
}

