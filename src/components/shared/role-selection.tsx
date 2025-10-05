
'use client';
import { Briefcase, School, User, Users } from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const roles = [
  {
    name: "Student",
    icon: <User className="h-8 w-8" />,
    href: "/student",
  },
  {
    name: "Faculty",
    icon: <School className="h-8 w-8" />,
    href: "/faculty",
  },
  {
    name: "Industry",
    icon: <Briefcase className="h-8 w-8" />,
    href: "/industry",
  },
   {
    name: "Admin",
    icon: <Users className="h-8 w-8" />,
    href: "/admin",
  },
];

export function RoleSelection() {
    return (
        <div className="grid grid-cols-2 gap-4">
            {roles.map((role) => (
            <Link href={role.href} key={role.name} className="group">
                <Card className="h-full transition-all duration-300 ease-in-out group-hover:border-primary group-hover:shadow-md">
                <CardHeader className="items-center text-center p-4">
                    <div className="p-3 rounded-full bg-primary/10 text-primary mb-2">
                    {role.icon}
                    </div>
                    <CardTitle className="text-base font-headline">{role.name}</CardTitle>
                </CardHeader>
                </Card>
            </Link>
            ))}
      </div>
    );
}

    