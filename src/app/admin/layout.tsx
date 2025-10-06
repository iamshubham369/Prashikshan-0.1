
'use client';

import { users } from "@/lib/data";
import { Briefcase, LayoutDashboard, Users, FileText } from "lucide-react";
import { DashboardHeader } from "@/components/shared/dashboard-header";
import type { Admin } from "@/lib/types";

const navLinks = [
  {
    href: "/admin",
    label: "Dashboard",
    icon: <LayoutDashboard />,
  },
  {
    href: "/admin/users",
    label: "User Management",
    icon: <Users />,
  },
  {
    href: "/admin/opportunities",
    label: "Opportunity Mgt.",
    icon: <Briefcase />,
  },
   {
    href: "/admin/applications",
    label: "Applications",
    icon: <FileText />,
  },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  // In a real app, you'd get this from your auth state.
  const adminUser = users.find(u => u.role === 'admin') as Admin;

  if (!adminUser) {
    return <div>Admin user not found. Please log in or sign up with an admin account.</div>;
  }

  return (
    <div className="flex min-h-screen w-full flex-col">
      <DashboardHeader navLinks={navLinks} user={adminUser} />
      <main className="flex flex-1 flex-col gap-4 p-4 pt-20 md:gap-8 md:p-8 md:pt-24">
        {children}
      </main>
    </div>
  );
}
