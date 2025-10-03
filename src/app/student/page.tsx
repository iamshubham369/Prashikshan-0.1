"use client";

import { PageHeader } from "@/components/shared/page-header";
import { StatsCard } from "@/components/shared/stats-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, XAxis, YAxis } from "recharts";
import { getStudent, recommendedOpportunities } from "@/lib/data";
import { ArrowRight, Briefcase, CheckCircle, Clock, Star } from "lucide-react";
import Link from "next/link";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge";

const chartData = [
  { name: 'React', value: 80, fill: "var(--color-react)" },
  { name: 'Node.js', value: 70, fill: "var(--color-nodejs)" },
  { name: 'Python', value: 90, fill: "var(--color-python)" },
  { name: 'SQL', value: 75, fill: "var(--color-sql)" },
  { name: 'TypeScript', value: 60, fill: "var(--color-ts)" },
];

const chartConfig = {
    value: { label: "Proficiency" },
    react: { label: "React", color: "hsl(var(--chart-1))" },
    nodejs: { label: "Node.js", color: "hsl(var(--chart-2))" },
    python: { label: "Python", color: "hsl(var(--chart-3))" },
    sql: { label: "SQL", color: "hsl(var(--chart-4))" },
    ts: { label: "TypeScript", color: "hsl(var(--chart-5))" },
}

export default function StudentDashboardPage() {
    const student = getStudent("user-1");

    if (!student) return <div>Student not found</div>;

    return (
        <div>
            <PageHeader
                title={`Welcome back, ${student.name.split(' ')[0]}!`}
                description="Here's a snapshot of your career journey."
            />
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
                <StatsCard title="Recommended" value={recommendedOpportunities.length} icon={<Star />} description="New opportunities for you"/>
                <StatsCard title="Applied" value={student.appliedInternships} icon={<Briefcase />} description="Total applications submitted" />
                <StatsCard title="Workshops" value={student.completedWorkshops} icon={<CheckCircle />} description="Completed skill workshops" />
                <StatsCard title="Pending Apps" value={1} icon={<Clock />} description="Awaiting response"/>
            </div>

            <div className="grid gap-8 lg:grid-cols-2">
                 <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">Top Recommendations</CardTitle>
                        <CardDescription>Your most relevant opportunities.</CardDescription>
                    </CardHeader>
                    <CardContent>
                       <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>Title</TableHead>
                              <TableHead>Company</TableHead>
                              <TableHead className="text-right">Relevance</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {recommendedOpportunities.slice(0, 3).map(opp => (
                                <TableRow key={opp.id}>
                                    <TableCell className="font-medium">{opp.title}</TableCell>
                                    <TableCell>{opp.company}</TableCell>
                                    <TableCell className="text-right">
                                        <Badge variant={opp.relevanceScore > 90 ? "default" : "secondary"}>
                                            {opp.relevanceScore}%
                                        </Badge>
                                    </TableCell>
                                </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                         <Button asChild variant="link" className="mt-4 px-0">
                            <Link href="/student/recommendations">
                                View All Recommendations <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">Your Skills</CardTitle>
                        <CardDescription>Your current skill proficiency levels.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={chartData} layout="vertical" margin={{ left: 10, right: 10 }}>
                                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                                <XAxis type="number" hide />
                                <YAxis dataKey="name" type="category" tickLine={false} axisLine={false} tickMargin={10} width={80}/>
                                <Bar dataKey="value" radius={[0, 4, 4, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
