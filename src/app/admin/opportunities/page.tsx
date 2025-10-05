
'use client';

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
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { MoreHorizontal, FilePlus, Trash, Users, Loader2 } from "lucide-react";
import Link from "next/link";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection, query, where } from 'firebase/firestore';
import type { Opportunity, Application } from "@/lib/types";

export default function AdminOpportunitiesPage() {
  const firestore = useFirestore();

  const opportunitiesQuery = useMemoFirebase(() => collection(firestore, 'opportunities'), [firestore]);
  const { data: opportunities, isLoading: opportunitiesLoading } = useCollection<Opportunity>(opportunitiesQuery);

  const applicationsQuery = useMemoFirebase(() => collection(firestore, 'applications'), [firestore]);
  const { data: applications, isLoading: applicationsLoading } = useCollection<Application>(applicationsQuery);

  const isLoading = opportunitiesLoading || applicationsLoading;

  if (isLoading) {
    return <div className="flex items-center justify-center p-8"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  }

  return (
    <div>
      <PageHeader
        title="Opportunity Management"
        description="Review, edit, or delete any opportunity on the platform."
      >
        <Button>
            <FilePlus className="mr-2 h-4 w-4"/>
            Add Opportunity
        </Button>
      </PageHeader>
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Company</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Applications</TableHead>
                <TableHead><span className="sr-only">Actions</span></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {opportunities && opportunities.map((opp) => {
                const appCount = applications?.filter(a => a.opportunityId === opp.id).length || 0;
                return (
                <TableRow key={opp.id}>
                  <TableCell className="font-medium">{opp.title}</TableCell>
                  <TableCell>{opp.companyName}</TableCell>
                   <TableCell>
                    <Badge variant="outline">{opp.type}</Badge>
                  </TableCell>
                   <TableCell>
                      <Button variant="link" asChild className="p-0 h-auto">
                        <Link href={`/admin/applications?opportunityId=${opp.id}`}>
                            <Users className="mr-2 h-4 w-4" />
                            {appCount}
                        </Link>
                      </Button>
                  </TableCell>
                  <TableCell className="text-right">
                     <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon">
                                    <MoreHorizontal className="h-4 w-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                <DropdownMenuItem>Edit Opportunity</DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem className="text-destructive">
                                    <Trash className="mr-2 h-4 w-4" />
                                    Delete
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                  </TableCell>
                </TableRow>
              )})}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

    