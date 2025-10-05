
'use client';
import { PageHeader } from "@/components/shared/page-header";
import { StatsCard } from "@/components/shared/stats-card";
import { Briefcase, Building, FileText, School, Users, Loader2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, XAxis, Pie, PieChart } from "recharts";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import type { ApplicationStatus, Role, User, Opportunity, Application } from "@/lib/types";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection } from 'firebase/firestore';

const roleColors: Record<Role, "default" | "secondary" | "outline" | "destructive"> = {
    student: "default",
    faculty: "secondary",
    industry: "outline",
    admin: "destructive",
};

export default function AdminDashboardPage() {
    const firestore = useFirestore();

    const usersQuery = useMemoFirebase(() => collection(firestore, 'users'), [firestore]);
    const { data: users, isLoading: usersLoading } = useCollection<User>(usersQuery);

    const opportunitiesQuery = useMemoFirebase(() => collection(firestore, 'opportunities'), [firestore]);
    const { data: opportunities, isLoading: opportunitiesLoading } = useCollection<Opportunity>(opportunitiesQuery);

    const applicationsQuery = useMemoFirebase(() => collection(firestore, 'applications'), [firestore]);
    const { data: applications, isLoading: applicationsLoading } = useCollection<Application>(applicationsQuery);

    const isLoading = usersLoading || opportunitiesLoading || applicationsLoading;

    if (isLoading || !users || !opportunities || !applications) {
        return <div className="flex items-center justify-center p-8"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
    }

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

    const applicationStatusData = applications.reduce((acc, app) => {
        const existing = acc.find(item => item.name === app.status);
        if(existing) {
            existing.value++;
        } else {
            acc.push({ name: app.status, value: 1, fill: `var(--color-${app.status.toLowerCase()})`});
        }
        return acc;
    }, [] as { name: ApplicationStatus, value: number, fill: string }[]);

    const chartConfigApps: ChartConfig = {
        value: { label: 'Applications' },
        pending: { label: 'Pending', color: 'hsl(var(--chart-2))' },
        selected: { label: 'Selected', color: 'hsl(var(--chart-1))' },
        rejected: { label: 'Rejected', color: 'hsl(var(--chart-3))' },
        completed: { label: 'Completed', color: 'hsl(var(--chart-1))' },
    }

    const recentUsers = [...users].sort((a, b) => (b as any).createdAt?.seconds - (a as any).createdAt?.seconds).slice(0,5);
    const recentOpportunities = [...opportunities].sort((a, b) => (b as any).createdAt?.seconds - (a as any).createdAt?.seconds).slice(0,5);

    return (
        <div>
            <PageHeader
                title="Admin Dashboard"
                description="Overall platform metrics and management."
            />

             <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5 mb-8">
                <StatsCard title="Total Users" value={users.length} icon={<Users />} />
                <StatsCard title="Total Opportunities" value={opportunities.length} icon={<Briefcase />} />
                <StatsCard title="Total Applications" value={applications.length} icon={<FileText />} />
                <StatsCard title="Industry Partners" value={users.filter(u=>u.role === 'industry').length} icon={<Building />} />
                <StatsCard title="Faculty Members" value={users.filter(u=>u.role === 'faculty').length} icon={<School />} />
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
                <Card className="lg:col-span-3">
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
                <Card className="lg:col-span-2">
                    <CardHeader>
                        <CardTitle className="font-headline">Application Status</CardTitle>
                         <CardDescription>Breakdown of all applications by status.</CardDescription>
                    </CardHeader>
                     <CardContent>
                        <ChartContainer config={chartConfigApps} className="mx-auto aspect-square max-h-[200px]">
                            <PieChart>
                                <ChartTooltip content={<ChartTooltipContent nameKey="value" hideLabel />} />
                                <Pie data={applicationStatusData} dataKey="value" nameKey="name" />
                            </PieChart>
                        </ChartContainer>
                    </CardContent>
                </Card>
                <Card className="lg:col-span-3">
                     <CardHeader>
                        <CardTitle className="font-headline">Recent Users</CardTitle>
                        <CardDescription>The last 5 users who signed up.</CardDescription>
                    </CardHeader>
                    <CardContent className="p-0">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>User</TableHead>
                                    <TableHead>Role</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {recentUsers.map(user => (
                                    <TableRow key={user.id}>
                                        <TableCell>
                                            <div className="flex items-center gap-3">
                                                <Avatar className="h-9 w-9">
                                                    <AvatarImage src={user.avatarUrl} alt={user.name} />
                                                    <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                                                </Avatar>
                                                <div>
                                                    <div className="font-medium">{user.name}</div>
                                                    <div className="text-sm text-muted-foreground">{user.email}</div>
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <Badge variant={roleColors[user.role]}>{user.role}</Badge>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
                 <Card className="lg:col-span-2">
                     <CardHeader>
                        <CardTitle className="font-headline">Recent Opportunities</CardTitle>
                        <CardDescription>The last 5 opportunities posted.</CardDescription>
                    </CardHeader>
                    <CardContent className="p-0">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Title</TableHead>
                                    <TableHead>Company</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {recentOpportunities.map(opp => (
                                    <TableRow key={opp.id}>
                                        <TableCell>
                                            <div className="font-medium">{opp.title}</div>
                                            <div className="text-sm text-muted-foreground">{opp.type}</div>
                                        </TableCell>
                                        <TableCell>
                                           {opp.companyName}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}

    