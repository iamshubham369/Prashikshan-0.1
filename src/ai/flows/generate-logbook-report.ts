'use server';

/**
 * @fileOverview An AI agent for generating internship logbook reports.
 * 
 * - generateLogbookReport - A function that generates a report from logbook entries.
 * - GenerateLogbookReportInput - The input type for the function.
 * - GenerateLogbookReportOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import type { LogbookEntry } from '@/lib/types';

const LogbookEntrySchema = z.object({
    id: z.string(),
    date: z.string(),
    content: z.string(),
});

const GenerateLogbookReportInputSchema = z.object({
  logEntries: z.array(LogbookEntrySchema),
});
export type GenerateLogbookReportInput = z.infer<typeof GenerateLogbookReportInputSchema>;

const GenerateLogbookReportOutputSchema = z.string().describe('A formatted internship report in Markdown format.');
export type GenerateLogbookReportOutput = z.infer<typeof GenerateLogbookReportOutputSchema>;


export async function generateLogbookReport(input: GenerateLogbookReportInput): Promise<GenerateLogbookReportOutput> {
  return generateLogbookReportFlow(input);
}


const prompt = ai.definePrompt({
  name: 'generateLogbookReportPrompt',
  input: { schema: GenerateLogbookReportInputSchema },
  output: { format: 'markdown' },
  prompt: `You are an expert career services advisor. A student has provided a list of their internship logbook entries. 
  Your task is to synthesize these entries into a professional, well-structured internship report.

  The report should be in Markdown format and include the following sections:
  1.  **Summary of Activities:** A high-level overview of the work performed during the internship period.
  2.  **Key Accomplishments:** A bulleted list highlighting the most significant achievements and contributions.
  3.  **Skills Utilized & Developed:** A section discussing the technical and soft skills that were applied and learned.
  4.  **Challenges & Solutions:** Describe any challenges faced and how they were overcome.
  5.  **Learning Outcomes:** A concluding summary of what the student learned and how it will impact their career goals.

  Use the provided log entries to populate these sections. Infer the accomplishments and skills from the descriptions. Be clear, concise, and professional.

  Logbook Entries:
  {{#each logEntries}}
  - Date: {{{this.date}}}
    - Entry: {{{this.content}}}
  {{/each}}
  `,
});

const generateLogbookReportFlow = ai.defineFlow(
  {
    name: 'generateLogbookReportFlow',
    inputSchema: GenerateLogbookReportInputSchema,
    outputSchema: GenerateLogbookReportOutputSchema,
  },
  async (input) => {
    const response = await prompt(input);
    return response.text;
  }
);
