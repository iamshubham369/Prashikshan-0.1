'use server';

/**
 * @fileOverview An AI agent for generating job opportunity descriptions.
 *
 * - generateOpportunityDescription - A function that generates job opportunity descriptions.
 * - GenerateOpportunityDescriptionInput - The input type for the generateOpportunityDescription function.
 * - GenerateOpportunityDescriptionOutput - The return type for the generateOpportunityDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateOpportunityDescriptionInputSchema = z.object({
  title: z.string().describe('The title of the job opportunity.'),
  requiredSkills: z.array(z.string()).describe('A list of required skills for the job opportunity.'),
});
export type GenerateOpportunityDescriptionInput = z.infer<typeof GenerateOpportunityDescriptionInputSchema>;

const GenerateOpportunityDescriptionOutputSchema = z.object({
  description: z.string().describe('A detailed description of the job opportunity.'),
});
export type GenerateOpportunityDescriptionOutput = z.infer<typeof GenerateOpportunityDescriptionOutputSchema>;

export async function generateOpportunityDescription(input: GenerateOpportunityDescriptionInput): Promise<GenerateOpportunityDescriptionOutput> {
  return generateOpportunityDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateOpportunityDescriptionPrompt',
  input: {schema: GenerateOpportunityDescriptionInputSchema},
  output: {schema: GenerateOpportunityDescriptionOutputSchema},
  prompt: `You are an expert in creating compelling job opportunity descriptions.

  Given the following job title and required skills, generate a detailed and engaging job description.

  Title: {{{title}}}
  Required Skills: {{#each requiredSkills}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
  `,
});

const generateOpportunityDescriptionFlow = ai.defineFlow(
  {
    name: 'generateOpportunityDescriptionFlow',
    inputSchema: GenerateOpportunityDescriptionInputSchema,
    outputSchema: GenerateOpportunityDescriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
