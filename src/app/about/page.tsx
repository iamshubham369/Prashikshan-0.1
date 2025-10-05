
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const teamMembers = [
    { name: "Aanya Sharma", role: "Project Lead & Frontend Dev", avatar: "https://api.dicebear.com/8.x/lorelei/svg?seed=aanya-sharma" },
    { name: "Rohan Verma", role: "Backend & AI Integration", avatar: "https://api.dicebear.com/8.x/lorelei/svg?seed=rohan-verma" },
    { name: "Priya Singh", role: "UI/UX Designer", avatar: "https://api.dicebear.com/8.x/lorelei/svg?seed=priya-singh" },
    { name: "Dr. Vikram Rao", role: "Faculty Advisor", avatar: "https://api.dicebear.com/8.x/lorelei/svg?seed=vikram-rao" },
]

export default function AboutPage() {
    return (
        <div className="container py-8 md:py-12">
            <Button asChild variant="outline" className="mb-8">
                <Link href="/">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Home
                </Link>
            </Button>

            <PageHeader
                title="About Prashikshan"
                description="Bridging students, faculty, and industry for career opportunities."
            />

            <div className="grid gap-8 mt-8">
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">Our Mission</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4 text-muted-foreground">
                        <p>
                            Prashikshan is a proof-of-concept application developed for a hackathon. Our goal is to demonstrate how AI can revolutionize career services in educational institutions. We aim to create a seamless ecosystem where students can find personalized career opportunities, faculty can mentor and track student progress, and industry partners can recruit top talent efficiently.
                        </p>
                        <p>
                            By leveraging generative AI for personalized recommendations and skill gap analysis, we empower students to take control of their career paths and make informed decisions.
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">The Team</CardTitle>
                    </CardHeader>
                    <CardContent>
                         <ul className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {teamMembers.map(member => (
                                <li key={member.name} className="text-center">
                                    <div className="mx-auto mb-2 size-20 rounded-full bg-muted flex items-center justify-center overflow-hidden">
                                        <Image src={member.avatar} alt={member.name} width={80} height={80} className="object-cover" />
                                    </div>
                                    <p className="font-semibold">{member.name}</p>
                                    <p className="text-sm text-muted-foreground">{member.role}</p>
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}


function UserIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  )
}
