
'use client';

import { users } from "@/lib/data";
import { BarChart2, Briefcase, LayoutDashboard, Star, Bookmark, Newspaper } from "lucide-react";
import { DashboardHeader } from "@/components/shared/dashboard-header";
import type { Student } from "@/lib/types";

const navLinks = [
  {
    href: "/student",
    label: "Dashboard",
    icon: <LayoutDashboard />,
  },
  {
    href: "/student/internships",
    label: "Internships",
    icon: <Bookmark />,
  },
  {
    href: "/student/recommendations",
    label: "Recommendations",
    icon: <Star />,
  },
  {
    href: "/student/applications",
    label: "My Applications",
    icon: <Briefcase />,
  },
  {
    href: "/student/skill-gap",
    label: "Skill Gap",
    icon: <BarChart2 />,
  },
   {
    href: "/blog",
    label: "Learning Hub",
    icon: <Newspaper />,
  }
];

export default function StudentLayout({ children }: { children: React.ReactNode }) {
    // In a real app, you'd get this from your auth state.
    const student = users.find(u => u.role === 'student') as Student;

    if (!student) {
        return <div>Student profile not found. Please log in or sign up.</div>;
    }

  return (
    <div className="flex min-h-screen w-full flex-col">
      <DashboardHeader navLinks={navLinks} user={student} />
      <main className="flex flex-1 flex-col gap-4 p-4 pt-20 md:gap-8 md:p-8 md:pt-24">
        {children}
      </main>
    </div>
  );
}
