
'use client';

import { useState } from 'react';
import {
  Search,
  ChevronDown,
  MapPin,
  Clock,
  DollarSign,
  Briefcase,
  Laptop,
  CheckCircle,
  Lightbulb,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Progress } from '@/components/ui/progress';
import { ChartContainer, ChartConfig, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { PieChart, Pie, Cell } from "recharts"

const internships = [
  {
    logo: 'https://api.dicebear.com/8.x/initials/svg?seed=TechCorp',
    title: 'Frontend Developer Intern',
    company: 'TechCorp',
    duration: '3 Months',
    stipend: '₹25,000/mo',
    skills: ['React', 'JS', 'UI/UX'],
    fitScore: 92,
  },
  {
    logo: 'https://api.dicebear.com/8.x/initials/svg?seed=Data%20Insights',
    title: 'Data Science Intern',
    company: 'Data Insights',
    duration: '6 Months',
    stipend: '₹30,000/mo',
    skills: ['Python', 'SQL', 'ML'],
    fitScore: 88,
  },
  {
    logo: 'https://api.dicebear.com/8.x/initials/svg?seed=CloudNine',
    title: 'Cloud Engineering Intern',
    company: 'CloudNine',
    duration: '3 Months',
    stipend: '₹28,000/mo',
    skills: ['AWS', 'Docker', 'Go'],
    fitScore: 85,
  },
   {
    logo: 'https://api.dicebear.com/8.x/initials/svg?seed=InnovaTech',
    title: 'AI Research Intern',
    company: 'InnovaTech',
    duration: '4 Months',
    stipend: '₹35,000/mo',
    skills: ['PyTorch', 'NLP', 'Python'],
    fitScore: 82,
  },
  {
    logo: 'https://api.dicebear.com/8.x/initials/svg?seed=PixelPerfect',
    title: 'UI/UX Design Intern',
    company: 'PixelPerfect',
    duration: '2 Months',
    stipend: '₹20,000/mo',
    skills: ['Figma', 'UI/UX', 'Research'],
    fitScore: 79,
  },
  {
    logo: 'https://api.dicebear.com/8.x/initials/svg?seed=Mobile%20Solutions',
    title: 'Mobile App Dev Intern',
    company: 'Mobile Solutions',
    duration: '3 Months',
    stipend: '₹22,000/mo',
    skills: ['React Native', 'Firebase'],
    fitScore: 76,
  },
];

const topSkills = [
    { skill: "React", value: 40, fill: "hsl(var(--chart-1))" },
    { skill: "Python", value: 30, fill: "hsl(var(--chart-2))" },
    { skill: "SQL", value: 20, fill: "hsl(var(--chart-3))" },
    { skill: "UI/UX", value: 15, fill: "hsl(var(--chart-4))" },
    { skill: "AWS", value: 10, fill: "hsl(var(--chart-5))" },
]

const chartConfig: ChartConfig = {
    value: {
        label: "Count"
    },
    React: {
        label: "React",
        color: "hsl(var(--chart-1))"
    },
    Python: {
        label: "Python",
        color: "hsl(var(--chart-2))"
    },
    SQL: {
        label: "SQL",
        color: "hsl(var(--chart-3))"
    },
    'UI/UX': {
        label: "UI/UX",
        color: "hsl(var(--chart-4))"
    },
    AWS: {
        label: "AWS",
        color: "hsl(var(--chart-5))"
    }
}


export default function InternshipsPage() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-100 min-h-full p-0 -m-8 rounded-none">
    <div className="container mx-auto py-8">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-3 space-y-8">
          {/* Header */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl font-bold font-headline tracking-tighter text-gray-800">
              🎯 Recommended Internships for You
            </h1>
            <p className="mt-2 text-lg text-gray-600">
              Powered by <span className="font-semibold text-primary">Skills-to-Impact Match™</span> — AI that connects your skills to real opportunities.
            </p>
          </div>

          {/* Search and Filter Bar */}
          <Card className="rounded-2xl shadow-lg border-none">
            <div className="p-4 flex flex-col md:flex-row items-center gap-4">
              <div className="relative flex-grow w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  placeholder="Search internships, roles or skills..."
                  className="pl-10 h-12 rounded-xl text-base"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto">
                <FilterDropdown label="Domain" />
                <FilterDropdown label="Mode" />
                <FilterDropdown label="Duration" />
                <FilterDropdown label="Location" />
                <FilterDropdown label="Stipend" />
                <SortDropdown />
              </div>
            </div>
          </Card>

          {/* Internship Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {internships.map((internship, index) => (
              <TooltipProvider key={index}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Card className="rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden border-none group">
                      <CardContent className="p-6 space-y-4">
                        <div className="flex items-start justify-between">
                            <Image
                                src={internship.logo}
                                alt={`${internship.company} logo`}
                                width={40}
                                height={40}
                                className="rounded-full border"
                            />
                            <div className="text-right">
                                <p className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-green-500 text-2xl">
                                    {internship.fitScore}%
                                </p>
                                <p className="text-xs font-semibold text-gray-500">Fit Score</p>
                            </div>
                        </div>

                        <div>
                            <h3 className="font-headline text-xl font-bold text-gray-800">{internship.title}</h3>
                            <p className="text-gray-600 font-medium">{internship.company}</p>
                        </div>
                        
                        <div className="text-sm text-gray-500 flex items-center justify-between">
                            <div className="flex items-center gap-2"><Clock className="h-4 w-4"/> {internship.duration}</div>
                            <div className="flex items-center gap-2"><DollarSign className="h-4 w-4"/> {internship.stipend}</div>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          {internship.skills.map((skill) => (
                            <Badge key={skill} variant="secondary" className="font-medium">
                              {skill}
                            </Badge>
                          ))}
                        </div>

                        <div>
                            <p className="text-xs font-medium text-gray-500 mb-1">Skill Readiness</p>
                            <Progress value={internship.fitScore} className="h-2" />
                        </div>
                        
                        <div className="flex gap-4 pt-2">
                          <Button className="w-full rounded-lg" variant="outline">View Details</Button>
                          <Button className="w-full rounded-lg">Apply Now</Button>
                        </div>
                      </CardContent>
                    </Card>
                  </TooltipTrigger>
                  <TooltipContent className="bg-gray-800 text-white border-none rounded-lg">
                    <p className="font-semibold">💡 Take Micro-Task to Boost Fit Score</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            ))}
          </div>
        </div>

        {/* Right Sidebar */}
        <aside className="space-y-8">
            <Card className="rounded-2xl shadow-lg border-none">
                <CardContent className="p-6">
                    <h3 className="font-headline text-xl font-bold text-gray-800 mb-4">Skill Insights</h3>
                    <ChartContainer config={chartConfig} className="mx-auto aspect-square h-[200px]">
                        <PieChart>
                            <ChartTooltip content={<ChartTooltipContent nameKey="skill" hideLabel />} />
                            <Pie data={topSkills} dataKey="value" nameKey="skill" innerRadius={50} outerRadius={70} strokeWidth={2}>
                                {topSkills.map((entry) => (
                                    <Cell key={`cell-${entry.skill}`} fill={entry.fill} />
                                ))}
                            </Pie>
                        </PieChart>
                    </ChartContainer>
                     <div className="mt-4 flex flex-wrap justify-center gap-2">
                        {topSkills.map((item) => (
                            <div key={item.skill} className="flex items-center gap-1.5 text-xs">
                                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: item.fill }}/>
                                {item.skill}
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            <Card className="rounded-2xl shadow-lg border-none">
                <CardContent className="p-6">
                    <h3 className="font-headline text-xl font-bold text-gray-800 mb-4">Your Profile Strength</h3>
                    <div className="flex items-center gap-4">
                        <div className="relative h-24 w-24">
                            <svg className="h-full w-full" width="36" height="36" viewBox="0 0 36 36" xmlns="http://www.w3.org/2000/svg">
                                <circle cx="18" cy="18" r="16" fill="none" className="stroke-current text-gray-200" strokeWidth="3"></circle>
                                <circle cx="18" cy="18" r="16" fill="none" className="stroke-current text-green-500" strokeWidth="3" strokeDasharray="100" strokeDashoffset="25" strokeLinecap="round"></circle>
                            </svg>
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-2xl font-bold text-green-600">75%</div>
                        </div>
                        <div className="flex-1">
                            <p className="text-sm text-gray-600">You have a strong profile! Add more projects to reach 100%.</p>
                            <Button variant="link" className="px-0 h-auto text-primary">Update Profile</Button>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </aside>
      </div>
    </div>
    </div>
  );
}

function FilterDropdown({ label }: { label: string }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="h-12 rounded-xl bg-white border-gray-300">
          {label} <ChevronDown className="ml-2 h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem>Option 1</DropdownMenuItem>
        <DropdownMenuItem>Option 2</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function SortDropdown() {
  return (
     <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="h-12 rounded-xl">
          Sort by: <span className="font-semibold ml-1">Fit Score</span> <ChevronDown className="ml-2 h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem>Fit Score</DropdownMenuItem>
        <DropdownMenuItem>Newest</DropdownMenuItem>
        <DropdownMenuItem>Duration</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
