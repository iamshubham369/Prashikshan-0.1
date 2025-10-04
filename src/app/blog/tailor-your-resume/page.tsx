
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
            <Badge variant="secondary">Resumes</Badge>
            </div>
            <CardTitle className="font-headline text-3xl">Why You Need to Tailor Your Resume (And How to Do It)</CardTitle>
            <CardDescription>By CareerConnect Experts | Published on June 1, 2024</CardDescription>
        </CardHeader>
        <CardContent>
            <article className="prose prose-lg max-w-none dark:prose-invert prose-p:text-justify prose-p:mb-6">
            <p>
                Sending the same generic resume to every job application is a common mistake. To stand out in a competitive job market, you must tailor your resume to each specific role. Here's why it's crucial and how to do it effectively.
            </p>

            <Image
                src="https://picsum.photos/seed/resume-tailor/800/400"
                alt="Person tailoring a resume"
                width={800}
                height={400}
                className="rounded-lg my-8"
                data-ai-hint="resume writing"
            />

            <h2>Why Tailor Your Resume?</h2>
            <p>
                Most companies use Applicant Tracking Systems (ATS) to scan resumes for keywords from the job description. A tailored resume ensures you get past the ATS and demonstrates to the hiring manager that you've done your research and are genuinely interested in the position.
            </p>

            <h2>How to Tailor Your Resume: A Step-by-Step Guide</h2>
            
            <h3>1. Analyze the Job Description</h3>
            <p>
                Carefully read the job description and identify the key skills, qualifications, and responsibilities. Make a list of these keywords.
            </p>

            <h3>2. Update Your Professional Summary</h3>
            <p>
                Rewrite your summary at the top of your resume to align with the specific role. Mention the job title you're applying for and highlight 2-3 of your most relevant qualifications.
            </p>

            <h3>3. Highlight Relevant Skills</h3>
            <p>
                Integrate the keywords you identified from the job description into your skills section and throughout your work experience descriptions. Be honest—only include skills you actually possess.
            </p>
            
            <h3>4. Quantify Your Accomplishments</h3>
            <p>
                Whenever possible, use numbers and data to quantify your achievements. For example, instead of saying "Managed social media," say "Increased social media engagement by 30% over six months."
            </p>

            <h3>5. Prioritize Your Experience</h3>
            <p>
                Order the bullet points under each job experience to showcase the most relevant accomplishments first. If you have a lot of experience, you might even consider removing older or less relevant roles.
            </p>
            </article>
        </CardContent>
        </Card>
    </div>
  );
}
