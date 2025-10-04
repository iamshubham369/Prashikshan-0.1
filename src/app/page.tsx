import { ArrowRight, Briefcase, School, User, Users } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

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
