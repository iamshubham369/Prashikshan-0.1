
'use client';

import { useUser, useDoc, useMemoFirebase } from "@/firebase";
import { BarChart, LayoutDashboard, Users } from "lucide-react";
import { DashboardHeader } from "@/components/shared/dashboard-header";
import { doc } from 'firebase/firestore';
import { useFirestore } from "@/firebase";
import type { Faculty } from "@/lib/types";

const navLinks = [
  {
    href: "/faculty",
    label: "Dashboard",
    icon: <LayoutDashboard />,
  },
  {
    href: "/faculty/students",
    label: "Students",
    icon: <Users />,
  },
  {
    href: "/faculty/analytics",
    label: "Analytics",
    icon: <BarChart />,
  },
];

export default function FacultyLayout({ children }: { children: React.ReactNode }) {
    const { user, isUserLoading } = useUser();
    const firestore = useFirestore();

    const facultyProfileRef = useMemoFirebase(() => {
        if (!user) return null;
        return doc(firestore, 'users', user.uid, 'facultyProfiles', user.uid);
    }, [firestore, user]);

    const { data: faculty, isLoading: isProfileLoading } = useDoc<Faculty>(facultyProfileRef);

    if (isUserLoading || isProfileLoading) {
        return <div>Loading...</div>; // Or a proper loading skeleton
    }

    if (!faculty) {
        return <div>Faculty member not found. Please log in or sign up with a faculty account.</div>;
    }

  return (
    <div className="flex min-h-screen w-full flex-col">
        <DashboardHeader navLinks={navLinks} user={faculty} />
        <main className="flex flex-1 flex-col gap-4 p-4 pt-20 md:gap-8 md:p-8 md:pt-24">
            {children}
        </main>
    </div>
  );
}
