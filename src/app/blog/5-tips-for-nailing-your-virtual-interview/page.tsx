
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
            <CardTitle className="font-headline text-3xl">5 Tips for Nailing Your Virtual Interview</CardTitle>
            <CardDescription>By CareerConnect Experts | Published on June 1, 2024</CardDescription>
        </CardHeader>
        <CardContent>
            <article className="prose prose-lg max-w-none dark:prose-invert prose-p:text-justify prose-p:mb-6">
            <p>
                Virtual interviews have become a standard part of the hiring process. While convenient, they come with their own unique set of challenges. To help you succeed, we’ve compiled five essential tips to ensure you make a great impression and land your dream job.
            </p>

             <Image
                src="https://picsum.photos/seed/virtual-interview/800/400"
                alt="Virtual interview setup"
                width={800}
                height={400}
                className="rounded-lg my-8"
                data-ai-hint="virtual interview"
            />

            <h2>1. Master Your Tech Setup</h2>
            <p>
                Technical glitches are the last thing you want during an interview. Test your camera, microphone, and internet connection well in advance. Make sure the platform (Zoom, Google Meet, etc.) is installed and updated. A stable connection and clear audio/video show you’re prepared and professional.
            </p>

            <h2>2. Create a Professional Background</h2>
            <p>
                Your environment speaks volumes about you. Choose a quiet, well-lit space with a clean and neutral background. A tidy room or a professional virtual background is much better than a cluttered space. Ensure you won’t be interrupted by family, pets, or roommates.
            </p>
            
            <h2>3. Dress for Success</h2>
            <p>
                Just because you’re at home doesn’t mean you should dress casually. Dress as you would for an in-person interview. This not only shows respect for the interviewer but also helps you get into a professional mindset.
            </p>

            <h2>4. Practice Your Non-Verbal Communication</h2>
            <p>
                Body language is still crucial on camera. Maintain good posture, make eye contact by looking at the camera (not just the screen), and use hand gestures naturally. Smile and nod to show you’re engaged and actively listening.
            </p>

            <h2>5. Prepare and Follow Up</h2>
            <p>
                Research the company and your interviewer, and have thoughtful questions ready to ask. After the interview, send a thank-you email within 24 hours to reiterate your interest and express gratitude for their time. It’s a small gesture that leaves a lasting positive impression.
            </p>
            </article>
        </CardContent>
        </Card>
    </div>
  );
}
