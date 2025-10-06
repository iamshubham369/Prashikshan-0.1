
'use client';

import { PageHeader } from "@/components/shared/page-header";
import { StatsCard } from "@/components/shared/stats-card";
import { ArrowRight, Briefcase, Check, FilePlus, Users } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { opportunities, applications, getIndustry } from "@/lib/data";

export default function IndustryDashboardPage() {
  const industryUser = getIndustry('user-3')!;
  const postedOpportunities = opportunities.filter(o => o.postedBy === industryUser.id);
  const postedOpportunityIds = new Set(postedOpportunities.map(o => o.id));
  const relevantApplications = applications.filter(a => postedOpportunityIds.has(a.opportunityId));

  return (
    <div>
      <PageHeader
        title={`Welcome to ${industryUser.company}`}
        description="Here's an overview of your recruitment activity."
      />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-8">
        <StatsCard
          title="Posted Opportunities"
          value={postedOpportunities.length}
          icon={<Briefcase />}
        />
        <StatsCard
          title="Total Applications"
          value={relevantApplications.length}
          icon={<Users />}
          description="Received for your roles"
        />
        <StatsCard
          title="Selected Students"
          value={relevantApplications.filter(a => a.status === 'Selected').length}
          icon={<Check />}
          description="Candidates hired"
        />
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="font-headline">Recent Opportunities</CardTitle>
              <CardDescription>
                Your most recently posted roles.
              </CardDescription>
            </div>
             <Button asChild variant="secondary">
                <Link href="/industry/applications">Manage Applications</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Opportunity</TableHead>
                  <TableHead>Applicants</TableHead>
                  <TableHead className="text-right">Type</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {postedOpportunities.slice(0,3).map(opp => {
                  const applicantCount = relevantApplications.filter(a => a.opportunityId === opp.id).length;
                  return (
                    <TableRow key={opp.id}>
                        <TableCell className="font-medium">{opp.title}</TableCell>
                        <TableCell>{applicantCount}</TableCell>
                        <TableCell className="text-right"><Badge variant="outline">{opp.type}</Badge></TableCell>
                    </TableRow>
                )})}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
            <Button asChild>
              <Link href="/industry/post-opportunity">
                Post New Opportunity <FilePlus className="ml-auto h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/industry/matches">
                View Student Matches <Users className="ml-auto h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
