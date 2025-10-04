
"use client";

import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartConfig,
} from "@/components/ui/chart";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell, PieChart, Pie, Legend, StackedBarChart } from "recharts";
import { recommendedOpportunities, opportunities, users } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Lightbulb, TrendingUp, Trophy, BookOpen } from "lucide-react";
import React from "react";
import type { Student } from "@/lib/types";

// --- Data Aggregation ---

// 1. Skill Gap Data (Skills student is missing)
const skillGapData = recommendedOpportunities.reduce((acc, opp) => {
  opp.skillGap.forEach(skill => {
    const existing = acc.find(item => item.skill === skill);
    if (existing) {
      existing.count++;
    } else {
      acc.push({ skill, count: 1 });
    }
  });
  return acc;
}, [] as { skill: string; count: number }[]).sort((a, b) => b.count - a.count);

// 2. Strongest Skills Data (Skills student has that are in demand)
const student = users.find(u => u.id === 'user-1') as Student;
const strongSkillsData = student.skills.map(skill => {
    const demandCount = opportunities.filter(opp => opp.requiredSkills.includes(skill)).length;
    return { skill, count: demandCount };
}).sort((a, b) => b.count - a.count).slice(0, 5);


// 3. Skill Demand by Type
const skillDemandByType = opportunities.reduce((acc, opp) => {
    opp.requiredSkills.forEach(skill => {
        if (!acc[skill]) {
            acc[skill] = { skill, Internship: 0, Workshop: 0, Project: 0 };
        }
        acc[skill][opp.type]++;
    });
    return acc;
}, {} as Record<string, { skill: string, Internship: number, Workshop: number, Project: number }>);

const skillDemandByTypeData = Object.values(skillDemandByType).sort((a,b) => (b.Internship + b.Project + b.Workshop) - (a.Internship + a.Project + a.Workshop)).slice(0, 5);


// 4. Top Skills in Department
const departmentStudents = users.filter(u => u.role === 'student' && u.department === student.department) as Student[];
const departmentSkills = departmentStudents.flatMap(s => s.skills).reduce((acc, skill) => {
    acc[skill] = (acc[skill] || 0) + 1;
    return acc;
}, {} as Record<string, number>);
const topDepartmentSkills = Object.entries(departmentSkills).sort((a,b) => b[1] - a[1]).slice(0,5).map(entry => ({skill: entry[0], count: entry[1]}));

// 5. Emerging Skills (Static for demo)
const emergingSkills = ["Rust", "GraphQL", "WebAssembly", "Solidity", "Next.js"];


// --- Chart Configurations ---
const chartConfig = {
  count: { label: "Opportunities" },
  ...skillGapData.reduce((acc, item, index) => {
    acc[item.skill] = { label: item.skill, color: `hsl(var(--chart-${(index % 5) + 1}))` };
    return acc;
  }, {} as any),
} satisfies ChartConfig;

const strongSkillsChartConfig = {
    count: { label: "In Demand" },
     ...strongSkillsData.reduce((acc, item, index) => {
    acc[item.skill] = { label: item.skill, color: `hsl(var(--chart-${(index % 5) + 1}))` };
    return acc;
  }, {} as any),
} satisfies ChartConfig;


const typeChartConfig: ChartConfig = {
    Internship: { label: "Internships", color: "hsl(var(--chart-1))" },
    Project: { label: "Projects", color: "hsl(var(--chart-2))" },
    Workshop: { label: "Workshops", color: "hsl(var(--chart-3))" },
};


// --- Component ---

export default function SkillGapPage() {
  const suggestedWorkshop = React.useMemo(() => {
    if (skillGapData.length === 0) return null;
    const topSkill = skillGapData[0].skill;
    return opportunities.find(o => o.type === 'Workshop' && o.requiredSkills.includes(topSkill));
  }, []);

  return (
    <div>
      <PageHeader
        title="Skill Gap Analysis"
        description="Identify the skills you need to develop for your desired opportunities."
      />
      <div className="grid gap-8 grid-cols-1 lg:grid-cols-3">

        {/* Main Skill Gap Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="font-headline">Most Required Skills You're Missing</CardTitle>
            <CardDescription>
              This chart shows which skills appear most frequently in the requirements of your recommended jobs.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={skillGapData} layout="vertical" margin={{ left: 20, top: 5, right: 5, bottom: 5 }}>
                  <YAxis dataKey="skill" type="category" tickLine={false} axisLine={false} tickMargin={10} width={100} />
                  <XAxis dataKey="count" type="number" hide />
                  <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
                  <Bar dataKey="count" radius={5}>
                    {skillGapData.map((entry) => (
                      <Cell key={`cell-${entry.skill}`} fill={chartConfig[entry.skill]?.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Your Strongest Skills */}
        <Card>
            <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2">
                    <Trophy className="size-5 text-yellow-500" />
                    Your Strongest Skills
                </CardTitle>
                <CardDescription>Your existing skills that are most in-demand right now.</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={strongSkillsChartConfig} className="min-h-[300px] w-full">
                     <BarChart data={strongSkillsData} layout="vertical" margin={{ left: 20, top: 5, right: 5, bottom: 5 }}>
                        <YAxis dataKey="skill" type="category" tickLine={false} axisLine={false} tickMargin={10} width={80}/>
                        <XAxis dataKey="count" type="number" hide />
                        <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
                        <Bar dataKey="count" radius={5}>
                             {strongSkillsData.map((entry) => (
                                <Cell key={`cell-${entry.skill}`} fill={strongSkillsChartConfig[entry.skill]?.color} />
                            ))}
                        </Bar>
                    </BarChart>
                </ChartContainer>
            </CardContent>
        </Card>

        {/* Skill Demand by Opportunity Type */}
        <Card className="lg:col-span-3">
             <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2">
                    <BookOpen className="size-5 text-primary" />
                    Skill Demand by Opportunity Type
                </CardTitle>
                <CardDescription>See which skills are needed for internships, projects, and workshops.</CardDescription>
            </CardHeader>
             <CardContent>
                <ChartContainer config={typeChartConfig} className="min-h-[300px] w-full">
                    <ResponsiveContainer width="100%" height={300}>
                       <StackedBarChart data={skillDemandByTypeData} layout="vertical" margin={{ left: 20, top: 5, right: 5, bottom: 5 }}>
                             <YAxis dataKey="skill" type="category" tickLine={false} axisLine={false} tickMargin={10} width={100} />
                             <XAxis type="number" hide/>
                             <ChartTooltip content={<ChartTooltipContent />} />
                             <Legend content={<ChartTooltipContent />} />
                             <Bar dataKey="Internship" stackId="a" fill="var(--color-Internship)" radius={[4, 0, 0, 4]} />
                             <Bar dataKey="Project" stackId="a" fill="var(--color-Project)" />
                             <Bar dataKey="Workshop" stackId="a" fill="var(--color-Workshop)" radius={[0, 4, 4, 0]} />
                       </StackedBarChart>
                    </ResponsiveContainer>
                </ChartContainer>
            </CardContent>
        </Card>
        
        {/* Department & Trending Skills */}
         <Card className="lg:col-span-2">
            <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2">
                    <TrendingUp className="size-5 text-accent-foreground" />
                    Top & Trending Skills
                </CardTitle>
                <CardDescription>Most popular skills in your department and the industry.</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-8">
                <div>
                    <h3 className="font-semibold mb-2">Top in {student.department}</h3>
                    <div className="flex flex-col gap-2">
                        {topDepartmentSkills.map(item => (
                            <div key={item.skill} className="flex justify-between items-center text-sm">
                                <span>{item.skill}</span>
                                <Badge variant="secondary">{item.count} students</Badge>
                            </div>
                        ))}
                    </div>
                </div>
                 <div>
                    <h3 className="font-semibold mb-2">Emerging Skills to Watch</h3>
                    <div className="flex flex-wrap gap-2">
                        {emergingSkills.map(skill => (
                           <Badge key={skill} variant="outline">{skill}</Badge>
                        ))}
                    </div>
                </div>
            </CardContent>
        </Card>

        {/* Fill the Gap */}
        <Card>
            <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2">
                  <Lightbulb className="size-5 text-yellow-500" />
                  Fill the Gap
                </CardTitle>
                <CardDescription>We found a workshop that can help you learn a required skill.</CardDescription>
            </CardHeader>
            {suggestedWorkshop ? (
                <CardContent>
                    <h3 className="font-semibold">{suggestedWorkshop.title}</h3>
                    <p className="text-sm text-muted-foreground mb-2">{suggestedWorkshop.company}</p>
                    <div className="flex flex-wrap gap-1 mb-4">
                        {suggestedWorkshop.requiredSkills.map(skill => <Badge key={skill} variant="secondary">{skill}</Badge>)}
                    </div>
                    <Button asChild>
                        <Link href="#">View Workshop <ArrowRight className="ml-2 h-4 w-4"/></Link>
                    </Button>
                </CardContent>
            ) : (
               <CardContent>
                    <p className="text-sm text-muted-foreground">No relevant workshops found for your current skill gaps. Check back later!</p>
               </CardContent>
            )}
        </Card>

      </div>
    </div>
  );
}
