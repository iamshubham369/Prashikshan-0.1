

'use client';

import { useState, useEffect } from "react";
import { ArrowRight, Briefcase, School, User, Users, Search, Link as LinkIcon, Award, CheckCircle, GraduationCap, Zap, Newspaper, LogOut } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Logo } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getStudent } from "@/lib/data";
import type { Student } from "@/lib/types";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";


const roles = [
  {
    name: "Student",
    icon: <User className="h-8 w-8" />,
    description: "Find personalized opportunities and track your career growth.",
    href: "/student",
  },
  {
    name: "Faculty",
    icon: <School className="h-8 w-8" />,
    description: "Guide students and monitor their progress with powerful analytics.",
    href: "/faculty",
  },
  {
    name: "Industry",
    icon: <Briefcase className="h-8 w-8" />,
    description: "Discover and recruit top talent by posting jobs and projects.",
    href: "/industry",
  },
   {
    name: "Admin",
    icon: <Users className="h-8 w-8" />,
    description: "Manage users, opportunities, and oversee the platform's ecosystem.",
    href: "/admin",
  },
];

const howItWorks = [
    {
        icon: <Search className="h-8 w-8" />,
        title: "Discover",
        description: "Explore opportunities perfectly matched to your skills and interests with our AI-powered recommendation engine."
    },
    {
        icon: <LinkIcon className="h-8 w-8" />,
        title: "Connect",
        description: "Apply for jobs, get recommended by faculty, and connect with top companies looking for fresh talent."
    },
    {
        icon: <Award className="h-8 w-8" />,
        title: "Succeed",
        description: "Build your career path with valuable experience from internships, projects, and skill-building workshops."
    }
]

const quickStart = {
    student: [
        { title: "Complete Your Profile", description: "Add your skills and interests to get personalized recommendations." },
        { title: "Browse Recommendations", description: "Explore opportunities selected by AI just for you." },
        { title: "Apply & Grow", description: "Apply to your first opportunity and start your journey." },
    ],
    faculty: [
        { title: "View Your Students", description: "See the students in your department and track their progress." },
        { title: "Make Recommendations", description: "Guide students towards promising opportunities." },
        { title: "Analyze Trends", description: "Use analytics to understand in-demand skills." },
    ],
    industry: [
        { title: "Post an Opportunity", description: "Share your job, project, or workshop with thousands of students." },
        { title: "Find AI Matches", description: "Discover top candidates perfectly suited for your roles." },
        { title: "Recruit Top Talent", description: "Connect with and hire the next generation of leaders." },
    ]
}

const blogPosts = [
    {
        title: "5 Tips for Nailing Your Virtual Interview",
        category: "Career Advice",
        href: "/blog/5-tips-for-nailing-your-virtual-interview",
        image: "https://picsum.photos/seed/blog1/600/400"
    },
    {
        title: "The Top In-Demand Tech Skills for 2025",
        category: "Industry Trends",
        href: "/blog/the-top-in-demand-tech-skills-for-2025",
        image: "https://picsum.photos/seed/blog2/600/400"
    },
    {
        title: "How to Leverage AI in Your Job Search",
        category: "Technology",
        href: "/blog/how-to-leverage-ai-in-your-job-search",
        image: "https://picsum.photos/seed/blog3/600/400"
    }
]

export default function Home() {
    const [user, setUser] = useState<Student | null>(null);

    useEffect(() => {
        // In a real app, this would be determined by an auth provider.
        // For this demo, we'll simulate a logged-in user after a short delay.
        const timer = setTimeout(() => {
            const studentUser = getStudent("user-1");
            if (studentUser) {
                setUser(studentUser);
            }
        }, 2000); // Simulate login after 2 seconds

        return () => clearTimeout(timer);
    }, []);


  return (
    <div className="flex flex-col min-h-screen">
      <header className="fixed top-0 left-0 right-0 px-4 lg:px-6 h-16 flex items-center z-50 bg-background/20 backdrop-blur-sm">
        <Link href="#" className="flex items-center justify-center gap-2" prefetch={false}>
          <Logo className="h-6 w-6 text-white" />
          <span className="text-xl font-bold font-headline tracking-tight text-white">BrightPath</span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
            {user ? (
                 <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                    <Button variant="secondary" size="icon" className="rounded-full">
                        <Avatar className="h-8 w-8">
                        <AvatarImage src={user.avatarUrl} alt={user.name} />
                        <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <span className="sr-only">Toggle user menu</span>
                    </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                    <DropdownMenuLabel className="font-normal">
                        <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium leading-none">{user.name}</p>
                        <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
                        </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                        <Link href="/student"><User className="mr-2 h-4 w-4" />Dashboard</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                        <Link href="/profile"><User className="mr-2 h-4 w-4" />Profile</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setUser(null)}>
                        <LogOut className="mr-2 h-4 w-4" />Log out
                    </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            ) : (
                <>
                    <Button asChild variant="ghost" className="text-white hover:bg-white/10 hover:text-white">
                        <Link href="/login">
                        Login
                        </Link>
                    </Button>
                    <Button asChild variant="outline" className="text-white border-white bg-transparent hover:bg-white hover:text-primary">
                        <Link href="/signup">
                        Sign Up <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </>
            )}
        </nav>
      </header>
      <main className="flex-1">
        <section className="relative w-full h-screen flex items-center justify-center text-center bg-cover bg-center" style={{ backgroundImage: "url('https://picsum.photos/seed/futuristic%20path/1600/1200')" }}>
            <div className="absolute inset-0 bg-black/50" />
            <div className="relative z-10 container px-4 md:px-6">
                <div className="flex flex-col items-center space-y-4">
                    <h1 className="text-4xl font-bold font-headline tracking-tighter sm:text-5xl xl:text-6xl/none text-white">
                        Connect. Grow. Succeed.
                    </h1>
                    <p className="max-w-[700px] text-gray-200 md:text-xl">
                        BrightPath is the ultimate platform bridging the gap between academia and industry. Discover tailored opportunities, get personalized recommendations, and kickstart your career.
                    </p>
                    <Button size="lg" asChild>
                        <Link href="/signup">Get Started Today</Link>
                    </Button>
                </div>
            </div>
        </section>

        <section id="how-it-works" className="w-full py-12 md:py-24 lg:py-32 bg-muted">
            <div className="container px-4 md:px-6">
                 <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
                    <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary font-medium">How It Works</div>
                    <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">Your Journey to Success</h2>
                    <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
                        A simple, streamlined process to connect you with your future.
                    </p>
                </div>
                <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-3 md:gap-12">
                    {howItWorks.map(step => (
                        <div key={step.title} className="grid gap-4 text-center">
                             <div className="mx-auto p-4 rounded-full bg-primary/20 text-primary mb-4 w-fit">
                                {step.icon}
                            </div>
                            <h3 className="text-xl font-bold font-headline">{step.title}</h3>
                            <p className="text-muted-foreground">{step.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
        
        <section id="roles" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">Choose Your Role</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Select your role to access a dashboard tailored to your needs.
                </p>
              </div>
            </div>
            <div className="mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
              {roles.map((role) => (
                <Link href={role.href} key={role.name} className="group">
                  <Card className="h-full transition-all duration-300 ease-in-out group-hover:border-primary group-hover:shadow-lg group-hover:-translate-y-2">
                    <CardHeader className="items-center text-center">
                      <div className="p-4 rounded-full bg-primary/10 text-primary mb-4">
                        {role.icon}
                      </div>
                      <CardTitle className="font-headline">{role.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-center">{role.description}</CardDescription>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="success-path" className="w-full py-12 md:py-24 lg:py-32 bg-muted">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
                    <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">From Classroom to Career</h2>
                    <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
                        See how BrightPath helps students turn academic knowledge into real-world success.
                    </p>
                </div>
                <div className="relative">
                    <div className="absolute left-1/2 h-full w-0.5 bg-border -translate-x-1/2"></div>
                    <div className="grid grid-cols-1 gap-12">
                        <div className="flex items-center gap-8">
                            <div className="w-1/2 flex justify-end">
                                <Card className="w-full max-w-sm">
                                    <CardHeader>
                                        <CardTitle className="font-headline text-xl">Finds a Project</CardTitle>
                                        <CardDescription>A CS student discovers a challenging backend project on BrightPath.</CardDescription>
                                    </CardHeader>
                                </Card>
                            </div>
                            <div className="p-3 rounded-full bg-primary text-primary-foreground z-10">
                                <GraduationCap className="h-6 w-6"/>
                            </div>
                            <div className="w-1/2"></div>
                        </div>
                        <div className="flex items-center gap-8">
                            <div className="w-1/2"></div>
                             <div className="p-3 rounded-full bg-primary text-primary-foreground z-10">
                                <CheckCircle className="h-6 w-6"/>
                            </div>
                            <div className="w-1/2 flex justify-start">
                                <Card className="w-full max-w-sm">
                                    <CardHeader>
                                        <CardTitle className="font-headline text-xl">Gets Recommended</CardTitle>
                                        <CardDescription>Their professor notices their work and recommends them for an internship.</CardDescription>
                                    </CardHeader>
                                </Card>
                            </div>
                        </div>
                        <div className="flex items-center gap-8">
                             <div className="w-1/2 flex justify-end">
                                <Card className="w-full max-w-sm">
                                    <CardHeader>
                                        <CardTitle className="font-headline text-xl">Lands an Internship</CardTitle>
                                        <CardDescription>The student aces the interview and lands a summer internship at TechCorp.</CardDescription>
                                    </CardHeader>
                                </Card>
                            </div>
                             <div className="p-3 rounded-full bg-primary text-primary-foreground z-10">
                                <Briefcase className="h-6 w-6"/>
                            </div>
                           <div className="w-1/2"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section id="quick-start" className="w-full py-12 md:py-24 lg:py-32">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
                    <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">Get Started in Minutes</h2>
                    <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
                        Follow these simple steps to unlock your potential.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline text-xl">For Students</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {quickStart.student.map((item, index) => (
                                <div key={item.title} className="flex items-start gap-4">
                                    <div className="flex items-center justify-center h-8 w-8 rounded-full bg-primary/10 text-primary font-bold">{index + 1}</div>
                                    <div>
                                        <h3 className="font-semibold">{item.title}</h3>
                                        <p className="text-sm text-muted-foreground">{item.description}</p>
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                     <Card>
                        <CardHeader>
                            <CardTitle className="font-headline text-xl">For Faculty</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {quickStart.faculty.map((item, index) => (
                                <div key={item.title} className="flex items-start gap-4">
                                    <div className="flex items-center justify-center h-8 w-8 rounded-full bg-primary/10 text-primary font-bold">{index + 1}</div>
                                    <div>
                                        <h3 className="font-semibold">{item.title}</h3>
                                        <p className="text-sm text-muted-foreground">{item.description}</p>
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                     <Card>
                        <CardHeader>
                            <CardTitle className="font-headline text-xl">For Industry</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {quickStart.industry.map((item, index) => (
                                <div key={item.title} className="flex items-start gap-4">
                                    <div className="flex items-center justify-center h-8 w-8 rounded-full bg-primary/10 text-primary font-bold">{index + 1}</div>
                                    <div>
                                        <h3 className="font-semibold">{item.title}</h3>
                                        <p className="text-sm text-muted-foreground">{item.description}</p>
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>

        <section id="gamification" className="w-full py-12 md:py-24 lg:py-32 bg-muted">
            <div className="container grid items-center gap-8 px-4 md:px-6 lg:grid-cols-2 lg:gap-16">
                <div className="space-y-4">
                    <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary font-medium">Get Rewarded</div>
                    <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl">Make Progress, Earn Points</h2>
                    <p className="text-muted-foreground md:text-xl/relaxed">
                        BrightPath makes career development engaging. Earn points for applying to jobs, completing workshops, and building your profile. Level up your career readiness and stand out to employers.
                    </p>
                    <Button asChild size="lg">
                        <Link href="/signup">Start Earning Now</Link>
                    </Button>
                </div>
                <div className="flex justify-center">
                    <Card className="max-w-sm w-full shadow-lg">
                        <CardHeader>
                            <CardTitle className="font-headline flex items-center gap-2"><Zap className="text-yellow-500"/> Engagement Progress</CardTitle>
                            <CardDescription>Your activity on the platform earns you points.</CardDescription>
                        </CardHeader>
                        <CardContent>
                             <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-medium text-muted-foreground">Level 1</span>
                                <span className="text-sm font-bold">75 / 100 Points</span>
                            </div>
                            <div className="w-full bg-secondary rounded-full h-4">
                                <div className="bg-primary h-4 rounded-full" style={{width: "75%"}}></div>
                            </div>
                            <p className="text-xs text-muted-foreground mt-2">Apply for one more job to reach Level 2!</p>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>

        <section id="blog" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
              <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary font-medium">
                <Newspaper className="inline-block mr-2 h-4 w-4" />From the Blog
              </div>
              <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">Career Insights & Advice</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
                Stay ahead with the latest trends, tips, and news from our career experts.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.map((post) => (
                <Link key={post.title} href={post.href} className="group block overflow-hidden rounded-lg">
                  <Card className="relative w-full h-80 transition-transform duration-300 ease-in-out group-hover:scale-105">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-black/60 group-hover:bg-black/70 transition-colors" />
                    <div className="relative h-full flex flex-col justify-end p-6 text-white">
                      <Badge variant="secondary" className="w-fit mb-2">{post.category}</Badge>
                      <CardTitle className="font-headline text-xl">{post.title}</CardTitle>
                      <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <span className="flex items-center text-sm font-semibold">
                          Read More <ArrowRight className="ml-2 h-4 w-4" />
                        </span>
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t bg-card">
        <p className="text-xs text-muted-foreground">&copy; 2024 BrightPath. A Hackathon Submission.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link href="/about" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            About
          </Link>
          <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            Contact
          </Link>
          <span className="text-xs text-muted-foreground">v1.0.0</span>
        </nav>
      </footer>
    </div>
  );
}
