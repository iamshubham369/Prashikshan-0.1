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
import { applications, getOpportunity, getStudent } from "@/lib/data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { MoreHorizontal, Check, X, Award, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ApplicationStatus } from "@/lib/types";


const statusColors: Record<ApplicationStatus, "default" | "secondary" | "destructive"> = {
    Pending: "secondary",
    Selected: "default",
    Rejected: "destructive",
    Completed: "default",
}

export default function IndustryApplicationsPage() {
    // In a real app, this would be filtered by the logged-in industry user's opportunities
  const industryApplications = applications;

  return (
    <div>
      <PageHeader
        title="Application Management"
        description="Review and manage applications for your opportunities."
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
                <TableHead><span className="sr-only">Actions</span></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {industryApplications.map((app) => {
                const student = getStudent(app.studentId);
                const opportunity = getOpportunity(app.opportunityId);
                if (!student || !opportunity) return null;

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
                    <TableCell>{opportunity.title}</TableCell>
                    <TableCell>{new Date(app.appliedDate).toLocaleDateString()}</TableCell>
                     <TableCell>
                      <Badge variant={statusColors[app.status]} className={app.status === 'Completed' ? 'bg-green-500/20 text-green-700 border-green-500/30 hover:bg-green-500/30' : ''}>{app.status}</Badge>
                    </TableCell>
                    <TableCell className="text-right">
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
                                {app.status === 'Completed' && (
                                    <DropdownMenuItem disabled>
                                        <CheckCircle className="mr-2 h-4 w-4" />
                                        Completed
                                    </DropdownMenuItem>
                                )}
                            </DropdownMenuContent>
                        </DropdownMenu>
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
