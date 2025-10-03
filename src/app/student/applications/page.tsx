import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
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
import { applications, getOpportunity } from "@/lib/data";
import type { ApplicationStatus } from "@/lib/types";
import { Trash2 } from "lucide-react";

const statusColors: Record<ApplicationStatus, "default" | "secondary" | "destructive"> = {
    Pending: "secondary",
    Selected: "default",
    Rejected: "destructive"
}

export default function ApplicationsPage() {
  const studentApplications = applications.filter(app => app.studentId === 'user-1');

  return (
    <div>
      <PageHeader
        title="My Applications"
        description="Track the status of all your submitted applications."
      />
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Opportunity</TableHead>
                <TableHead>Company</TableHead>
                <TableHead>Date Applied</TableHead>
                <TableHead>Status</TableHead>
                <TableHead><span className="sr-only">Actions</span></TableHead>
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
                        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive">
                            <Trash2 className="h-4 w-4" />
                            <span className="sr-only">Withdraw Application</span>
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
