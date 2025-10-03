'use client'
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartConfig, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Bar, BarChart, CartesianGrid, Pie, PieChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";
import { opportunities } from "@/lib/data";
import { TrendingUp } from "lucide-react";

const opportunityTypeData = opportunities.reduce((acc, opp) => {
    const existing = acc.find(item => item.name === opp.type);
    if(existing) {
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


export default function FacultyAnalyticsPage() {
    return (
        <div>
            <PageHeader
                title="Opportunity Analytics"
                description="Insights into opportunity types and skill demands."
            />
            <div className="grid gap-8 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">Opportunity Distribution</CardTitle>
                        <CardDescription>Breakdown of all available opportunities by type.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ChartContainer config={chartConfigTypes} className="mx-auto aspect-square max-h-[300px]">
                            <PieChart>
                                <ChartTooltip content={<ChartTooltipContent nameKey="value" hideLabel />} />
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
                         <BarChart accessibilityLayer data={skillDemandData}>
                            <CartesianGrid vertical={false} />
                            <YAxis dataKey="skill" type="category" tickLine={false} tickMargin={10} axisLine={false} />
                            <XAxis dataKey="count" type="number" hide />
                             <ChartTooltip
                                cursor={false}
                                content={<ChartTooltipContent hideLabel />}
                              />
                            <Bar dataKey="count" layout="vertical" fill="var(--color-count)" radius={4} />
                        </BarChart>
                       </ChartContainer>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
