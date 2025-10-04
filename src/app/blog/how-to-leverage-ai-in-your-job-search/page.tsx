
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";

export default function BlogPostPage() {
  return (
    <div className="mx-auto w-full max-w-4xl">
        <Card>
        <CardHeader>
            <div className="flex flex-wrap gap-2 mb-4">
            <Badge variant="secondary">Technology</Badge>
            <Badge variant="secondary">Career Advice</Badge>
            </div>
            <CardTitle className="font-headline text-3xl">How to Leverage AI in Your Job Search</CardTitle>
            <CardDescription>By CareerConnect Experts | Published on June 1, 2024</CardDescription>
        </CardHeader>
        <CardContent>
            <article className="prose prose-lg max-w-none dark:prose-invert prose-p:text-justify prose-p:mb-6">
            <p>
                Artificial Intelligence is not just a buzzword; it’s a powerful tool that can revolutionize your job search. From finding opportunities to preparing for interviews, AI can give you a significant competitive edge. Here’s how you can leverage it.
            </p>

            <Image
                src="https://picsum.photos/seed/ai-job-search/800/400"
                alt="AI in job search"
                width={800}
                height={400}
                className="rounded-lg my-8"
                data-ai-hint="artificial intelligence"
            />

            <h2>1. Personalized Job Recommendations</h2>
            <p>
                Platforms like CareerConnect use AI to match your skills, interests, and experience with the most relevant job opportunities. By keeping your profile updated, you can let the AI do the heavy lifting of finding jobs that are a perfect fit for you.
            </p>

            <h2>2. Resume and Cover Letter Optimization</h2>
            <p>
                AI tools can help you tailor your resume and cover letter for each application. They can scan job descriptions, identify keywords, and suggest improvements to ensure your application passes through Applicant Tracking Systems (ATS) and catches the eye of recruiters.
            </p>
            
            <h2>3. Skill Gap Analysis</h2>
            <p>
                AI can analyze the job market and your target roles to identify skills you may be lacking. This allows you to focus your learning and development efforts on what truly matters, making you a more attractive candidate.
            </p>

            <h2>4. Interview Preparation</h2>
            <p>
                There are AI-powered platforms that can conduct mock interviews, providing feedback on your answers, speaking pace, and even your body language. This practice can build your confidence and help you polish your interviewing skills.
            </p>

            <h2>5. Networking and Outreach</h2>
            <p>
                AI can also help you identify key people to connect with at your target companies. It can suggest networking messages and help you stay organized as you build professional relationships, turning a tedious process into a strategic advantage.
            </p>
            </article>
        </CardContent>
        </Card>
    </div>
  );
}
