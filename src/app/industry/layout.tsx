import { DashboardLayout } from "@/components/shared/dashboard-layout";
import { getIndustry } from "@/lib/data";
import { Briefcase, FilePlus, LayoutDashboard, Users } from "lucide-react";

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
    const industryUser = getIndustry("user-3");

    if (!industryUser) {
        return <div>Industry user not found</div>;
    }

  return (
    <DashboardLayout navLinks={navLinks} user={industryUser}>
        {children}
    </DashboardLayout>
  );
}
