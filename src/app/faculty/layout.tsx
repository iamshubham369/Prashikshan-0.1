import { getFaculty } from "@/lib/data";
import { BarChart, LayoutDashboard, Users } from "lucide-react";
import { DashboardHeader } from "@/components/shared/dashboard-header";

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
    const faculty = getFaculty("user-2");

    if (!faculty) {
        return <div>Faculty member not found</div>;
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
