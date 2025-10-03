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

const StudentProfileSchema = z.object({
  name: z.string(),
  department: z.string(),
  skills: z.array(z.string()),
  interests: z.array(z.string()),
});

const OpportunitySchema = z.object({
  id: z.string(),
  title: z.string(),
  company: z.string(),
  type: z.enum(['Internship', 'Workshop', 'Project']),
  description: z.string(),
  requiredSkills: z.array(z.string()),
});

const PersonalizedOpportunityRecommendationsInputSchema = z.object({
  studentProfile: StudentProfileSchema,
  availableOpportunities: z.array(OpportunitySchema),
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
- Name: {{{studentProfile.name}}}
- Department: {{{studentProfile.department}}}
- Skills: {{#each studentProfile.skills}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
- Interests: {{#each studentProfile.interests}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

Available Opportunities:
{{#each availableOpportunities}}
- Title: {{{this.title}}}
  - Company: {{{this.company}}}
  - Type: {{{this.type}}}
  - Required Skills: {{#each this.requiredSkills}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
{{/each}}


For each opportunity, identify the required skills and the skill gap for the student.
A skill gap is a list of skills from the opportunity's required skills that are NOT in the student's skills list.
Also, provide a relevance score indicating how well the opportunity matches the student's profile. The score should be between 0 and 100.
A higher score means a better match. The relevance score is the primary factor for recommendations.
The score is calculated as: (number of matched skills / number of required skills) * 100.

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
