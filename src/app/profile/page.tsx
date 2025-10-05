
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
import type { Student } from '@/lib/types';
import { Textarea } from '@/components/ui/textarea';
import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc, setDoc } from 'firebase/firestore';

export default function ProfilePage() {
    const { toast } = useToast();
    const { user, isUserLoading } = useUser();
    const firestore = useFirestore();
    const [isSaving, setIsSaving] = useState(false);

    const studentProfileRef = useMemoFirebase(() => {
        if (!user) return null;
        return doc(firestore, 'users', user.uid, 'studentProfiles', user.uid);
    }, [firestore, user]);

    const { data: student, isLoading: isProfileLoading } = useDoc<Student>(studentProfileRef);

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [skills, setSkills] = useState('');
    const [interests, setInterests] = useState('');

    useEffect(() => {
        if (student) {
            setName(student.name || '');
            setEmail(student.email || '');
            setSkills(student.skills?.join(', ') || '');
            setInterests(student.interests?.join(', ') || '');
        }
    }, [student]);

    const handleSaveChanges = async () => {
        if (!user || !student) return;
        
        setIsSaving(true);
        const profileDataToUpdate = {
            ...student,
            name,
            email,
            skills: skills.split(',').map(s => s.trim()).filter(Boolean),
            interests: interests.split(',').map(i => i.trim()).filter(Boolean),
        };

        const userDocToUpdate = {
            name,
            email,
        }

        try {
            const userDocRef = doc(firestore, 'users', user.uid);
            // We use merge:true to avoid overwriting the whole document
            await setDoc(userDocRef, userDocToUpdate, { merge: true });
            await setDoc(studentProfileRef!, profileDataToUpdate, { merge: true });

            toast({
                title: 'Profile Updated!',
                description: 'Your changes have been saved successfully.',
            });
        } catch (error) {
             console.error("Error updating profile: ", error);
             toast({
                variant: 'destructive',
                title: 'Update Failed',
                description: 'Could not save your changes. Please try again.',
            });
        } finally {
            setIsSaving(false);
        }
    };
    
    if (isUserLoading || isProfileLoading) {
        return <div className="flex justify-center items-center h-screen"><Loader2 className="h-8 w-8 animate-spin" /></div>
    }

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
                                <Input readOnly disabled value={student.role ? student.role.charAt(0).toUpperCase() + student.role.slice(1) : ''} />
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
