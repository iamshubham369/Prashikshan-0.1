
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Save, Sparkles, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { generateOpportunityDescription } from "@/ai/flows/generate-opportunity-description";
import type { Opportunity, Industry } from "@/lib/types";
import { useUser, useFirestore, useDoc, useMemoFirebase, FirestorePermissionError, errorEmitter } from "@/firebase";
import { addDoc, collection, doc } from "firebase/firestore";

export default function PostOpportunityPage() {
    const { toast } = useToast();
    const router = useRouter();
    const { user } = useUser();
    const firestore = useFirestore();

    const industryProfileRef = useMemoFirebase(() => {
        if (!user) return null;
        return doc(firestore, 'users', user.uid, 'industryProfiles', user.uid);
    }, [firestore, user]);
    const { data: industryUser } = useDoc<Industry>(industryProfileRef);

    const [title, setTitle] = useState('');
    const [type, setType] = useState<Opportunity['type'] | ''>('');
    const [skills, setSkills] = useState('');
    const [description, setDescription] = useState('');
    const [credits, setCredits] = useState<number | ''>('');
    const [isGenerating, setIsGenerating] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    const handleGenerateDescription = async () => {
        if (!title || !skills) {
            toast({
                variant: 'destructive',
                title: 'Missing Information',
                description: 'Please enter an opportunity title and required skills first.',
            });
            return;
        }

        setIsGenerating(true);
        try {
            const requiredSkills = skills.split(',').map(s => s.trim()).filter(s => s);
            const result = await generateOpportunityDescription({ title, requiredSkills });
            setDescription(result.description);
        } catch (error) {
            console.error(error);
            toast({
                variant: 'destructive',
                title: 'AI Generation Failed',
                description: 'Could not generate a description. Please try again.',
            });
        } finally {
            setIsGenerating(false);
        }
    };


    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        
        if (!title || !type || !skills || !description || !user || !industryUser) {
            toast({
                variant: "destructive",
                title: "Incomplete Form",
                description: "Please fill out all fields before saving.",
            });
            return;
        }
        setIsSaving(true);
        
        const requiredSkills = skills.split(',').map(s => s.trim()).filter(Boolean);
        
        const newOpportunity = {
            title,
            type: type as Opportunity['type'],
            company: industryUser.companyName,
            description,
            requiredSkills,
            postedBy: user.uid,
            credits: credits ? Number(credits) : null,
        };

        const opportunitiesCollection = collection(firestore, 'opportunities');
        addDoc(opportunitiesCollection, newOpportunity)
          .then(() => {
            toast({
                title: "Opportunity Posted!",
                description: `The "${title}" opportunity is now ready for student matching.`,
            });
            
            // Reset form
            setTitle('');
            setType('');
            setSkills('');
            setDescription('');
            setCredits('');
            
            router.push('/industry');
          })
          .catch(async (serverError) => {
            const permissionError = new FirestorePermissionError({
              path: opportunitiesCollection.path,
              operation: 'create',
              requestResourceData: newOpportunity,
            });
            errorEmitter.emit('permission-error', permissionError);
          })
          .finally(() => {
            setIsSaving(false);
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
                        <Input id="title" placeholder="e.g., Frontend Developer Intern" value={title} onChange={(e) => setTitle(e.target.value)} required />
                    </div>
                     <div className="grid gap-2">
                        <Label htmlFor="type">Opportunity Type</Label>
                        <Select onValueChange={(value) => setType(value as Opportunity['type'])} value={type} required>
                            <SelectTrigger id="type">
                                <SelectValue placeholder="Select a type" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Internship">Internship</SelectItem>
                                <SelectItem value="Workshop">Workshop</SelectItem>
                                <SelectItem value="Project">Project</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="grid gap-2">
                        <Label htmlFor="skills">Required Skills</Label>
                        <Input id="skills" placeholder="e.g., React, Python, Data Analysis (comma-separated)" value={skills} onChange={(e) => setSkills(e.target.value)} required />
                        <p className="text-sm text-muted-foreground">Enter skills separated by commas.</p>
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="credits">Credits Awarded (Optional)</Label>
                        <Input id="credits" type="number" placeholder="e.g., 3" value={credits} onChange={(e) => setCredits(e.target.value === '' ? '' : Number(e.target.value))} />
                        <p className="text-sm text-muted-foreground">The number of academic credits for this opportunity.</p>
                    </div>
                </div>
                <div className="grid gap-2">
                    <div className="flex items-center justify-between">
                        <Label htmlFor="description">Description</Label>
                        <Button variant="outline" size="sm" type="button" onClick={handleGenerateDescription} disabled={isGenerating}>
                            {isGenerating ? (
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            ) : (
                                <Sparkles className="mr-2 h-4 w-4" />
                            )}
                            Generate with AI
                        </Button>
                    </div>
                    <Textarea id="description" placeholder="Describe the opportunity, responsibilities, and qualifications." rows={6} value={description} onChange={(e) => setDescription(e.target.value)} required />
                </div>

                <div className="flex justify-end">
                    <Button type="submit" disabled={isSaving}>
                        {isSaving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                        Save Opportunity
                    </Button>
                </div>
            </CardContent>
        </form>
      </Card>
    </div>
  );
}
