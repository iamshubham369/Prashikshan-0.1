
"use client";

import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartConfig,
} from "@/components/ui/chart";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell } from "recharts";
import { recommendedOpportunities, opportunities } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Lightbulb } from "lucide-react";
import React from "react";

// Aggregate skill gaps from recommendations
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


const chartConfig = {
  count: {
    label: "Opportunities",
  },
  ...skillGapData.reduce((acc, item, index) => {
    acc[item.skill] = {
      label: item.skill,
      color: `hsl(var(--chart-${(index % 5) + 1}))`,
    };
    return acc;
  }, {} as any),
} satisfies ChartConfig;


export default function SkillGapPage() {
  // Find a workshop that teaches one of the top skill gaps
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
      <div className="grid gap-8 lg:grid-cols-3">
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
                <BarChart
                  data={skillGapData}
                  layout="vertical"
                  margin={{ left: 20, top: 5, right: 5, bottom: 5 }}
                >
                  <YAxis
                    dataKey="skill"
                    type="category"
                    tickLine={false}
                    axisLine={false}
                    tickMargin={10}
                    width={80}
                  />
                  <XAxis dataKey="count" type="number" hide />
                  <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent hideLabel />}
                  />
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

        <div className="space-y-8">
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
    </div>
  );
}
