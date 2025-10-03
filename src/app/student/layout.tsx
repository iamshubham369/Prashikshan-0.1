import { DashboardLayout } from "@/components/shared/dashboard-layout";
import { getStudent } from "@/lib/data";
import { BarChart2, Briefcase, LayoutDashboard, Star } from "lucide-react";

const navLinks = [
  {
    href: "/student",
    label: "Dashboard",
    icon: <LayoutDashboard />,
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
];

export default function StudentLayout({ children }: { children: React.ReactNode }) {
    // In a real app, you'd get the logged-in user's ID
    const student = getStudent("user-1");

    if (!student) {
        return <div>Student not found</div>;
    }

  return (
    <DashboardLayout navLinks={navLinks} user={student}>
        {children}
    </DashboardLayout>
  );
}
