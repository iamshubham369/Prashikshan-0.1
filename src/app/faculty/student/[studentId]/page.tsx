
import { notFound } from 'next/navigation';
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
import { applications, getStudent, getOpportunity } from '@/lib/data';
import type { ApplicationStatus } from '@/lib/types';
import { ArrowLeft, BookOpen } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';


const statusColors: Record<ApplicationStatus, "default" | "secondary" | "destructive"> = {
    Pending: "secondary",
    Selected: "default",
    Rejected: "destructive"
}


export default function FacultyStudentDetailPage({ params }: { params: { studentId: string } }) {
  const student = getStudent(params.studentId);

  if (!student) {
    notFound();
  }

  const studentApplications = applications.filter(app => app.studentId === student.id);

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
                    <AvatarFallback>{student.name.charAt(0)}</AvatarFallback>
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
              {studentApplications.map((app) => {
                const opportunity = getOpportunity(app.opportunityId);
                if (!opportunity) return null;
                return (
                  <TableRow key={app.id}>
                    <TableCell className="font-medium">{opportunity.title}</TableCell>
                    <TableCell>{opportunity.company}</TableCell>
                    <TableCell>{new Date(app.appliedDate).toLocaleDateString()}</TableCell>
                    <TableCell>
                      <Badge variant={statusColors[app.status]}>{app.status}</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                       <Button variant="outline" size="sm" asChild>
                            <Link href={`/student/applications/${app.id}/logbook`}>
                                <BookOpen className="mr-2 h-4 w-4" />
                                View Logbook
                            </Link>
                        </Button>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
