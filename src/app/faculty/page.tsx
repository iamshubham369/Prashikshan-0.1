
import { PageHeader } from "@/components/shared/page-header";
import { StatsCard } from "@/components/shared/stats-card";
import { getFaculty, getStudentsByDepartment } from "@/lib/data";
import { ArrowRight, BarChart, Check, Users } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function FacultyDashboardPage() {
    const faculty = getFaculty("user-2");
    if (!faculty) return null;

    const students = getStudentsByDepartment(faculty.department);

    return (
        <div>
            <PageHeader
                title={`Welcome, ${faculty.name}`}
                description={`Here's what's happening in the ${faculty.department} department.`}
            />

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
                <StatsCard title="Total Students" value={students.length} icon={<Users />} />
                <StatsCard title="Students Recommended" value={5} icon={<Check />} description="For new opportunities" />
                <StatsCard title="Total Applications" value={12} icon={<BarChart />} description="Across all students" />
                <StatsCard title="Completed Activities" value={8} icon={<Check />} description="Internships & workshops" />
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
                <Card className="lg:col-span-2">
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                            <CardTitle className="font-headline">Student Activity</CardTitle>
                            <CardDescription>Recent applications and recommendations.</CardDescription>
                        </div>
                        <Button asChild variant="secondary">
                            <Link href="/faculty/students">View All Students</Link>
                        </Button>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {students.slice(0, 4).map(student => (
                                <div key={student.id} className="flex items-center">
                                    <Avatar className="h-9 w-9">
                                        <AvatarImage src={student.avatarUrl} alt={student.name} />
                                        <AvatarFallback>{student.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <div className="ml-4 space-y-1">
                                        <p className="text-sm font-medium leading-none">{student.name}</p>
                                        <p className="text-sm text-muted-foreground">{student.email}</p>
                                    </div>
                                    <div className="ml-auto font-medium">Applied to {student.appliedInternships}</div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">Quick Actions</CardTitle>
                    </CardHeader>
                    <CardContent className="grid gap-4">
                        <Button asChild>
                            <Link href="/faculty/students">Recommend Students <ArrowRight className="ml-auto h-4 w-4"/></Link>
                        </Button>
                        <Button asChild variant="outline">
                            <Link href="/faculty/analytics">View Analytics <ArrowRight className="ml-auto h-4 w-4"/></Link>
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
