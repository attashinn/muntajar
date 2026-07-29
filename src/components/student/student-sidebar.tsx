"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { studentNavItems } from "@/lib/student/nav";
import { X } from "lucide-react";

interface StudentSidebarProps {
  open?: boolean;
  onClose?: () => void;
  profileComplete?: boolean;
}

const navGroups = [
  { label: "Main", items: studentNavItems.slice(0, 3) },
  { label: "Applications", items: studentNavItems.slice(3, 7) },
  { label: "More", items: studentNavItems.slice(7) },
];

export function StudentSidebar({
  open,
  onClose,
  profileComplete = true,
}: StudentSidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/25 lg:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex h-svh w-[280px] shrink-0 flex-col border-r border-stone-200 bg-white transition-transform duration-200 lg:static lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-stone-100 px-5">
          <Link href="/dashboard" className="flex items-center gap-2.5">
            <Image
              src="/images/logo.png"
              alt="Muntajar"
              width={28}
              height={28}
              className="rounded"
            />
            <span className="text-lg font-semibold text-stone-900">
              Muntajar
            </span>
          </Link>
          <button
            type="button"
            className="rounded p-1.5 text-stone-400 lg:hidden"
            onClick={onClose}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {!profileComplete && (
          <div className="mx-4 mt-4 rounded-lg border border-orange-200 bg-orange-50 px-3.5 py-3">
            <p className="text-base font-semibold text-orange-900">
              Finish setup
            </p>
            <Link
              href="/get-started"
              onClick={onClose}
              className="mt-1 inline-block text-sm font-medium text-orange-700 hover:underline"
            >
              Continue →
            </Link>
          </div>
        )}

        <nav className="flex-1 overflow-y-auto px-3 py-4">
          {navGroups.map((group) => (
            <div key={group.label} className="mb-5">
              <p className="mb-1.5 px-3 text-sm font-medium text-stone-400">
                {group.label}
              </p>
              <div className="space-y-1">
                {group.items.map((item) => {
                  const active =
                    item.href === "/dashboard"
                      ? pathname === "/dashboard"
                      : pathname.startsWith(item.href);
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      prefetch={false}
                      onClick={onClose}
                      className={cn(
                        "flex items-center gap-3 rounded-lg px-3 py-2.5 text-base transition-colors",
                        active
                          ? "bg-stone-100 font-semibold text-stone-900"
                          : "font-medium text-stone-600 hover:bg-stone-50 hover:text-stone-900",
                      )}
                    >
                      <Icon
                        className={cn(
                          "h-5 w-5 shrink-0",
                          active ? "text-stone-800" : "text-stone-400",
                        )}
                        strokeWidth={1.75}
                      />
                      {item.title}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </aside>
    </>
  );
}
