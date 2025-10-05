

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
  Award,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';

const internships = [
  {
    logo: 'https://i.pravatar.cc/40?u=techcorp',
    title: 'Frontend Developer Intern',
    company: 'TechCorp',
    location: 'Remote',
    duration: '3 Months',
    stipend: '₹25,000/mo',
    posted: '2 days ago',
    skills: ['React', 'JS', 'UI/UX'],
    fitScore: 92,
    credits: 3,
  },
  {
    logo: 'https://i.pravatar.cc/40?u=datainsights',
    title: 'Data Science Intern',
    company: 'Data Insights',
    location: 'Bangalore',
    duration: '6 Months',
    stipend: '₹30,000/mo',
    posted: '1 week ago',
    skills: ['Python', 'SQL', 'ML'],
    fitScore: 88,
    credits: 3,
  },
  {
    logo: 'https://i.pravatar.cc/40?u=cloudnine',
    title: 'Cloud Engineering Intern',
    company: 'CloudNine',
    location: 'Remote',
    duration: '3 Months',
    stipend: '₹28,000/mo',
    posted: '3 days ago',
    skills: ['AWS', 'Docker', 'Go'],
    fitScore: 85,
    credits: 2,
  },
   {
    logo: 'https://i.pravatar.cc/40?u=innovatech',
    title: 'AI Research Intern',
    company: 'InnovaTech',
    location: 'Hyderabad',
    duration: '4 Months',
    stipend: '₹35,000/mo',
    posted: '5 days ago',
    skills: ['PyTorch', 'NLP', 'Python'],
    fitScore: 82,
    credits: 3,
  },
  {
    logo: 'https://i.pravatar.cc/40?u=pixelperfect',
    title: 'UI/UX Design Intern',
    company: 'PixelPerfect',
    location: 'Remote',
    duration: '2 Months',
    stipend: '₹20,000/mo',
    posted: '1 day ago',
    skills: ['Figma', 'UI/UX', 'Research'],
    fitScore: 79,
    credits: 2,
  },
  {
    logo: 'https://i.pravatar.cc/40?u=mobilesolutions',
    title: 'Mobile App Dev Intern',
    company: 'Mobile Solutions',
    location: 'Pune',
    duration: '3 Months',
    stipend: '₹22,000/mo',
    posted: '6 days ago',
    skills: ['React Native', 'Firebase'],
    fitScore: 76,
  },
];

const filters = [
    { label: 'Location', icon: <MapPin /> },
    { label: 'Duration', icon: <Clock /> },
    { label: 'Stipend', icon: <DollarSign /> },
    { label: 'Opportunity Type', icon: <Briefcase /> },
    { label: 'Work Mode', icon: <Laptop /> },
]

export default function InternshipsPage() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="bg-muted/40 min-h-full p-0 -m-8 rounded-none">
    <div className="container mx-auto py-8">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-3 space-y-8">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight">
              Prashikshan InternConnect
            </h1>
            <p className="mt-1 text-muted-foreground">
              Explore internships tailored for you by our AI.
            </p>
          </div>

          {/* Search and Filter Bar */}
          <Card>
            <div className="p-4 flex flex-col md:flex-row items-center gap-4">
              <div className="relative flex-grow w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="Search internships..."
                  className="pl-10 h-11"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="flex items-center gap-2">
                {filters.slice(0,2).map(filter => (
                    <FilterDropdown key={filter.label} label={filter.label} icon={filter.icon} />
                ))}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline">
                      More Filters <ChevronDown className="ml-2 h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    {filters.slice(2).map(filter => (
                         <DropdownMenuItem key={filter.label}>
                            {filter.icon}
                            <span>{filter.label}</span>
                         </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </Card>

          {/* Internship Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {internships.map((internship, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                    <div className="flex items-start justify-between">
                        <Image
                            src={internship.logo}
                            alt={`${internship.company} logo`}
                            width={40}
                            height={40}
                            className="rounded-full"
                        />
                        <Badge variant="outline" className="flex items-center gap-1.5">
                            <CheckCircle className="h-3 w-3 text-green-500" />
                            <span className='font-semibold'>{internship.fitScore}% Fit</span>
                        </Badge>
                    </div>
                  <CardTitle className="pt-4 font-headline">{internship.title}</CardTitle>
                  <CardDescription>{internship.company}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-sm text-muted-foreground flex flex-wrap gap-x-4 gap-y-2 mb-4">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="h-4 w-4" /> {internship.location}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="h-4 w-4" /> {internship.duration}
                    </div>
                     <div className="flex items-center gap-1.5">
                      <DollarSign className="h-4 w-4" /> {internship.stipend}
                    </div>
                    {internship.credits && (
                         <div className="flex items-center gap-1.5">
                            <Award className="h-4 w-4" /> {internship.credits} Credits
                        </div>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {internship.skills.map((skill) => (
                      <Badge key={skill} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-4">
                    <Button className="w-full" variant="outline">Details</Button>
                    <Button className="w-full">Apply</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Right Sidebar */}
        <aside className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Why these recommendations?</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Our AI analyzes your skills, interests, and profile information to find the best internship matches for you. The "Fit Score" indicates how well an opportunity aligns with your current qualifications.
              </p>
            </CardContent>
          </Card>
           <Card>
            <CardHeader>
              <CardTitle className="font-headline">Profile Strength</CardTitle>
            </CardHeader>
            <CardContent>
                <div className='text-center text-green-600 font-bold mb-2'>Strong</div>
                <div className='flex items-center justify-between text-xs text-muted-foreground mb-1'>
                    <span>75%</span>
                    <span>100%</span>
                </div>
              <div className="w-full bg-secondary rounded-full h-2.5">
                <div className="bg-green-500 h-2.5 rounded-full" style={{width: "75%"}}></div>
              </div>
              <p className="text-xs text-muted-foreground mt-2">Complete your profile to get even better recommendations.</p>
              <Button variant="link" className="px-0 h-auto">Update Profile</Button>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
    </div>
  );
}

function FilterDropdown({ label, icon }: { label: string, icon: React.ReactNode }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">
          {icon}
          <span>{label}</span>
          <ChevronDown className="ml-2 h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>Option 1</DropdownMenuItem>
        <DropdownMenuItem>Option 2</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
