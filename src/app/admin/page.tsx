
'use client';
import { PageHeader } from "@/components/shared/page-header";
import { StatsCard } from "@/components/shared/stats-card";
import { applications, opportunities, users } from "@/lib/data";
import { Briefcase, Building, School, Users } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, XAxis } from "recharts";

const userRoleData = users.reduce((acc, user) => {
    const role = user.role.charAt(0).toUpperCase() + user.role.slice(1);
    const existing = acc.find(item => item.role === role);
    if(existing) {
        existing.total++;
    } else {
        acc.push({ role, total: 1 });
    }
    return acc;
}, [] as { role: string, total: number }[]);

const chartConfig: ChartConfig = {
    total: {
      label: "Users",
      color: "hsl(var(--chart-1))",
    },
}

export default function AdminDashboardPage() {

    return (
        <div>
            <PageHeader
                title="Admin Dashboard"
                description="Overall platform metrics and management."
            />

             <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
                <StatsCard title="Total Users" value={users.length} icon={<Users />} description="All roles included" />
                <StatsCard title="Total Opportunities" value={opportunities.length} icon={<Briefcase />} description="Internships, projects, workshops"/>
                <StatsCard title="Industry Partners" value={users.filter(u=>u.role === 'industry').length} icon={<Building />} />
                <StatsCard title="Faculty Members" value={users.filter(u=>u.role === 'faculty').length} icon={<School />} />
            </div>

            <div className="grid gap-8">
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">User Distribution</CardTitle>
                        <CardDescription>Number of users by role.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
                            <BarChart accessibilityLayer data={userRoleData}>
                                <CartesianGrid vertical={false} />
                                <XAxis
                                    dataKey="role"
                                    tickLine={false}
                                    tickMargin={10}
                                    axisLine={false}
                                />
                                <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                                <Bar dataKey="total" fill="var(--color-total)" radius={4} />
                            </BarChart>
                        </ChartContainer>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
