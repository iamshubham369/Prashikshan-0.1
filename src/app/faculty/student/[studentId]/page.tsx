
'use client';

import { notFound, useParams } from 'next/navigation';
import Link from 'next/link';
import { PageHeader } from '@/components/shared/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import type { Application, ApplicationStatus, Student, Opportunity } from '@/lib/types';
import { ArrowLeft, BookOpen, Award, CheckCircle, X, Check, Loader2 } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { MoreHorizontal } from 'lucide-react';
import { useDoc, useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { doc, collection, query, where } from 'firebase/firestore';

const statusColors: Record<ApplicationStatus, "default" | "secondary" | "destructive"> = {
    Pending: "secondary",
    Selected: "default",
    Rejected: "destructive",
    Completed: "default"
}

export default function FacultyStudentDetailPage() {
  const params = useParams();
  const studentId = params.studentId as string;
  const firestore = useFirestore();

  const studentProfileRef = useMemoFirebase(() => {
    if (!studentId) return null;
    return doc(firestore, 'users', studentId, 'studentProfiles', studentId);
  }, [firestore, studentId]);
  const { data: student, isLoading: isStudentLoading } = useDoc<Student>(studentProfileRef);

  const applicationsQuery = useMemoFirebase(() => {
    if (!studentId) return null;
    return query(collection(firestore, 'applications'), where('studentId', '==', studentId));
  }, [firestore, studentId]);
  const { data: studentApplications, isLoading: areApplicationsLoading } = useCollection<Application>(applicationsQuery);

  const opportunitiesRef = useMemoFirebase(() => collection(firestore, 'opportunities'), [firestore]);
  const { data: opportunities, isLoading: areOpportunitiesLoading } = useCollection<Opportunity>(opportunitiesRef);
  
  const getOpportunity = (id: string) => opportunities?.find(o => o.id === id);
  const isLoading = isStudentLoading || areApplicationsLoading || areOpportunitiesLoading;

  if (isLoading) {
    return <div className="flex items-center justify-center p-8"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  }

  if (!student) {
    notFound();
  }

  return (
    <div>
        <div className="flex items-center gap-4 mb-8">
            <Button asChild variant="outline" size="icon">
                <Link href="/faculty/students">
                    <ArrowLeft className="h-4 w-4" />
                </Link>
            </Button>
             <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10">
                    <AvatarImage src={student.avatarUrl} alt={student.name} />
                    <AvatarFallback>{student.name?.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                    <h1 className="text-2xl font-bold font-headline">{student.name}</h1>
                    <p className="text-muted-foreground">{student.email}</p>
                </div>
            </div>
        </div>

      <Card>
        <CardHeader>
            <CardTitle className="font-headline">Application History</CardTitle>
            <CardDescription>Review all applications and logbook entries for {student.name}.</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Opportunity</TableHead>
                <TableHead>Company</TableHead>
                <TableHead>Date Applied</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {studentApplications && studentApplications.length > 0 ? studentApplications.map((app) => {
                const opportunity = getOpportunity(app.opportunityId);
                if (!opportunity) return null;
                return (
                  <TableRow key={app.id}>
                    <TableCell className="font-medium">{opportunity.title}</TableCell>
                    <TableCell>{opportunity.company}</TableCell>
                    <TableCell>{new Date(app.appliedDate).toLocaleDateString()}</TableCell>
                    <TableCell>
                      <Badge variant={statusColors[app.status]} className={app.status === 'Completed' ? 'bg-green-500/20 text-green-700 border-green-500/30 hover:bg-green-500/30' : ''}>{app.status}</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                        <div className="flex justify-end items-center gap-2">
                            <Button variant="outline" size="sm" asChild>
                                <Link href={`/student/applications/${app.id}/logbook`}>
                                    <BookOpen className="mr-2 h-4 w-4" />
                                    View Logbook
                                </Link>
                            </Button>
                             <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" size="icon">
                                        <MoreHorizontal className="h-4 w-4" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent>
                                     <DropdownMenuItem>
                                        <Check className="mr-2 h-4 w-4" />
                                        Select
                                    </DropdownMenuItem>
                                    <DropdownMenuItem>
                                        <X className="mr-2 h-4 w-4" />
                                        Reject
                                    </DropdownMenuItem>
                                    {app.status === 'Selected' && opportunity.credits && (
                                         <DropdownMenuItem>
                                            <Award className="mr-2 h-4 w-4" />
                                            Award Credits
                                        </DropdownMenuItem>
                                    )}
                                    {app.status === 'Completed' && (
                                        <DropdownMenuItem disabled>
                                            <CheckCircle className="mr-2 h-4 w-4" />
                                            Credits Awarded
                                        </DropdownMenuItem>
                                    )}
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    </TableCell>
                  </TableRow>
                )
              }) : (
                <TableRow>
                    <TableCell colSpan={5} className="text-center h-24">This student has not submitted any applications yet.</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
