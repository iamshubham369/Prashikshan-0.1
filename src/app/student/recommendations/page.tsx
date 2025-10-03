import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { recommendedOpportunities } from "@/lib/data";
import { ChevronDown, FilePlus } from "lucide-react";

export default function RecommendationsPage() {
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
            <DropdownMenuCheckboxItem checked>Internship</DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem>Workshop</DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem>Project</DropdownMenuCheckboxItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </PageHeader>
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Company</TableHead>
                <TableHead>Required Skills</TableHead>
                <TableHead>Skill Gap</TableHead>
                <TableHead className="text-right">Relevance</TableHead>
                <TableHead><span className="sr-only">Actions</span></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recommendedOpportunities.map((opp) => (
                <TableRow key={opp.id}>
                  <TableCell className="font-medium">{opp.title}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{opp.type}</Badge>
                  </TableCell>
                  <TableCell>{opp.company}</TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {opp.requiredSkills.map(skill => <Badge key={skill} variant="secondary">{skill}</Badge>)}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {opp.skillGap.map(skill => <Badge key={skill} variant="destructive">{skill}</Badge>)}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <Badge variant={opp.relevanceScore > 90 ? "default" : "secondary"}>
                      {opp.relevanceScore}%
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm">
                      <FilePlus className="mr-2 h-4 w-4" /> Apply
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
