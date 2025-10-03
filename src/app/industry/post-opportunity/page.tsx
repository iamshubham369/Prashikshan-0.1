"use client";

import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Save, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function PostOpportunityPage() {
    const { toast } = useToast();

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        toast({
            title: "Opportunity Posted!",
            description: "Your new opportunity has been saved and is now visible to students.",
        });
    }
  return (
    <div>
      <PageHeader
        title="Post a New Opportunity"
        description="Fill in the details below to create a new opportunity for students."
      />

      <Card>
        <form onSubmit={handleSubmit}>
            <CardHeader>
                <CardTitle className="font-headline">Opportunity Details</CardTitle>
                <CardDescription>Provide as much detail as possible to attract the right candidates.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6">
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="grid gap-2">
                        <Label htmlFor="title">Opportunity Title</Label>
                        <Input id="title" placeholder="e.g., Frontend Developer Intern" />
                    </div>
                     <div className="grid gap-2">
                        <Label htmlFor="type">Opportunity Type</Label>
                        <Select>
                            <SelectTrigger id="type">
                                <SelectValue placeholder="Select a type" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="internship">Internship</SelectItem>
                                <SelectItem value="workshop">Workshop</SelectItem>
                                <SelectItem value="project">Project</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="skills">Required Skills</Label>
                    <Input id="skills" placeholder="e.g., React, Python, Data Analysis (comma-separated)" />
                    <p className="text-sm text-muted-foreground">Enter skills separated by commas.</p>
                </div>
                <div className="grid gap-2">
                    <div className="flex items-center justify-between">
                        <Label htmlFor="description">Description</Label>
                        <Button variant="outline" size="sm" type="button">
                            <Sparkles className="mr-2 h-4 w-4" />
                            Generate with AI
                        </Button>
                    </div>
                    <Textarea id="description" placeholder="Describe the opportunity, responsibilities, and qualifications." rows={6} />
                </div>

                <div className="flex justify-end">
                    <Button type="submit">
                        <Save className="mr-2 h-4 w-4" />
                        Save Opportunity
                    </Button>
                </div>
            </CardContent>
        </form>
      </Card>
    </div>
  );
}
