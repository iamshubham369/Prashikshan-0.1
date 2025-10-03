'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import { opportunities } from '@/lib/data';
import type { Student, Opportunity } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { Send } from 'lucide-react';

type RecommendStudentDialogProps = {
  student: Student | null;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
};

export function RecommendStudentDialog({ student, isOpen, onOpenChange }: RecommendStudentDialogProps) {
  const { toast } = useToast();
  const [selectedOpportunityId, setSelectedOpportunityId] = useState<string | null>(null);

  const handleRecommend = () => {
    if (!student || !selectedOpportunityId) return;

    const opportunity = opportunities.find(o => o.id === selectedOpportunityId);
    if (!opportunity) return;

    toast({
      title: 'Recommendation Sent!',
      description: `${student.name} has been recommended for the "${opportunity.title}" opportunity.`,
    });
    onOpenChange(false);
    setSelectedOpportunityId(null);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-headline">Recommend {student?.name}</DialogTitle>
          <DialogDescription>Select an opportunity to recommend to this student.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <ScrollArea className="h-72">
            <RadioGroup
              onValueChange={setSelectedOpportunityId}
              value={selectedOpportunityId ?? undefined}
              className="p-1"
            >
              <div className="space-y-4">
                {opportunities.map(opportunity => (
                  <Label
                    key={opportunity.id}
                    htmlFor={opportunity.id}
                    className="flex items-start space-x-3 p-3 rounded-md border has-[:checked]:border-primary"
                  >
                    <RadioGroupItem value={opportunity.id} id={opportunity.id} />
                    <div>
                      <p className="font-semibold">{opportunity.title}</p>
                      <p className="text-sm text-muted-foreground">{opportunity.company} - {opportunity.type}</p>
                    </div>
                  </Label>
                ))}
              </div>
            </RadioGroup>
          </ScrollArea>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleRecommend} disabled={!selectedOpportunityId}>
            <Send className="mr-2 h-4 w-4" />
            Send Recommendation
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
