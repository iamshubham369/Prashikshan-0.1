
'use client';

import { useUser, useDoc, useMemoFirebase } from "@/firebase";
import { Briefcase, LayoutDashboard, Users, FileText, Loader2 } from "lucide-react";
import { DashboardHeader } from "@/components/shared/dashboard-header";
import { doc } from 'firebase/firestore';
import { useFirestore } from "@/firebase";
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
    const { user, isUserLoading } = useUser();
    const firestore = useFirestore();

    const adminProfileRef = useMemoFirebase(() => {
        if (!user) return null;
        return doc(firestore, 'users', user.uid, 'adminProfiles', user.uid);
    }, [firestore, user]);
    
    const { data: adminUser, isLoading: isProfileLoading } = useDoc<Admin>(adminProfileRef);

    if (isUserLoading || isProfileLoading) {
        return <div className="flex justify-center items-center h-screen"><Loader2 className="h-8 w-8 animate-spin" /></div>;
    }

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

    