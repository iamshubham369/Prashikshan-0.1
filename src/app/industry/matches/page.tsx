
'use client';

import { useEffect, useState } from 'react';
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
import { getIndustry, getStudentsByDepartment, opportunities, users } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Check, Loader2, Mail } from 'lucide-react';
import { personalizedOpportunityRecommendations } from '@/ai/flows/personalized-opportunity-recommendations';
import type { Student, Opportunity } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

type StudentMatch = Student & {
  matchScore: number;
  matchedOpportunity: string;
};

export default function StudentMatchesPage() {
  const { toast } = useToast();
  const [matchedStudents, setMatchedStudents] = useState<StudentMatch[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const findMatches = async () => {
      try {
        const industryUser = getIndustry('user-3');
        if (!industryUser) throw new Error('Industry user not found');
        
        const companyOpportunities = opportunities.filter(o => o.postedBy === industryUser.id);
        if (companyOpportunities.length === 0) {
            setIsLoading(false);
            return;
        }

        const allStudents = users.filter(u => u.role === 'student') as Student[];
        const allMatches: StudentMatch[] = [];

        // This is a simplified approach for the PoC. In a real app,
        // you'd likely have a more complex matching algorithm or a dedicated AI flow.
        for (const student of allStudents) {
            const studentProfile = {
                name: student.name,
                department: student.department,
                skills: student.skills,
                interests: student.interests,
            };

            const recommendations = await personalizedOpportunityRecommendations({
                studentProfile,
                availableOpportunities: companyOpportunities,
            });
            
            if (recommendations.length > 0) {
                // Find the best recommendation for this student from the company's opportunities
                const bestMatch = recommendations.sort((a,b) => b.relevanceScore - a.relevanceScore)[0];
                if (bestMatch.relevanceScore > 50) { // Set a threshold
                    allMatches.push({
                        ...student,
                        matchScore: Math.round(bestMatch.relevanceScore),
                        matchedOpportunity: bestMatch.title,
                    });
                }
            }
        }
        
        // Sort students by the highest match score
        const sortedMatches = allMatches.sort((a, b) => b.matchScore - a.matchScore);
        setMatchedStudents(sortedMatches);

      } catch (error) {
        console.error('Failed to find student matches:', error);
        toast({
          variant: 'destructive',
          title: 'AI Matching Failed',
          description: 'Could not find student matches. Please try again later.',
        });
      } finally {
        setIsLoading(false);
      }
    };

    findMatches();
  }, [toast]);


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
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <p className="text-muted-foreground">Our AI is finding the best student candidates for you...</p>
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
