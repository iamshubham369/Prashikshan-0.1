
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, XAxis, YAxis } from "recharts";
import { ChartContainer, ChartConfig, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";

const techSkillsData = [
    { skill: "AI/ML", demand: 95 },
    { skill: "Cybersecurity", demand: 92 },
    { skill: "Cloud Computing", demand: 88 },
    { skill: "Data Science", demand: 85 },
    { skill: "Software Dev", demand: 82 },
]

const chartConfig = {
    demand: {
        label: "Demand Score",
        color: "hsl(var(--chart-1))",
    },
} satisfies ChartConfig;


export default function BlogPostPage() {
  return (
    <div className="mx-auto w-full max-w-4xl">
        <Card>
        <CardHeader>
            <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="secondary">Industry Trends</Badge>
                <Badge variant="secondary">Technology</Badge>
            </div>
            <CardTitle className="font-headline text-3xl">The Top In-Demand Tech Skills for 2025</CardTitle>
            <CardDescription>By CareerConnect Experts | Published on June 1, 2024</CardDescription>
        </CardHeader>
        <CardContent>
            <article className="prose prose-lg max-w-none dark:prose-invert prose-p:text-justify prose-p:mb-6">
            <p>
                The tech landscape is constantly evolving, and staying ahead of the curve is crucial for career growth. As we look towards 2025, several key skills are emerging as essential for professionals. Here are the top skills that employers will be looking for.
            </p>

            <div className="my-8 rounded-lg border bg-card text-card-foreground shadow-sm">
                <ChartContainer config={chartConfig} className="min-h-[250px] w-full p-4">
                    <BarChart accessibilityLayer data={techSkillsData}>
                        <CartesianGrid vertical={false} />
                        <XAxis
                            dataKey="skill"
                            tickLine={false}
                            tickMargin={10}
                            axisLine={false}
                        />
                        <YAxis hide/>
                        <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                        <Bar dataKey="demand" fill="var(--color-demand)" radius={4} />
                    </BarChart>
                </ChartContainer>
             </div>


            <h2>1. Artificial Intelligence and Machine Learning</h2>
            <p>
                AI and ML continue to dominate the tech industry. Expertise in areas like natural language processing (NLP), deep learning, and AI model development is highly sought after. Proficiency in Python and libraries like TensorFlow and PyTorch is a must.
            </p>

            <h2>2. Cybersecurity</h2>
            <p>
                With the increasing frequency of cyber threats, cybersecurity professionals are more in demand than ever. Skills in network security, ethical hacking, cloud security, and data protection are critical for protecting organizations.
            </p>
            
            <h2>3. Cloud Computing</h2>
            <p>
                Expertise in cloud platforms like AWS, Microsoft Azure, and Google Cloud is essential. Companies are looking for professionals who can manage cloud infrastructure, develop cloud-native applications, and optimize cloud costs.
            </p>

            <h2>4. Data Science and Analytics</h2>
            <p>
                The ability to interpret large datasets and derive actionable insights remains a top priority for businesses. Skills in SQL, Python, R, and data visualization tools like Tableau or Power BI are invaluable.
            </p>

            <h2>5. Software Development (with a focus on Full-Stack)</h2>
            <p>
                Developers who are proficient in both front-end (React, Vue.js) and back-end (Node.js, Python, Go) technologies are extremely valuable. A full-stack skill set allows for versatility and a holistic understanding of the development process.
            </p>
            </article>
        </CardContent>
        </Card>
    </div>
  );
}
