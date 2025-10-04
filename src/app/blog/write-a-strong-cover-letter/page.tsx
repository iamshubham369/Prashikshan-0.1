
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
                <Badge variant="secondary">Cover Letters</Badge>
            </div>
            <CardTitle className="font-headline text-3xl">How to Write a Cover Letter That Gets Noticed</CardTitle>
            <CardDescription>By CareerConnect Experts | Published on June 1, 2024</CardDescription>
        </CardHeader>
        <CardContent>
            <article className="prose prose-lg max-w-none dark:prose-invert prose-p:text-justify prose-p:mb-6">
            <p>
                While some applications don't require one, a strong cover letter can be your secret weapon in a job search. It's your chance to tell your story, show your personality, and explain why you're the perfect fit for the role in a way your resume can't.
            </p>

            <Image
                src="https://picsum.photos/seed/cover-letter/800/400"
                alt="Person writing a cover letter"
                width={800}
                height={400}
                className="rounded-lg my-8"
                data-ai-hint="cover letter"
            />

            <h2>Key Components of a Strong Cover Letter</h2>

            <h3>1. A Compelling Opening</h3>
            <p>
                Start with a hook that grabs the reader's attention. Mention the specific role you're applying for and express your enthusiasm for the company. Avoid generic openings like "To Whom It May Concern."
            </p>

            <h3>2. Connect Your Skills to Their Needs</h3>
            <p>
                In the body paragraphs, don't just repeat your resume. Pick 2-3 key requirements from the job description and provide specific examples of how your experience and skills meet those needs. This shows you've done your homework.
            </p>
            
            <h3>3. Show, Don't Just Tell</h3>
            <p>
                Instead of saying you are a "great team player," describe a situation where you successfully collaborated on a project. Use storytelling to make your skills and accomplishments more tangible and memorable.
            </p>

            <h3>4. Express Your Passion</h3>
            <p>
                Explain why you are passionate about this specific company and industry. What about their mission or products excites you? This personal touch can make a huge difference.
            </p>

            <h3>5. A Clear Closing and Call to Action</h3>
            <p>
                End your letter by reiterating your interest and confidence in your ability to succeed in the role. State that you look forward to discussing your qualifications further in an interview. Finish with a professional closing like "Sincerely" or "Best regards."
            </p>
            </article>
        </CardContent>
        </Card>
    </div>
  );
}
