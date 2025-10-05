
'use client';

import { useState } from 'react';
import { PageHeader } from '@/components/shared/page-header';
import { opportunities } from '@/lib/data';
import type { Opportunity } from '@/lib/types';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { FilePlus, Search, Building, Lightbulb, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const internshipOpportunities = opportunities.filter(opp => opp.type === 'Internship');
const companies = [...new Set(internshipOpportunities.map(opp => opp.company))];

export default function InternshipsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCompany, setSelectedCompany] = useState('all');

  const filteredInternships = internshipOpportunities.filter(internship => {
    const matchesSearch = internship.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCompany = selectedCompany === 'all' || internship.company === selectedCompany;
    return matchesSearch && matchesCompany;
  });
  
  const applicationTips = [
    {
        icon: <Lightbulb className="size-6 text-primary" />,
        title: "Prepare for Interviews",
        description: "Research the company, practice common interview questions, and prepare thoughtful questions to ask the interviewer.",
        href: "/blog/prepare-for-interviews"
    },
    {
        icon: <FilePlus className="size-6 text-primary" />,
        title: "Tailor Your Resume",
        description: "Customize your resume for each job by highlighting the skills and experiences that are most relevant to the opportunity's requirements.",
        href: "/blog/tailor-your-resume"
    },
    {
        icon: <Building className="size-6 text-primary" />,
        title: "Write a Strong Cover Letter",
        description: "A well-written cover letter can make you stand out. Explain why you're a great fit for the role and passionate about the company.",
        href: "/blog/write-a-strong-cover-letter"
    }
]

  return (
    <div>
      <PageHeader
        title="Internship Hub"
        description="Discover and apply to internships that match your career goals."
      />

      {/* Search and Filter Controls */}
      <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="relative md:col-span-2">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by internship title..."
            className="pl-10"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>
        <Select value={selectedCompany} onValueChange={setSelectedCompany}>
          <SelectTrigger>
            <SelectValue placeholder="Filter by company" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Companies</SelectItem>
            {companies.map(company => (
              <SelectItem key={company} value={company}>
                {company}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      
       <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Available Internships</CardTitle>
                    <Building className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{filteredInternships.length}</div>
                    <p className="text-xs text-muted-foreground">Matching your filters</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Applications Sent</CardTitle>
                    <FilePlus className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">5</div>
                     <p className="text-xs text-muted-foreground">From last month</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Interviews</CardTitle>
                    <Search className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">2</div>
                     <p className="text-xs text-muted-foreground">Scheduled this week</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Offers</CardTitle>
                    <Lightbulb className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">1</div>
                     <p className="text-xs text-muted-foreground">Received from TechCorp</p>
                </CardContent>
            </Card>
        </div>


      {/* Internship Listings */}
      <Card>
        <CardHeader>
            <CardTitle className="font-headline">Available Internships</CardTitle>
            <CardDescription>Browse the list below and apply to opportunities that interest you.</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Company</TableHead>
                <TableHead>Required Skills</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredInternships.map(internship => (
                <TableRow key={internship.id}>
                  <TableCell className="font-medium">{internship.title}</TableCell>
                  <TableCell>{internship.company}</TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1 max-w-xs">
                      {internship.requiredSkills.map(skill => (
                        <Badge key={skill} variant="secondary">
                          {skill}
                        </Badge>
                      ))}
                    </div>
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
      
       <div className="mt-12">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-8">
            <h2 className="text-2xl font-bold font-headline tracking-tighter sm:text-3xl">Internship Pro Tips</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-lg/relaxed">
                Expert advice to help you stand out and land your dream internship.
            </p>
        </div>
         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {applicationTips.map(tip => (
                <Link key={tip.title} href={tip.href} className="group">
                    <Card className="h-full transition-all duration-300 ease-in-out group-hover:border-primary group-hover:shadow-lg group-hover:-translate-y-1">
                        <CardHeader className="items-center text-center">
                            <div className="p-3 rounded-full bg-primary/10 w-fit">
                                {tip.icon}
                            </div>
                            <CardTitle className="font-headline pt-2">{tip.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground text-center">{tip.description}</p>
                        </CardContent>
                    </Card>
                </Link>
            ))}
        </div>
      </div>
      
    </div>
  );
}
