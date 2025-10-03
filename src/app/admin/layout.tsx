import { DashboardLayout } from "@/components/shared/dashboard-layout";
import { getAdmin } from "@/lib/data";
import { Briefcase, LayoutDashboard, Users } from "lucide-react";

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
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const adminUser = getAdmin("user-4");

    if (!adminUser) {
        return <div>Admin user not found</div>;
    }

  return (
    <DashboardLayout navLinks={navLinks} user={adminUser}>
        {children}
    </DashboardLayout>
  );
}
