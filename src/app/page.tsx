import { ArrowRight, Briefcase, School, User, Users, Search, Link as LinkIcon, Award } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { opportunities } from "@/lib/data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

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

const testimonials = [
    {
        name: "Aanya Sharma",
        role: "Computer Science Student",
        avatar: "https://i.pravatar.cc/150?u=aanya-sharma",
        quote: "CareerConnect's AI recommendations were spot on! I found an internship that perfectly matched my skills and career goals. It took the stress out of the job search."
    },
    {
        name: "Dr. Vikram Rao",
        role: "Faculty Advisor",
        avatar: "https://i.pravatar.cc/150?u=vikram-rao",
        quote: "The platform provides incredible insights into student progress and industry needs. It's an invaluable tool for guiding students toward successful careers."
    }
]

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        <section className="relative w-full h-screen flex items-center justify-center text-center bg-cover bg-center" style={{ backgroundImage: "url('https://picsum.photos/seed/fullscreen/1600/1200')" }}>
            <header className="absolute top-0 left-0 right-0 px-4 lg:px-6 h-16 flex items-center z-10">
              <Link href="#" className="flex items-center justify-center gap-2" prefetch={false}>
                <Logo className="h-6 w-6 text-white" />
                <span className="text-xl font-bold font-headline tracking-tight text-white">CareerConnect</span>
              </Link>
              <nav className="ml-auto flex gap-4 sm:gap-6">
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
              </nav>
            </header>
            <div className="absolute inset-0 bg-black/50" />
            <div className="relative z-10 container px-4 md:px-6">
                <div className="flex flex-col items-center space-y-4">
                    <h1 className="text-4xl font-bold font-headline tracking-tighter sm:text-5xl xl:text-6xl/none text-white">
                        Connect. Grow. Succeed.
                    </h1>
                    <p className="max-w-[700px] text-gray-200 md:text-xl">
                        CareerConnect is the ultimate platform bridging the gap between academia and industry. Discover tailored opportunities, get personalized recommendations, and kickstart your career.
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

        <section id="featured" className="w-full py-12 md:py-24 lg:py-32">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
                    <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">Featured Opportunities</h2>
                    <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
                        Get a glimpse of the exciting roles available right now on CareerConnect.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {opportunities.slice(0, 3).map(opp => (
                        <Card key={opp.id}>
                            <CardHeader>
                                <CardTitle className="font-headline text-xl">{opp.title}</CardTitle>
                                <CardDescription>{opp.company} - {opp.type}</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-muted-foreground line-clamp-3">{opp.description}</p>
                                <Button variant="link" asChild className="p-0 mt-4 h-auto">
                                    <Link href="#">Learn More <ArrowRight className="ml-2 h-4 w-4" /></Link>
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>

         <section id="testimonials" className="w-full py-12 md:py-24 lg:py-32 bg-muted">
            <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
                <div className="space-y-3">
                    <h2 className="text-3xl font-bold font-headline tracking-tighter md:text-4xl/tight">What Our Users Say</h2>
                    <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                        Hear from the people who are building their futures with CareerConnect.
                    </p>
                </div>
                <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 pt-12 md:grid-cols-2">
                    {testimonials.map(testimonial => (
                         <Card key={testimonial.name} className="text-left">
                            <CardContent className="p-6">
                                <p className="mb-4 text-muted-foreground">&ldquo;{testimonial.quote}&rdquo;</p>
                                <div className="flex items-center gap-3">
                                    <Avatar>
                                        <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                                        <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <p className="font-semibold">{testimonial.name}</p>
                                        <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t bg-card">
        <p className="text-xs text-muted-foreground">&copy; 2024 CareerConnect. A Hackathon Submission.</p>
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
