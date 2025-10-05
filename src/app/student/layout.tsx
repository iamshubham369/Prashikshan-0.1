
'use client';

import { useUser, useDoc, useMemoFirebase } from "@/firebase";
import { BarChart2, Briefcase, LayoutDashboard, Star, Bookmark, Newspaper } from "lucide-react";
import { DashboardHeader } from "@/components/shared/dashboard-header";
import { doc, collection, query, where, getDocs } from 'firebase/firestore';
import { useFirestore } from "@/firebase";
import { useEffect, useState } from "react";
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
    const { user, isUserLoading } = useUser();
    const firestore = useFirestore();

    const studentProfileRef = useMemoFirebase(() => {
        if (!user) return null;
        return doc(firestore, 'users', user.uid, 'studentProfiles', user.uid);
    }, [firestore, user]);
    
    const { data: student, isLoading: isProfileLoading } = useDoc<Student>(studentProfileRef);

    if (isUserLoading || isProfileLoading) {
        return <div>Loading...</div>; // Or a proper loading skeleton
    }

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
