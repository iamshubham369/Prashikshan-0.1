'use server';

/**
 * @fileOverview A personalized opportunity recommendation AI agent.
 *
 * - personalizedOpportunityRecommendations - A function that handles the opportunity recommendation process.
 * - PersonalizedOpportunityRecommendationsInput - The input type for the personalizedOpportunityRecommendations function.
 * - PersonalizedOpportunityRecommendationsOutput - The return type for the personalizedOpportunityRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedOpportunityRecommendationsInputSchema = z.object({
  studentProfile: z
    .string()
    .describe("The student's profile, including skills, interests, and experience."),
  availableOpportunities: z
    .string()
    .describe('A list of available opportunities, including internships, workshops, and projects.'),
});
export type PersonalizedOpportunityRecommendationsInput = z.infer<
  typeof PersonalizedOpportunityRecommendationsInputSchema
>;

const RecommendedOpportunitySchema = z.object({
  title: z.string().describe('The title of the opportunity.'),
  type: z.string().describe('The type of opportunity (Internship, Workshop, Project).'),
  company: z.string().describe('The company or organization offering the opportunity.'),
  requiredSkills: z.array(z.string()).describe('The skills required for the opportunity.'),
  skillGap: z.array(z.string()).describe('The skills the student is missing for this opportunity.'),
  relevanceScore: z
    .number()
    .describe('A score indicating the relevance of the opportunity to the student.'),
});

const PersonalizedOpportunityRecommendationsOutputSchema = z.array(
  RecommendedOpportunitySchema
);
export type PersonalizedOpportunityRecommendationsOutput = z.infer<
  typeof PersonalizedOpportunityRecommendationsOutputSchema
>;

export async function personalizedOpportunityRecommendations(
  input: PersonalizedOpportunityRecommendationsInput
): Promise<PersonalizedOpportunityRecommendationsOutput> {
  return personalizedOpportunityRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedOpportunityRecommendationsPrompt',
  input: {schema: PersonalizedOpportunityRecommendationsInputSchema},
  output: {schema: PersonalizedOpportunityRecommendationsOutputSchema},
  prompt: `You are an AI assistant that provides personalized opportunity recommendations to students.

You will receive a student profile and a list of available opportunities.
Your task is to analyze the student's profile and recommend the most relevant opportunities based on their skills and interests.

Student Profile:
{{studentProfile}}

Available Opportunities:
{{availableOpportunities}}

For each opportunity, identify the required skills and the skill gap for the student.
Also, provide a relevance score indicating how well the opportunity matches the student's profile.

Return a list of recommended opportunities, sorted by relevance score in descending order.

Output should be a JSON array of RecommendedOpportunitySchema objects.
Make sure to include all fields described in the schema.
`,
});

const personalizedOpportunityRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedOpportunityRecommendationsFlow',
    inputSchema: PersonalizedOpportunityRecommendationsInputSchema,
    outputSchema: PersonalizedOpportunityRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
