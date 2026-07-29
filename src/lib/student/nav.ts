import type { LucideIcon } from "lucide-react";
import {
  LayoutDashboard,
  User,
  Sparkles,
  Building2,
  Bookmark,
  FileText,
  FolderOpen,
  Calendar,
  MessageSquare,
  Bell,
  Settings,
  ClipboardCheck,
} from "lucide-react";

export interface StudentNavItem {
  title: string;
  href: string;
  icon: LucideIcon;
}

export const studentNavItems: StudentNavItem[] = [
  { title: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { title: "My Profile", href: "/dashboard/profile", icon: User },
  { title: "Eligibility", href: "/dashboard/eligibility", icon: ClipboardCheck },
  {
    title: "Recommendations",
    href: "/dashboard/recommendations",
    icon: Sparkles,
  },
  { title: "Saved", href: "/dashboard/saved", icon: Bookmark },
  { title: "Applications", href: "/dashboard/applications", icon: FileText },
  { title: "Documents", href: "/dashboard/documents", icon: FolderOpen },
  { title: "Appointments", href: "/dashboard/appointments", icon: Calendar },
  { title: "Messages", href: "/dashboard/messages", icon: MessageSquare },
  { title: "Notifications", href: "/dashboard/notifications", icon: Bell },
  { title: "Settings", href: "/dashboard/settings", icon: Settings },
];

export const studentNavSecondary: StudentNavItem[] = [
  { title: "Universities", href: "/dashboard/recommendations", icon: Building2 },
];
