
'use client';

import { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth, useFirestore } from '@/firebase';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc, arrayUnion, query, where, getDocs, collection, writeBatch } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import type { Role } from '@/lib/types';
import { Loader2 } from 'lucide-react';

const signupSchema = z.object({
  name: z.string().min(1, 'Full Name is required'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  role: z.enum(['student', 'faculty', 'industry', 'admin']),
  department: z.string().optional(),
});

type SignupFormValues = z.infer<typeof signupSchema>;

const departments = [
    { id: 'computer-science', name: 'Computer Science' },
    { id: 'electrical-engineering', name: 'Electrical Engineering' },
    { id: 'mechanical-engineering', name: 'Mechanical Engineering' },
    { id: 'business-administration', name: 'Business Administration' },
]

export default function SignupPage() {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const auth = useAuth();
  const firestore = useFirestore();
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
  });

  const role = watch('role');
  const department = watch('department');

  const onSubmit: SubmitHandler<SignupFormValues> = async (data) => {
    setIsLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, data.email, data.password);
      const user = userCredential.user;

      const userDocRef = doc(firestore, 'users', user.uid);
      
      const userProfileData: any = {
        id: user.uid,
        name: data.name,
        email: data.email,
        role: data.role,
        avatarUrl: `https://api.dicebear.com/8.x/bottts/svg?seed=${data.name.split(' ').join('-')}`,
      };
      
      let profileSubcollectionPath: string;
      let profileData: any;

      const selectedDepartmentName = departments.find(d => d.id === data.department)?.name || 'Not Specified';

      switch (data.role) {
        case 'student':
          profileSubcollectionPath = 'studentProfiles';
          profileData = {
            id: user.uid,
            name: data.name,
            email: data.email,
            role: data.role,
            avatarUrl: userProfileData.avatarUrl,
            department: selectedDepartmentName,
            skills: [],
            interests: [],
            completedWorkshops: 0,
            appliedInternships: 0,
          };
          userProfileData.department = selectedDepartmentName;
          break;
        case 'faculty':
          profileSubcollectionPath = 'facultyProfiles';
          profileData = {
            id: user.uid,
            name: data.name,
            email: data.email,
            role: data.role,
            avatarUrl: userProfileData.avatarUrl,
            department: selectedDepartmentName,
            studentIds: [],
          };
           userProfileData.department = selectedDepartmentName;
          break;
        case 'industry':
          profileSubcollectionPath = 'industryProfiles';
          profileData = {
            id: user.uid,
            companyName: 'New Company',
            contactName: data.name,
            contactEmail: data.email,
            name: data.name,
            email: data.email,
            role: data.role,
            avatarUrl: userProfileData.avatarUrl,
          };
          break;
        default:
          profileSubcollectionPath = 'adminProfiles';
          profileData = { id: user.uid, name: data.name, email: data.email, role: data.role, avatarUrl: userProfileData.avatarUrl };
          break;
      }
      
      const profileDocRef = doc(firestore, 'users', user.uid, profileSubcollectionPath, user.uid);

      await setDoc(userDocRef, {
        ...userProfileData,
        profileId: user.uid,
      });

      await setDoc(profileDocRef, profileData);

      if (data.role === 'student' && data.department) {
        const facultyQuery = query(
          collection(firestore, 'users'), 
          where('role', '==', 'faculty'), 
          where('department', '==', selectedDepartmentName)
        );
        const facultyDocs = await getDocs(facultyQuery);

        if(!facultyDocs.empty) {
            const batch = writeBatch(firestore);
            facultyDocs.forEach(facultyDoc => {
                const facultyProfileRef = doc(firestore, 'users', facultyDoc.id, 'facultyProfiles', facultyDoc.id);
                batch.update(facultyProfileRef, {
                    studentIds: arrayUnion(user.uid)
                });
            });
            await batch.commit();
        }
      }

      toast({
        title: 'Account Created!',
        description: 'Welcome to Prashikshan!',
      });

      router.push(`/${data.role}`);
    } catch (error: any) {
      console.error('Signup failed:', error);
      let description = 'An unexpected error occurred.';
      if (error.code === 'auth/email-already-in-use') {
        description = 'This email address is already in use. Please use a different email or log in.';
      } else {
        description = error.message;
      }
      toast({
        variant: 'destructive',
        title: 'Signup Failed',
        description,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-sm">
      <form onSubmit={handleSubmit(onSubmit)}>
        <CardHeader>
          <CardTitle className="text-2xl font-headline">Create an Account</CardTitle>
          <CardDescription>
            Tell us who you are and create your account to get started.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="name">Full Name</Label>
            <Input id="name" placeholder="First Last" {...register('name')} />
            {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="m@example.com" {...register('email')} />
             {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" {...register('password')} />
             {errors.password && <p className="text-sm text-destructive">{errors.password.message}</p>}
          </div>
          <div className="grid gap-2">
            <Label htmlFor="role">I am a...</Label>
            <Select onValueChange={(value) => setValue('role', value as Role, { shouldValidate: true })} value={role}>
              <SelectTrigger id="role">
                <SelectValue placeholder="Select your role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="student">Student</SelectItem>
                <SelectItem value="faculty">Faculty</SelectItem>
                <SelectItem value="industry">Industry Partner</SelectItem>
                <SelectItem value="admin">Admin</SelectItem>
              </SelectContent>
            </Select>
            {errors.role && <p className="text-sm text-destructive">{errors.role.message}</p>}
          </div>
           {(role === 'student' || role === 'faculty') && (
            <div className="grid gap-2">
                <Label htmlFor="department">Department</Label>
                <Select onValueChange={(value) => setValue('department', value, { shouldValidate: true })} value={department}>
                    <SelectTrigger id="department">
                        <SelectValue placeholder="Select your department" />
                    </SelectTrigger>
                    <SelectContent>
                        {departments.map(d => (
                            <SelectItem key={d.id} value={d.id}>{d.name}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
                {errors.department && <p className="text-sm text-destructive">{errors.department.message}</p>}
            </div>
           )}
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : 'Create Account'}
          </Button>
          <div className="text-center text-sm">
            Already have an account?{' '}
            <Link href="/login" className="underline">
              Login
            </Link>
          </div>
        </CardFooter>
      </form>
    </Card>
  );
}

    