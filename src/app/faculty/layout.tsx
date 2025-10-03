import { DashboardLayout } from "@/components/shared/dashboard-layout";
import { getFaculty } from "@/lib/data";
import { BarChart, LayoutDashboard, Users } from "lucide-react";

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
    <DashboardLayout navLinks={navLinks} user={faculty}>
        {children}
    </DashboardLayout>
  );
}
