

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { PageHeader } from '@/components/shared/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Save, ArrowLeft } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { users } from '@/lib/data';
import type { Role, User } from '@/lib/types';
import Link from 'next/link';

export default function AddUserPage() {
  const { toast } = useToast();
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<Role | ''>('');

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!name || !email || !role) {
      toast({
        variant: 'destructive',
        title: 'Incomplete Form',
        description: 'Please fill out all fields before saving.',
      });
      return;
    }

    const newUser: User = {
      id: `user-${Date.now()}`,
      name,
      email,
      role: role as Role,
      avatarUrl: `https://api.dicebear.com/8.x/bottts/svg?seed=${name.split(' ').join('-')}`,
      // Add role-specific properties if necessary
      ...role === 'student' && { department: 'Not Specified', skills: [], interests: [], completedWorkshops: 0, appliedInternships: 0 },
      ...role === 'faculty' && { department: 'Not Specified' },
      ...role === 'industry' && { company: 'New Company' },
    };

    users.push(newUser);

    toast({
      title: 'User Created!',
      description: `The user "${name}" has been added to the platform.`,
    });
    
    router.push('/admin/users');
    router.refresh();
  };

  return (
    <div>
      <PageHeader
        title="Add New User"
        description="Fill in the details below to create a new user account."
      >
        <Button asChild variant="outline">
            <Link href="/admin/users">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Users
            </Link>
        </Button>
      </PageHeader>

      <Card>
        <form onSubmit={handleSubmit}>
          <CardHeader>
            <CardTitle className="font-headline">User Details</CardTitle>
            <CardDescription>Enter the user's information and assign a role.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-6">
            <div className="grid gap-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" placeholder="e.g., Jane Doe" value={name} onChange={e => setName(e.target.value)} required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Email Address</Label>
              <Input id="email" type="email" placeholder="e.g., jane.doe@example.com" value={email} onChange={e => setEmail(e.target.value)} required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="role">Role</Label>
              <Select onValueChange={value => setRole(value as Role)} value={role} required>
                <SelectTrigger id="role">
                  <SelectValue placeholder="Select a role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="student">Student</SelectItem>
                  <SelectItem value="faculty">Faculty</SelectItem>
                  <SelectItem value="industry">Industry</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex justify-end">
              <Button type="submit">
                <Save className="mr-2 h-4 w-4" />
                Save User
              </Button>
            </div>
          </CardContent>
        </form>
      </Card>
    </div>
  );
}
