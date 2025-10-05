
'use client';

import { useEffect, useState, useMemo } from 'react';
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
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { ChevronDown, FilePlus, Loader2, Award } from 'lucide-react';
import { personalizedOpportunityRecommendations } from '@/ai/flows/personalized-opportunity-recommendations';
import { useToast } from '@/hooks/use-toast';
import type { RecommendedOpportunity, Opportunity, Student, Application } from '@/lib/types';
import { useUser, useFirestore, useDoc, useCollection, useMemoFirebase } from '@/firebase';
import { doc, collection, addDoc, serverTimestamp, query, where } from 'firebase/firestore';

type OpportunityType = Opportunity['type'];

export default function RecommendationsPage() {
  const { toast } = useToast();
  const { user } = useUser();
  const firestore = useFirestore();

  const [recommendations, setRecommendations] = useState<RecommendedOpportunity[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isApplying, setIsApplying] = useState<string | null>(null);
  const [selectedTypes, setSelectedTypes] = useState<Set<OpportunityType>>(
    new Set(['Internship', 'Workshop', 'Project'])
  );
  
  const studentProfileRef = useMemoFirebase(() => {
    if (!user) return null;
    return doc(firestore, 'users', user.uid, 'studentProfiles', user.uid);
  }, [firestore, user]);
  const { data: student, isLoading: isStudentLoading } = useDoc<Student>(studentProfileRef);
  
  const opportunitiesRef = useMemoFirebase(() => {
    return collection(firestore, 'opportunities');
  }, [firestore]);
  const { data: opportunities, isLoading: areOpportunitiesLoading } = useCollection<Opportunity>(opportunitiesRef);

  const applicationsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(collection(firestore, "applications"), where("studentId", "==", user.uid));
  }, [firestore, user]);
  const { data: existingApplications, isLoading: areApplicationsLoading } = useCollection<Application>(applicationsQuery);

  const appliedOpportunityIds = useMemo(() => {
    return new Set(existingApplications?.map(app => app.opportunityId));
  }, [existingApplications]);


  useEffect(() => {
    if (isStudentLoading || areOpportunitiesLoading || !student || !opportunities) {
        return;
    }

    const generateRecommendations = async () => {
      setIsLoading(true);
      try {
        const studentProfile = {
          name: student.name,
          department: student.department,
          skills: student.skills,
          interests: student.interests,
        };
        
        const availableOpportunities = opportunities.map(o => ({
            id: o.id,
            title: o.title,
            company: o.company,
            type: o.type,
            description: o.description,
            requiredSkills: o.requiredSkills
        }));

        const result = await personalizedOpportunityRecommendations({
          studentProfile,
          availableOpportunities,
        });
        
        const enrichedRecommendations = result.map(rec => {
          const originalOpp = opportunities.find(o => o.title === rec.title && o.company === rec.company);
          return {
            ...originalOpp!,
            ...rec,
          };
        });

        setRecommendations(enrichedRecommendations);

      } catch (error) {
        console.error('Failed to generate recommendations:', error);
        toast({
          variant: 'destructive',
          title: 'AI Recommendation Failed',
          description: 'Could not generate personalized recommendations.',
        });
      } finally {
        setIsLoading(false);
      }
    };

    generateRecommendations();
  }, [student, opportunities, isStudentLoading, areOpportunitiesLoading, toast]);

  const handleApply = async (opportunityId: string) => {
    if (!user) {
        toast({ variant: 'destructive', title: 'You must be logged in to apply.' });
        return;
    }
    setIsApplying(opportunityId);

    const newApplication = {
        studentId: user.uid,
        opportunityId: opportunityId,
        status: 'Pending',
        appliedDate: new Date().toISOString(),
        logbook: [],
    };

    try {
        const appCollectionRef = collection(firestore, 'applications');
        await addDoc(appCollectionRef, newApplication);
        toast({
            title: 'Application Submitted!',
            description: 'Your application has been sent successfully.',
        });
    } catch (error) {
        console.error("Error submitting application:", error);
        toast({
            variant: 'destructive',
            title: 'Submission Failed',
            description: 'There was a problem submitting your application.',
        });
    } finally {
        setIsApplying(null);
    }
  }


  const handleTypeFilterChange = (type: OpportunityType) => {
    setSelectedTypes(prev => {
      const newSet = new Set(prev);
      if (newSet.has(type)) {
        newSet.delete(type);
      } else {
        newSet.add(type);
      }
      return newSet;
    });
  };

  const filteredRecommendations = useMemo(() => {
    if (selectedTypes.size === 3) {
      return recommendations;
    }
    return recommendations.filter(rec => selectedTypes.has(rec.type));
  }, [recommendations, selectedTypes]);

  const opportunityTypes: OpportunityType[] = ['Internship', 'Workshop', 'Project'];


  return (
    <div>
      <PageHeader
        title="Your Recommendations"
        description="Personalized opportunities based on your profile and skill set."
      >
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">
              Filter by Type <ChevronDown className="ml-2 h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Opportunity Type</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {opportunityTypes.map(type => (
              <DropdownMenuCheckboxItem
                key={type}
                checked={selectedTypes.has(type)}
                onCheckedChange={() => handleTypeFilterChange(type)}
                onSelect={(e) => e.preventDefault()}
              >
                {type}
              </DropdownMenuCheckboxItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </PageHeader>
      <Card>
        <CardContent className="p-0">
          {isLoading || areApplicationsLoading ? (
             <div className="flex flex-col items-center justify-center p-8 gap-4">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <p className="text-muted-foreground">Our AI is finding the best opportunities for you...</p>
             </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Title</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Company</TableHead>
                  <TableHead>Required Skills</TableHead>
                  <TableHead>Skill Gap</TableHead>
                  <TableHead>Credits</TableHead>
                  <TableHead className="text-right">Relevance</TableHead>
                  <TableHead><span className="sr-only">Actions</span></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRecommendations.map((opp) => {
                  const hasApplied = appliedOpportunityIds.has(opp.id);
                  return (
                    <TableRow key={opp.id}>
                      <TableCell className="font-medium">{opp.title}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{opp.type}</Badge>
                      </TableCell>
                      <TableCell>{opp.company}</TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1 max-w-xs">
                          {opp.requiredSkills.map(skill => <Badge key={skill} variant="secondary">{skill}</Badge>)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1 max-w-xs">
                          {opp.skillGap.length > 0 ? opp.skillGap.map(skill => <Badge key={skill} variant="destructive">{skill}</Badge>) : <span className="text-sm text-muted-foreground">None!</span>}
                        </div>
                      </TableCell>
                      <TableCell>
                        {opp.credits && (
                          <Badge variant="outline" className="flex items-center gap-1.5 w-fit">
                              <Award className="h-3 w-3" />
                              {opp.credits}
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <Badge variant={opp.relevanceScore > 90 ? 'default' : 'secondary'}>
                          {opp.relevanceScore}%
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm" onClick={() => handleApply(opp.id)} disabled={isApplying === opp.id || hasApplied}>
                          {isApplying === opp.id ? (
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          ) : (
                            <FilePlus className="mr-2 h-4 w-4" />
                          )}
                          {hasApplied ? 'Applied' : 'Apply'}
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

