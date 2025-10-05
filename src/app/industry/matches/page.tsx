
'use client';

import { useState } from 'react';
import { PageHeader } from '@/components/shared/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Check, Mail } from 'lucide-react';
import type { Student } from '@/lib/types';

type StudentMatch = Student & {
  matchScore: number;
  matchedOpportunity: string;
};

const dummyMatches: StudentMatch[] = [
  {
    id: 'user-1',
    name: 'Aanya Sharma',
    email: 'aanya.sharma@example.com',
    role: 'student',
    avatarUrl: 'https://api.dicebear.com/8.x/lorelei/svg?seed=aanya-sharma',
    department: 'Computer Science',
    skills: ['Python', 'React', 'Node.js', 'SQL'],
    interests: ['AI/ML', 'Web Development', 'Data Science'],
    completedWorkshops: 3,
    appliedInternships: 5,
    matchScore: 95,
    matchedOpportunity: 'Frontend Developer Intern',
  },
  {
    id: 'user-8',
    name: 'Aditi Reddy',
    email: 'aditi.reddy@example.com',
    role: 'student',
    avatarUrl: 'https://api.dicebear.com/8.x/lorelei/svg?seed=aditi-reddy',
    department: 'Computer Science',
    skills: ['Java', 'Spring Boot', 'MySQL'],
    interests: ['Backend Development', 'Cloud Computing'],
    completedWorkshops: 4,
    appliedInternships: 3,
    matchScore: 88,
    matchedOpportunity: 'Backend Engineering Project',
  },
  {
    id: 'user-9',
    name: 'Siddharth Kumar',
    email: 'siddharth.kumar@example.com',
    role: 'student',
    avatarUrl: 'https://api.dicebear.com/8.x/lorelei/svg?seed=siddharth-kumar',
    department: 'Computer Science',
    skills: ['JavaScript', 'Vue.js', 'Firebase'],
    interests: ['Frontend Development', 'Mobile Apps'],
    completedWorkshops: 1,
    appliedInternships: 4,
    matchScore: 82,
    matchedOpportunity: 'Frontend Developer Intern',
  },
];


export default function StudentMatchesPage() {
  const [matchedStudents] = useState<StudentMatch[]>(dummyMatches);
  const [isLoading] = useState(false);

  return (
    <div>
      <PageHeader
        title="Student Matches"
        description="Students who are a strong fit for your opportunities based on their skills."
      />
      <Card>
        <CardContent className="p-0">
          {isLoading ? (
             <div className="flex flex-col items-center justify-center p-8 gap-4">
                <p className="text-muted-foreground">Finding the best student candidates for you...</p>
             </div>
          ) : matchedStudents.length === 0 ? (
             <div className="flex flex-col items-center justify-center p-8 gap-4">
                <p className="text-muted-foreground text-center">No student matches found for your current opportunities. <br/> Post more opportunities to attract talent.</p>
             </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>Top Skills</TableHead>
                  <TableHead>Best Match For</TableHead>
                  <TableHead>Match Score</TableHead>
                  <TableHead>
                    <span className="sr-only">Actions</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {matchedStudents.map(student => (
                  <TableRow key={student.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-9 w-9">
                          <AvatarImage src={student.avatarUrl} alt={student.name} />
                          <AvatarFallback>{student.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-medium">{student.name}</div>
                          <div className="text-sm text-muted-foreground">{student.department}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1 max-w-sm">
                        {student.skills.slice(0, 4).map(skill => (
                          <Badge key={skill} variant="secondary">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{student.matchedOpportunity}</TableCell>
                    <TableCell>
                      <Badge variant="default">{student.matchScore}%</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="outline" size="sm">
                          <Mail className="mr-2 h-4 w-4" /> Contact
                        </Button>
                        <Button size="sm">
                          <Check className="mr-2 h-4 w-4" /> Shortlist
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
