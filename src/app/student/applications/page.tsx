
'use client';

import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import type { Application, ApplicationStatus, Opportunity } from "@/lib/types";
import { Edit, FileText, Lightbulb, Trash2, BookOpen, Loader2 } from "lucide-react";
import Link from "next/link";
import { useUser, useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, where } from "firebase/firestore";

const statusColors: Record<ApplicationStatus, "default" | "secondary" | "destructive"> = {
    Pending: "secondary",
    Selected: "default",
    Rejected: "destructive",
    Completed: "default",
}

const applicationTips = [
    {
        icon: <Edit className="size-6 text-primary" />,
        title: "Tailor Your Resume",
        description: "Customize your resume for each job by highlighting the skills and experiences that are most relevant to the opportunity's requirements.",
        href: "/blog/tailor-your-resume"
    },
    {
        icon: <FileText className="size-6 text-primary" />,
        title: "Write a Strong Cover Letter",
        description: "A well-written cover letter can make you stand out. Explain why you're a great fit for the role and passionate about the company.",
        href: "/blog/write-a-strong-cover-letter"
    },
    {
        icon: <Lightbulb className="size-6 text-primary" />,
        title: "Prepare for Interviews",
        description: "Research the company, practice common interview questions, and prepare thoughtful questions to ask the interviewer.",
        href: "/blog/prepare-for-interviews"
    }
]

export default function ApplicationsPage() {
  const { user } = useUser();
  const firestore = useFirestore();

  const applicationsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(collection(firestore, "applications"), where("studentId", "==", user.uid));
  }, [firestore, user]);
  const { data: studentApplications, isLoading: applicationsLoading } = useCollection<Application>(applicationsQuery);
  
  const opportunitiesRef = useMemoFirebase(() => collection(firestore, "opportunities"), [firestore]);
  const { data: opportunities, isLoading: opportunitiesLoading } = useCollection<Opportunity>(opportunitiesRef);

  const getOpportunity = (id: string) => opportunities?.find(o => o.id === id);

  const isLoading = applicationsLoading || opportunitiesLoading;

  return (
    <div>
      <PageHeader
        title="My Applications"
        description="Track the status of all your submitted applications."
      />
      <Card>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="flex items-center justify-center p-8">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Opportunity</TableHead>
                  <TableHead>Company</TableHead>
                  <TableHead>Date Applied</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {studentApplications && studentApplications.length > 0 ? studentApplications.map((app) => {
                  const opportunity = getOpportunity(app.opportunityId);
                  if (!opportunity) return <TableRow key={app.id}><TableCell colSpan={5}>Loading opportunity data...</TableCell></TableRow>;
                  return (
                    <TableRow key={app.id}>
                      <TableCell className="font-medium">{opportunity.title}</TableCell>
                      <TableCell>{opportunity.company}</TableCell>
                      <TableCell>{new Date(app.appliedDate).toLocaleDateString()}</TableCell>
                      <TableCell>
                        <Badge variant={statusColors[app.status]} className={app.status === 'Completed' ? 'bg-green-500/20 text-green-700 border-green-500/30 hover:bg-green-500/30' : ''}>{app.status}</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                              <Button variant="outline" size="sm" asChild>
                                  <Link href={`/student/applications/${app.id}/logbook`}>
                                      <BookOpen className="mr-2 h-4 w-4" />
                                      Logbook
                                  </Link>
                              </Button>
                              <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive">
                                  <Trash2 className="h-4 w-4" />
                                  <span className="sr-only">Withdraw Application</span>
                              </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  )
                }) : (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center h-24">You haven't applied to any opportunities yet.</TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <div className="mt-12">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-8">
            <h2 className="text-2xl font-bold font-headline tracking-tighter sm:text-3xl">Application Pro Tips</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-lg/relaxed">
                Expert advice to help you stand out and land your dream opportunity.
            </p>
        </div>
         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {applicationTips.map(tip => (
                <Link key={tip.title} href={tip.href} className="group">
                    <Card className="h-full transition-all duration-300 ease-in-out group-hover:border-primary group-hover:shadow-lg group-hover:-translate-y-1">
                        <CardHeader className="items-center text-center">
                            <div className="p-3 rounded-full bg-primary/10 w-fit">
                                {tip.icon}
                            </div>
                            <CardTitle className="font-headline pt-2">{tip.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground text-center">{tip.description}</p>
                        </CardContent>
                    </Card>
                </Link>
            ))}
        </div>
      </div>
    </div>
  );
}
