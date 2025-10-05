
'use client';

import { PageHeader } from "@/components/shared/page-header";
import { StatsCard } from "@/components/shared/stats-card";
import { ArrowRight, BarChart, Check, Users, Loader2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useUser, useFirestore, useDoc, useCollection, useMemoFirebase } from "@/firebase";
import { doc, collection, query, where, getDocs } from "firebase/firestore";
import type { Faculty, Student, Application } from "@/lib/types";
import { useEffect, useState } from "react";

export default function FacultyDashboardPage() {
    const { user } = useUser();
    const firestore = useFirestore();

    const [departmentApplications, setDepartmentApplications] = useState<Application[]>([]);
    const [appsLoading, setAppsLoading] = useState(true);

    const facultyProfileRef = useMemoFirebase(() => {
        if (!user) return null;
        return doc(firestore, 'users', user.uid, 'facultyProfiles', user.uid);
    }, [firestore, user]);
    const { data: faculty, isLoading: facultyLoading } = useDoc<Faculty>(facultyProfileRef);

    const studentsQuery = useMemoFirebase(() => {
        if (!faculty) return null;
        return query(collection(firestore, 'users'), where('role', '==', 'student'), where('department', '==', faculty.department));
    }, [firestore, faculty]);
    const { data: students, isLoading: studentsLoading } = useCollection<Student>(studentsQuery);
    
    useEffect(() => {
        if (!students) return;

        const fetchApplications = async () => {
            if (students.length === 0) {
                setDepartmentApplications([]);
                setAppsLoading(false);
                return;
            }
            
            // Firestore 'in' query supports up to 30 elements.
            // For this app, we'll assume departments are smaller than 30.
            // In a real-world large-scale app, this would require pagination or a different data model.
            if (students.length > 30) {
                console.warn("Department has more than 30 students. Application query will be truncated.");
            }

            const studentIds = students.map(s => s.id).slice(0, 30);
            const appsQuery = query(collection(firestore, 'applications'), where('studentId', 'in', studentIds));
            
            try {
                const querySnapshot = await getDocs(appsQuery);
                const apps = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Application));
                setDepartmentApplications(apps);
            } catch (error) {
                console.error("Error fetching department applications:", error);
            } finally {
                setAppsLoading(false);
            }
        };

        fetchApplications();
    }, [students, firestore]);


    const isLoading = facultyLoading || studentsLoading || appsLoading;

    if (isLoading || !faculty || !students) {
        return <div className="flex items-center justify-center p-8"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
    }

    return (
        <div>
            <PageHeader
                title={`Welcome, ${faculty.name}`}
                description={`Here's what's happening in the ${faculty.department} department.`}
            />

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
                <StatsCard title="Total Students" value={students.length} icon={<Users />} />
                <StatsCard title="Students Recommended" value={0} icon={<Check />} description="For new opportunities" />
                <StatsCard title="Total Applications" value={departmentApplications.length} icon={<BarChart />} description="Across all students" />
                <StatsCard title="Completed Activities" value={departmentApplications.filter(a => a.status === 'Completed').length} icon={<Check />} description="Internships & workshops" />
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
                            {students.slice(0, 4).map(student => {
                                const studentApps = departmentApplications.filter(a => a.studentId === student.id).length;
                                return (
                                <div key={student.id} className="flex items-center">
                                    <Avatar className="h-9 w-9">
                                        <AvatarImage src={student.avatarUrl} alt={student.name} />
                                        <AvatarFallback>{student.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <div className="ml-4 space-y-1">
                                        <p className="text-sm font-medium leading-none">{student.name}</p>
                                        <p className="text-sm text-muted-foreground">{student.email}</p>
                                    </div>
                                    <div className="ml-auto font-medium">Applied to {studentApps}</div>
                                </div>
                            )})}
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
