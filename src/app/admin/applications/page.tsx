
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
import { MoreHorizontal, Check, X, BookOpen, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { applications as allApplications, opportunities as allOpportunities, getStudent, getOpportunity } from "@/lib/data";
import type { ApplicationStatus } from "@/lib/types";
import Link from 'next/link';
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

    const applications = useMemo(() => {
        if (!opportunityId) {
            return allApplications;
        }
        return allApplications.filter(app => app.opportunityId === opportunityId);
    }, [opportunityId]);

    const opportunity = useMemo(() => {
        return opportunityId ? getOpportunity(opportunityId) : null;
    }, [opportunityId]);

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
              {applications.map((app) => {
                const student = getStudent(app.studentId);
                const opp = getOpportunity(app.opportunityId);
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
