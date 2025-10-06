
'use client';

import { users } from "@/lib/data";
import { Briefcase, FilePlus, LayoutDashboard, Users } from "lucide-react";
import { DashboardHeader } from "@/components/shared/dashboard-header";
import type { Industry } from "@/lib/types";

const navLinks = [
  {
    href: "/industry",
    label: "Dashboard",
    icon: <LayoutDashboard />,
  },
  {
    href: "/industry/post-opportunity",
    label: "Post Opportunity",
    icon: <FilePlus />,
  },
  {
    href: "/industry/applications",
    label: "Applications",
    icon: <Briefcase />,
  },
  {
    href: "/industry/matches",
    label: "Student Matches",
    icon: <Users />,
  },
];

export default function IndustryLayout({ children }: { children: React.ReactNode }) {
    const industryUser = users.find(u => u.role === 'industry') as Industry;

    if (!industryUser) {
        return <div>Industry user not found. Please log in or sign up.</div>;
    }

  return (
    <div className="flex min-h-screen w-full flex-col">
        <DashboardHeader navLinks={navLinks} user={industryUser} />
        <main className="flex flex-1 flex-col gap-4 p-4 pt-20 md:gap-8 md:p-8 md:pt-24">
            {children}
        </main>
    </div>
  );
}
