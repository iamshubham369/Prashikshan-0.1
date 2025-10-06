
'use client';

import { PageHeader } from "@/components/shared/page-header";
import { StatsCard } from "@/components/shared/stats-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ArrowRight, Briefcase, CheckCircle, Clock, Star, Target, User } from "lucide-react";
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
import { applications, recommendedOpportunities, users } from "@/lib/data";
import type { Student } from "@/lib/types";


export default function StudentDashboardPage() {
    const student = users.find(u => u.id === 'user-1') as Student;

    if (!student) return <div>Loading...</div>;

    const studentApplications = applications.filter(a => a.studentId === student.id);
    const engagementPoints = (student.appliedInternships * 5) + (student.completedWorkshops * 10);
    const progress = Math.min(engagementPoints / 100 * 100, 100);

    const skillGapData = recommendedOpportunities.reduce((acc, opp) => {
        opp.skillGap.forEach(skill => {
            const existing = acc.find(item => item.skill === skill);
            if (existing) {
            existing.count++;
            } else {
            acc.push({ skill, count: 1 });
            }
        });
        return acc;
    }, [] as { skill: string; count: number }[]).sort((a, b) => b.count - a.count).slice(0, 3);


    return (
        <div>
            <PageHeader
                title={`Welcome back, ${student.name.split(' ')[0]}!`}
                description="Here's a snapshot of your career journey."
            />
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
                <StatsCard title="Recommended" value={recommendedOpportunities.length} icon={<Star />} description="New opportunities for you"/>
                <StatsCard title="Applied" value={studentApplications.length} icon={<Briefcase />} description="Total applications submitted" />
                <StatsCard title="Workshops" value={student.completedWorkshops} icon={<CheckCircle />} description="Completed skill workshops" />
                <StatsCard title="Pending Apps" value={studentApplications.filter(a => a.status === 'Pending').length} icon={<Clock />} description="Awaiting response"/>
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
                 <Card className="lg:col-span-2">
                    <CardHeader>
                        <CardTitle className="font-headline">Top Recommendations</CardTitle>
                        <CardDescription>Your most relevant opportunities based on your skills.</CardDescription>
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
                            {recommendedOpportunities.slice(0, 4).map(opp => (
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
                <div className="space-y-8">
                     <Card>
                        <CardHeader>
                            <CardTitle className="font-headline flex items-center gap-2"><User className="size-5" /> Complete Your Profile</CardTitle>
                            <CardDescription>Add your skills and interests to get better recommendations.</CardDescription>
                        </CardHeader>
                        <CardContent>
                           <Button asChild>
                                <Link href="/profile">
                                    Go to Profile <ArrowRight className="ml-2 h-4 w-4" />
                                </Link>
                           </Button>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline">Engagement Progress</CardTitle>
                            <CardDescription>Your activity on the platform earns you points.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-medium text-muted-foreground">Level 1</span>
                                <span className="text-sm font-bold">{engagementPoints} / 100 Points</span>
                            </div>
                            <Progress value={progress} className="w-full" />
                            <p className="text-xs text-muted-foreground mt-2">Gain points by applying for opportunities and completing workshops.</p>
                        </CardContent>
                    </Card>
                     <Card>
                        <CardHeader>
                            <CardTitle className="font-headline flex items-center gap-2">
                                <Target className="size-5"/>
                                Top Skill Gaps
                            </CardTitle>
                            <CardDescription>Skills you need for your top recommended jobs.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {skillGapData.map(item => (
                                    <div key={item.skill} className="flex justify-between items-center">
                                        <span className="font-medium">{item.skill}</span>
                                        <Badge variant="destructive">Needed in {item.count} jobs</Badge>
                                    </div>
                                ))}
                            </div>
                            <Button asChild variant="link" className="mt-4 px-0">
                                <Link href="/student/skill-gap">
                                    Full Skill Gap Analysis <ArrowRight className="ml-2 h-4 w-4" />
                                </Link>
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
