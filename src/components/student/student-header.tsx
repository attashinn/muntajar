"use client";

import Link from "next/link";
import { Menu, Bell } from "lucide-react";
import type { AuthUser } from "@/types";
import { cn } from "@/lib/utils";

interface StudentHeaderProps {
  user: AuthUser;
  unreadCount?: number;
  onMenuClick: () => void;
  showMenu?: boolean;
  compact?: boolean;
}

export function StudentHeader({
  user,
  unreadCount = 0,
  onMenuClick,
  showMenu = true,
  compact = false,
}: StudentHeaderProps) {
  const initial = (user.name ?? user.email).charAt(0).toUpperCase();
  const firstName = user.name?.split(" ")[0];

  return (
    <header className="z-30 shrink-0 border-b border-stone-200 bg-stone-50">
      <div
        className={cn(
          "mx-auto flex h-16 items-center justify-between gap-4 px-5 sm:px-8 lg:px-10",
          compact ? "max-w-3xl" : "max-w-[1720px]",
        )}
      >
        {showMenu ? (
          <button
            type="button"
            onClick={onMenuClick}
            className="rounded-md p-2 text-stone-600 hover:bg-white lg:hidden"
          >
            <Menu className="h-6 w-6" />
          </button>
        ) : (
          <Link href="/" className="text-base font-semibold text-stone-900">
            Muntajar
          </Link>
        )}

        <div className="hidden flex-1 lg:block">
          {firstName && !compact && (
            <p className="text-base text-stone-600">
              Hi,{" "}
              <span className="font-semibold text-stone-900">{firstName}</span>
            </p>
          )}
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/dashboard/notifications"
            className="relative rounded-md p-2.5 text-stone-600 hover:bg-white hover:text-stone-900"
          >
            <Bell className="h-5 w-5" strokeWidth={1.75} />
            {unreadCount > 0 && (
              <span className="absolute right-1 top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-orange-500 px-1 text-xs font-semibold text-white">
                {unreadCount > 9 ? "9+" : unreadCount}
              </span>
            )}
          </Link>
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-stone-800 text-sm font-semibold text-white">
            {initial}
          </div>
        </div>
      </div>
    </header>
  );
}
