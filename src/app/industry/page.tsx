
'use client';

import { PageHeader } from "@/components/shared/page-header";
import { StatsCard } from "@/components/shared/stats-card";
import { ArrowRight, Briefcase, Check, FilePlus, Users, Loader2 } from "lucide-react";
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
import { useUser, useFirestore, useDoc, useCollection, useMemoFirebase } from "@/firebase";
import { doc, collection, query, where } from "firebase/firestore";
import type { Industry, Opportunity, Application } from "@/lib/types";

export default function IndustryDashboardPage() {
  const { user } = useUser();
  const firestore = useFirestore();

  const industryProfileRef = useMemoFirebase(() => {
    if (!user) return null;
    return doc(firestore, 'users', user.uid, 'industryProfiles', user.uid);
  }, [firestore, user]);
  const { data: industryUser, isLoading: industryLoading } = useDoc<Industry>(industryProfileRef);

  const opportunitiesQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(collection(firestore, 'opportunities'), where('postedBy', '==', user.uid));
  }, [firestore, user]);
  const { data: postedOpportunities, isLoading: opportunitiesLoading } = useCollection<Opportunity>(opportunitiesQuery);

  // Note: Firestore doesn't support 'in' queries on different fields in the same query.
  // We fetch all applications and filter client-side. For large scale apps, this would be optimized.
  const allApplicationsQuery = useMemoFirebase(() => collection(firestore, 'applications'), [firestore]);
  const { data: allApplications, isLoading: applicationsLoading } = useCollection<Application>(allApplicationsQuery);
  
  const relevantApplications = useMemoFirebase(() => {
    if (!postedOpportunities || !allApplications) return [];
    const opportunityIds = new Set(postedOpportunities.map(o => o.id));
    return allApplications.filter(app => opportunityIds.has(app.opportunityId));
  }, [postedOpportunities, allApplications]);


  const isLoading = industryLoading || opportunitiesLoading || applicationsLoading;

  if (isLoading || !industryUser || !postedOpportunities || !relevantApplications) {
    return <div className="flex items-center justify-center p-8"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  }

  return (
    <div>
      <PageHeader
        title={`Welcome to ${industryUser.companyName}`}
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
