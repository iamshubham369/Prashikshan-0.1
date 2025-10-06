
'use client';

import { useState, useEffect } from 'react';
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Save, Loader2 } from "lucide-react";
import Link from "next/link";
import { useToast } from '@/hooks/use-toast';
import { users } from '@/lib/data';
import type { Student } from '@/lib/types';
import { Textarea } from '@/components/ui/textarea';

export default function ProfilePage() {
    const { toast } = useToast();
    const [isSaving, setIsSaving] = useState(false);

    // Using static data for this example
    const student = users.find(u => u.id === 'user-1') as Student;

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [skills, setSkills] = useState('');
    const [interests, setInterests] = useState('');

    useEffect(() => {
        if (student) {
            setName(student.name || '');
            setEmail(student.email || '');
            setSkills(student.skills.join(', ') || '');
            setInterests(student.interests.join(', ') || '');
        }
    }, [student]);

    const handleSaveChanges = async () => {
        setIsSaving(true);

        // Simulate an API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Find student in memory and update
        const studentIndex = users.findIndex(u => u.id === student.id);
        if(studentIndex !== -1) {
            const updatedStudent = {
                ...users[studentIndex],
                name,
                email,
                skills: skills.split(',').map(s => s.trim()).filter(Boolean),
                interests: interests.split(',').map(i => i.trim()).filter(Boolean),
            };
            users[studentIndex] = updatedStudent as Student;
        }

        setIsSaving(false);
        toast({
            title: 'Profile Updated!',
            description: 'Your changes have been saved successfully.',
        });
    };
    
    if (!student) {
        return <div>Could not load student profile.</div>
    }

    return (
        <div className="flex min-h-screen w-full flex-col">
            <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
                 <div className="w-full max-w-2xl mx-auto">
                    <PageHeader
                        title="Your Profile"
                        description="Keep your information up to date to get the best recommendations."
                    />

                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline">Personal Information</CardTitle>
                        </CardHeader>
                        <CardContent className="grid gap-6">
                            <div className="grid gap-2">
                                <Label htmlFor="name">Full Name</Label>
                                <Input id="name" value={name} onChange={(e) => setName(e.target.value)} />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="email">Email</Label>
                                <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                            </div>
                            <div className="grid gap-2">
                                <Label>Role</Label>
                                <Input readOnly disabled value={student.role.charAt(0).toUpperCase() + student.role.slice(1)} />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="skills">Skills</Label>
                                <Textarea id="skills" value={skills} onChange={(e) => setSkills(e.target.value)} placeholder="e.g., Python, React, Data Analysis" />
                                <p className="text-sm text-muted-foreground">Enter skills separated by commas.</p>
                            </div>
                             <div className="grid gap-2">
                                <Label htmlFor="interests">Interests</Label>
                                <Textarea id="interests" value={interests} onChange={(e) => setInterests(e.target.value)} placeholder="e.g., AI/ML, Web Development, Robotics" />
                                <p className="text-sm text-muted-foreground">Enter interests separated by commas.</p>
                            </div>
                            <div className="flex justify-end gap-2">
                                <Button variant="outline" asChild>
                                    <Link href="/student">
                                        <ArrowLeft className="mr-2 h-4 w-4" />
                                        Back to Dashboard
                                    </Link>
                                </Button>
                                <Button onClick={handleSaveChanges} disabled={isSaving}>
                                    {isSaving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                                    Save Changes
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </main>
        </div>
    )
}
