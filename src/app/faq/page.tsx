
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { PageHeader } from "@/components/shared/page-header";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const faqs = [
    {
        question: "What is Prashikshan?",
        answer: "Prashikshan is an AI-powered platform designed to bridge the gap between academia and industry. We help students find personalized career opportunities, enable faculty to mentor them effectively, and provide industry partners with a streamlined way to recruit top talent."
    },
    {
        question: "Who can use Prashikshan?",
        answer: "Prashikshan is built for three core user groups: students seeking internships, projects, and workshops; faculty members who want to guide and track student progress; and industry partners looking to post opportunities and find qualified candidates."
    },
    {
        question: "How do I get started?",
        answer: "You can sign up by selecting your role (Student, Faculty, or Industry) on the signup page. Students should complete their profiles with skills and interests to receive the best AI-powered recommendations."
    },
    {
        question: "How does the AI recommendation work for students?",
        answer: "Our AI analyzes your profile, including your skills, department, and interests, and compares it against all available opportunities. It then calculates a 'Relevance Score' and identifies any 'Skill Gaps' to provide you with a personalized list of the most suitable internships, projects, and workshops."
    },
    {
        question: "What is a Skill Gap Analysis?",
        answer: "The Skill Gap Analysis is a feature for students that shows you which skills are most frequently required for your recommended jobs that you don't currently have listed on your profile. It helps you identify what you need to learn to become a stronger candidate."
    },
    {
        question: "How can I improve my opportunity recommendations?",
        answer: "The best way to improve your recommendations is to keep your profile updated! Regularly add new skills you've learned and refine your interests. The more information our AI has, the more accurate your matches will be."
    },
    {
        question: "As a faculty member, how can I help my students?",
        answer: "Faculty members can view all students within their department, track their activities, and recommend them for specific opportunities. This adds a layer of verification and helps guide students toward success."
    },
    {
        question: "What kind of analytics can faculty and admins see?",
        answer: "The platform provides analytics on opportunity distribution by type, in-demand skills, student engagement levels, and application trends over time. This helps the institution understand the career landscape and student interests better."
    },
    {
        question: "How do I find the right candidates as an industry partner?",
        answer: "After you post an opportunity, our AI automatically finds student profiles that are a strong match based on the required skills. You can view these matches on the 'Student Matches' page to quickly identify top talent."
    },
    {
        question: "Can I post different types of opportunities?",
        answer: "Yes! Industry partners can post three types of opportunities: Internships (paid or unpaid work experience), Workshops (short-term, skill-focused training sessions), and Projects (specific, outcome-based tasks)."
    },
    {
        question: "How does Prashikshan help with career development besides just job matching?",
        answer: "Prashikshan also features a blog with expert advice on resume building, interview preparation, and industry trends. Additionally, our gamified 'Engagement Progress' system encourages students to be proactive in their career development by earning points for activities."
    }
]


export default function FAQPage() {
    return (
        <div className="flex flex-col min-h-screen">
            <main className="flex-1 flex items-center justify-center">
                <div className="container py-12 md:py-24">
                     <div className="max-w-4xl mx-auto">
                        <div className="mb-8">
                            <Button asChild variant="outline">
                                <Link href="/">
                                    <ArrowLeft className="mr-2 h-4 w-4" />
                                    Back to Home
                                </Link>
                            </Button>
                        </div>
                        <PageHeader
                            title="Frequently Asked Questions"
                            description="Find answers to common questions about the Prashikshan platform."
                        />
                        <Accordion type="single" collapsible className="w-full">
                            {faqs.map((faq, index) => (
                                <AccordionItem value={`item-${index}`} key={index}>
                                    <AccordionTrigger className="text-left font-headline text-lg">{faq.question}</AccordionTrigger>
                                    <AccordionContent className="text-muted-foreground">
                                        {faq.answer}
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </div>
                </div>
            </main>
            <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t bg-card">
                <p className="text-xs text-muted-foreground">&copy; 2025 Prashikshan. A Hackathon Submission.</p>
                <nav className="sm:ml-auto flex gap-4 sm:gap-6">
                    <Link href="/about" className="text-xs hover:underline underline-offset-4" prefetch={false}>
                        About
                    </Link>
                    <Link href="/faq" className="text-xs hover:underline underline-offset-4" prefetch={false}>
                        FAQ
                    </Link>
                    <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
                        Contact
                    </Link>
                    <span className="text-xs text-muted-foreground">v1.0.0</span>
                </nav>
            </footer>
        </div>
    )
}
