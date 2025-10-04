
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";

export default function BlogPostPage() {
  return (
    <div className="mx-auto w-full max-w-4xl">
        <Card>
        <CardHeader>
            <div className="flex flex-wrap gap-2 mb-4">
            <Badge variant="secondary">Career Advice</Badge>
            <Badge variant="secondary">Interviews</Badge>
            </div>
            <CardTitle className="font-headline text-3xl">How to Prepare for Your Next Interview</CardTitle>
            <CardDescription>By CareerConnect Experts | Published on June 1, 2024</CardDescription>
        </CardHeader>
        <CardContent>
            <article className="prose prose-lg max-w-none dark:prose-invert prose-p:text-justify prose-p:mb-6">
            <p>
                An interview is your opportunity to shine and show a potential employer why you're the best candidate for the job. Proper preparation can make all the difference. Here’s a guide to help you get ready.
            </p>

            <Image
                src="https://picsum.photos/seed/interview-prep/800/400"
                alt="Person preparing for an interview"
                width={800}
                height={400}
                className="rounded-lg my-8"
                data-ai-hint="interview preparation"
            />

            <h2>1. Research the Company and Role</h2>
            <p>
                Understand the company's mission, values, products, and recent news. Read the job description carefully and identify the key responsibilities and qualifications. This will help you tailor your answers to their specific needs.
            </p>

            <h2>2. Prepare Your "Tell Me About Yourself" Story</h2>
            <p>
                This is often the first question. Prepare a concise, compelling story that connects your experience and skills to the role you're interviewing for. It should be a 1-2 minute professional summary.
            </p>

            <h2>3. Practice Common Interview Questions</h2>
            <p>
                Use the STAR (Situation, Task, Action, Result) method to structure your answers for behavioral questions like "Tell me about a time you faced a challenge." Prepare concrete examples that showcase your skills and accomplishments.
            </p>

            <h2>4. Prepare Thoughtful Questions to Ask</h2>
            <p>
                Asking questions shows your interest and engagement. Prepare questions about the team, the role's challenges, company culture, and opportunities for growth. Avoid asking about salary or benefits until you have a job offer.
            </p>

            <h2>5. Plan Your Logistics</h2>
            <p>
                For an in-person interview, plan your route and arrive 10-15 minutes early. For a virtual interview, test your technology and ensure you have a professional setup. Dress professionally regardless of the format.
            </p>
            </article>
        </CardContent>
        </Card>
    </div>
  );
}
