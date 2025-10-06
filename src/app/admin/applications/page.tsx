
'use client';

import { useSearchParams } from 'next/navigation';
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { MoreHorizontal, Check, X, BookOpen, Award, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ApplicationStatus, Application, Opportunity, Student } from "@/lib/types";
import Link from 'next/link';
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection, query, where, doc } from 'firebase/firestore';
import { useMemo } from 'react';

const statusColors: Record<ApplicationStatus, "default" | "secondary" | "destructive"> = {
    Pending: "secondary",
    Selected: "default",
    Rejected: "destructive",
    Completed: "default"
}

export default function AdminApplicationsPage() {
    const searchParams = useSearchParams();
    const opportunityId = searchParams.get('opportunityId');
    const firestore = useFirestore();

    const applicationsQuery = useMemoFirebase(() => {
        if (opportunityId) {
            return query(collection(firestore, 'applications'), where('opportunityId', '==', opportunityId));
        }
        return collection(firestore, 'applications');
    }, [firestore, opportunityId]);

    const { data: applications, isLoading: applicationsLoading } = useCollection<Application>(applicationsQuery);

    const opportunitiesQuery = useMemoFirebase(() => collection(firestore, 'opportunities'), [firestore]);
    const { data: opportunities, isLoading: opportunitiesLoading } = useCollection<Opportunity>(opportunitiesQuery);

    const usersQuery = useMemoFirebase(() => collection(firestore, 'users'), [firestore]);
    const { data: users, isLoading: usersLoading } = useCollection<Student>(usersQuery);

    const opportunity = useMemo(() => {
        if (!opportunities) return null;
        return opportunityId ? opportunities.find(o => o.id === opportunityId) : null;
    }, [opportunities, opportunityId]);

    const getStudent = (studentId: string) => users?.find(u => u.id === studentId);
    
    const isLoading = applicationsLoading || opportunitiesLoading || usersLoading;

    if (isLoading) {
        return <div className="flex items-center justify-center p-8"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
    }
    
    // If filtering by a specific opportunity, but that opportunity doesn't exist or isn't found.
    if (opportunityId && !opportunity) {
        return <div className="text-center p-8">Opportunity not found.</div>
    }

  return (
    <div>
      <PageHeader
        title={opportunity ? `Applications for ${opportunity.title}` : "All Applications"}
        description="Review and manage all applications across the platform."
      />
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Applicant</TableHead>
                <TableHead>Opportunity</TableHead>
                <TableHead>Date Applied</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {applications && applications.map((app) => {
                const student = getStudent(app.studentId);
                const opp = opportunities?.find(o => o.id === app.opportunityId);
                if (!student || !opp) return null;

                return (
                  <TableRow key={app.id}>
                    <TableCell>
                         <div className="flex items-center gap-3">
                            <Avatar className="h-9 w-9">
                                <AvatarImage src={student.avatarUrl} alt={student.name} />
                                <AvatarFallback>{student.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                                <div className="font-medium">{student.name}</div>
                                <div className="text-sm text-muted-foreground">{student.email}</div>
                            </div>
                        </div>
                    </TableCell>
                    <TableCell>{opp.title}</TableCell>
                    <TableCell>{new Date(app.appliedDate).toLocaleDateString()}</TableCell>
                     <TableCell>
                      <Badge variant={statusColors[app.status]} className={app.status === 'Completed' ? 'bg-green-500/20 text-green-700 border-green-500/30 hover:bg-green-500/30' : ''}>{app.status}</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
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
                                    {app.status === 'Selected' && opp.credits && (
                                         <DropdownMenuItem>
                                            <Award className="mr-2 h-4 w-4" />
                                            Award Credits
                                        </DropdownMenuItem>
                                    )}
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
