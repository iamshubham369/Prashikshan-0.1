
'use client'
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartConfig, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Bar, BarChart, CartesianGrid, Legend, Line, LineChart, Pie, PieChart, XAxis, YAxis } from "recharts";
import type { Student, Opportunity, Application, ApplicationStatus } from "@/lib/types";
import { format, subDays } from "date-fns";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection, query, where } from "firebase/firestore";
import { Loader2 } from "lucide-react";

export default function FacultyAnalyticsPage() {
    const firestore = useFirestore();

    const opportunitiesQuery = useMemoFirebase(() => collection(firestore, 'opportunities'), [firestore]);
    const { data: opportunities, isLoading: opportunitiesLoading } = useCollection<Opportunity>(opportunitiesQuery);
    
    const studentsQuery = useMemoFirebase(() => query(collection(firestore, 'users'), where('role', '==', 'student')), [firestore]);
    const { data: allStudents, isLoading: studentsLoading } = useCollection<Student>(studentsQuery);
    
    const applicationsQuery = useMemoFirebase(() => collection(firestore, 'applications'), [firestore]);
    const { data: applications, isLoading: applicationsLoading } = useCollection<Application>(applicationsQuery);

    const isLoading = opportunitiesLoading || studentsLoading || applicationsLoading;

    if (isLoading || !opportunities || !allStudents || !applications) {
        return <div className="flex items-center justify-center p-8"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
    }

    const opportunityTypeData = opportunities.reduce((acc, opp) => {
        const existing = acc.find(item => item.name === opp.type);
        if (existing) {
            existing.value++;
        } else {
            acc.push({ name: opp.type, value: 1 });
        }
        return acc;
    }, [] as { name: string, value: number }[]);

    const chartConfigTypes: ChartConfig = {
        value: { label: "Count" },
        Internship: { label: "Internships", color: "hsl(var(--chart-1))" },
        Workshop: { label: "Workshops", color: "hsl(var(--chart-2))" },
        Project: { label: "Projects", color: "hsl(var(--chart-3))" },
    }

    const skillDemandData = opportunities.flatMap(opp => opp.requiredSkills).reduce((acc, skill) => {
        const existing = acc.find(item => item.skill === skill);
        if (existing) {
            existing.count++;
        } else {
            acc.push({ skill, count: 1 });
        }
        return acc;
    }, [] as { skill: string; count: number }[]).sort((a,b) => b.count - a.count).slice(0, 5);

    const chartConfigSkills: ChartConfig = {
        count: { label: "Demand", color: "hsl(var(--chart-1))"},
    }

    const studentsWithApps = new Set(applications.map(a => a.studentId));
    const engagementData = [
        { name: 'Applied', value: studentsWithApps.size, fill: 'var(--color-applied)' },
        { name: 'Not Applied', value: allStudents.length - studentsWithApps.size, fill: 'var(--color-notApplied)' }
    ]
    const chartConfigEngagement: ChartConfig = {
        value: { label: "Students" },
        applied: { label: "Applied", color: "hsl(var(--chart-1))" },
        notApplied: { label: "Not Applied", color: "hsl(var(--chart-2))" },
    }


    const appTrendData = Array.from({ length: 30 }).map((_, i) => {
        const date = subDays(new Date(), i);
        return { date: format(date, "MMM d"), count: 0 };
    }).reverse();

    applications.forEach(app => {
        const appDate = new Date(app.appliedDate);
        const formattedDate = format(appDate, "MMM d");
        const entry = appTrendData.find(d => d.date === formattedDate);
        if (entry) {
            entry.count++;
        }
    });

    const chartConfigTrends: ChartConfig = {
        count: { label: "Applications", color: "hsl(var(--chart-1))" }
    }


    return (
        <div>
            <PageHeader
                title="Opportunity Analytics"
                description="Insights into opportunity types and skill demands."
            />
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">Opportunity Distribution</CardTitle>
                        <CardDescription>Breakdown of all available opportunities by type.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ChartContainer config={chartConfigTypes} className="mx-auto aspect-square max-h-[300px]">
                            <PieChart>
                                <ChartTooltip content={<ChartTooltipContent nameKey="value" hideLabel />} />
                                 <Legend content={({ payload }) => {
                                    return (
                                    <ul className="flex flex-wrap gap-x-4 justify-center">
                                        {payload?.map((entry, index) => (
                                        <li key={`item-${index}`} className="flex items-center gap-2">
                                            <span className="size-2 rounded-full" style={{backgroundColor: entry.color}}/>
                                            <span className="text-sm text-muted-foreground">{entry.value}</span>
                                        </li>
                                        ))}
                                    </ul>
                                    )
                                }} />
                                <Pie data={opportunityTypeData} dataKey="value" nameKey="name" />
                            </PieChart>
                        </ChartContainer>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">Top 5 In-Demand Skills</CardTitle>
                        <CardDescription>The most frequently required skills across all opportunities.</CardDescription>
                    </CardHeader>
                    <CardContent>
                       <ChartContainer config={chartConfigSkills} className="min-h-[300px] w-full">
                         <BarChart accessibilityLayer data={skillDemandData} layout="vertical">
                            <CartesianGrid horizontal={false} />
                            <YAxis dataKey="skill" type="category" tickLine={false} tickMargin={10} axisLine={false} width={80} />
                            <XAxis dataKey="count" type="number" hide />
                             <ChartTooltip
                                cursor={false}
                                content={<ChartTooltipContent indicator="line" />}
                              />
                            <Bar dataKey="count" layout="vertical" fill="var(--color-count)" radius={4} />
                        </BarChart>
                       </ChartContainer>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">Student Engagement Overview</CardTitle>
                        <CardDescription>Students who have applied vs. not applied for any opportunity.</CardDescription>
                    </CardHeader>
                    <CardContent>
                         <ChartContainer config={chartConfigEngagement} className="min-h-[300px] w-full">
                           <BarChart accessibilityLayer data={engagementData}>
                             <CartesianGrid vertical={false} />
                             <XAxis
                                dataKey="name"
                                tickLine={false}
                                tickMargin={10}
                                axisLine={false}
                                />
                            <YAxis />
                            <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                            <Bar dataKey="value" radius={4} />
                           </BarChart>
                        </ChartContainer>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">Application Trends (Last 30 Days)</CardTitle>
                        <CardDescription>Number of applications submitted per day.</CardDescription>
                    </CardHeader>
                    <CardContent>
                         <ChartContainer config={chartConfigTrends} className="min-h-[300px] w-full">
                           <LineChart accessibilityLayer data={appTrendData}>
                             <CartesianGrid vertical={false} />
                             <XAxis
                                dataKey="date"
                                tickLine={false}
                                axisLine={false}
                                tickMargin={8}
                                tickFormatter={(value) => value.slice(0, 3)}
                                />
                            <ChartTooltip content={<ChartTooltipContent />} />
                            <Line type="monotone" dataKey="count" stroke="var(--color-count)" strokeWidth={2} dot={false} />
                           </LineChart>
                        </ChartContainer>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
