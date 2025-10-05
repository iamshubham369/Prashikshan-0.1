
'use client';

import { useState, useEffect } from 'react';
import { notFound, useParams } from 'next/navigation';
import Link from 'next/link';
import { PageHeader } from '@/components/shared/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { getApplication, getOpportunity, applications as allApplications } from '@/lib/data';
import type { Application, Opportunity, LogbookEntry } from '@/lib/types';
import { ArrowLeft, Save, PlusCircle, Calendar, Trash2, Sparkles, Loader2 } from 'lucide-react';
import { nanoid } from 'nanoid';
import { generateLogbookReport } from '@/ai/flows/generate-logbook-report';

export default function LogbookPage() {
  const { toast } = useToast();
  const params = useParams();
  const applicationId = params.id as string;

  const [application, setApplication] = useState<Application | null | undefined>(undefined);
  const [opportunity, setOpportunity] = useState<Opportunity | null | undefined>(undefined);
  const [logEntries, setLogEntries] = useState<LogbookEntry[]>([]);
  const [newEntry, setNewEntry] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedReport, setGeneratedReport] = useState('');

  useEffect(() => {
    const app = getApplication(applicationId);
    setApplication(app);
    if (app) {
      const opp = getOpportunity(app.opportunityId);
      setOpportunity(opp);
      setLogEntries(app.logbook.sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
    }
  }, [applicationId]);
  
  const handleAddEntry = () => {
    if (!newEntry.trim()) {
        toast({ variant: 'destructive', title: 'Entry cannot be empty.' });
        return;
    }
    const newLog: LogbookEntry = {
        id: `log-${nanoid()}`,
        date: new Date().toISOString(),
        content: newEntry.trim(),
    }
    
    const updatedEntries = [newLog, ...logEntries];
    setLogEntries(updatedEntries);

    // This is a mock update for the in-memory data
    const appIndex = allApplications.findIndex(a => a.id === applicationId);
    if(appIndex > -1) {
        allApplications[appIndex].logbook = updatedEntries;
    }

    setNewEntry('');
    toast({ title: "Logbook entry saved!" });
  }

  const handleDeleteEntry = (entryId: string) => {
    const updatedEntries = logEntries.filter(entry => entry.id !== entryId);
    setLogEntries(updatedEntries);
     // This is a mock update for the in-memory data
    const appIndex = allApplications.findIndex(a => a.id === applicationId);
    if(appIndex > -1) {
        allApplications[appIndex].logbook = updatedEntries;
    }
    toast({ title: "Entry deleted." });
  }

  const handleGenerateReport = async () => {
    if (logEntries.length === 0) {
      toast({ variant: 'destructive', title: 'Logbook is empty', description: 'Please add at least one entry before generating a report.' });
      return;
    }

    setIsGenerating(true);
    setGeneratedReport('');

    try {
      const reportContent = await generateLogbookReport({ logEntries });
      setGeneratedReport(reportContent);
    } catch(e) {
        console.error(e);
        toast({ variant: 'destructive', title: 'Report Generation Failed', description: 'The AI could not generate a report. Please try again.' });
    } finally {
        setIsGenerating(false);
    }

  }


  if (application === undefined) {
    return <div>Loading...</div>;
  }

  if (!application || !opportunity) {
    notFound();
  }

  return (
    <div>
      <PageHeader
        title={`Logbook: ${opportunity.title}`}
        description={`Track your progress for the internship at ${opportunity.company}.`}
      >
        <Button asChild variant="outline">
          <Link href="/student/applications">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Applications
          </Link>
        </Button>
      </PageHeader>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Activity Log</CardTitle>
                    <CardDescription>A chronological record of your work and accomplishments.</CardDescription>
                </CardHeader>
                <CardContent>
                    {logEntries.length > 0 ? (
                        <div className="space-y-6 border-l-2 border-border pl-6 ml-3">
                            {logEntries.map(entry => (
                                <div key={entry.id} className="relative">
                                    <div className="absolute -left-[31px] top-1 h-2 w-2 rounded-full bg-primary" />
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                            <Calendar className="size-4" />
                                            <span>{new Date(entry.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                                        </div>
                                         <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive" onClick={() => handleDeleteEntry(entry.id)}>
                                            <Trash2 className="size-4" />
                                        </Button>
                                    </div>
                                    <p className="mt-2 text-foreground">{entry.content}</p>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-8">
                            <p className="text-muted-foreground">No logbook entries yet.</p>
                            <p className="text-sm text-muted-foreground">Add your first entry to start tracking your progress!</p>
                        </div>
                    )}
                </CardContent>
            </Card>

            {isGenerating && (
                <Card>
                    <CardContent className="p-6 text-center">
                        <div className="flex justify-center items-center gap-4">
                            <Loader2 className="h-8 w-8 animate-spin text-primary" />
                            <p className="text-muted-foreground">Generating your report...</p>
                        </div>
                    </CardContent>
                </Card>
            )}

            {generatedReport && (
                 <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">Generated Internship Report</CardTitle>
                        <CardDescription>This report was generated by AI based on your logbook entries. You can copy and edit it as needed.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <article className="prose prose-lg max-w-none dark:prose-invert" dangerouslySetInnerHTML={{ __html: generatedReport.replace(/\n/g, '<br />') }} />
                    </CardContent>
                </Card>
            )}

        </div>

        <div className="space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Add New Entry</CardTitle>
                    <CardDescription>What did you accomplish today?</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-4">
                    <div className="grid gap-2">
                        <Label htmlFor="new-entry">Log Details</Label>
                        <Textarea
                            id="new-entry"
                            placeholder="e.g., 'Completed the user authentication module and deployed it to the staging server.'"
                            rows={5}
                            value={newEntry}
                            onChange={e => setNewEntry(e.target.value)}
                        />
                    </div>
                </CardContent>
                <CardFooter>
                    <Button onClick={handleAddEntry} className="w-full">
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Add Entry
                    </Button>
                </CardFooter>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Generate Report</CardTitle>
                    <CardDescription>Use AI to automatically create a professional report from your log entries.</CardDescription>
                </CardHeader>
                <CardFooter>
                    <Button onClick={handleGenerateReport} className="w-full" disabled={isGenerating}>
                        {isGenerating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                        Generate Report with AI
                    </Button>
                </CardFooter>
            </Card>
        </div>
      </div>
    </div>
  );
}
