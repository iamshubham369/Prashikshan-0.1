'use server';
/**
 * @fileOverview A simple chatbot flow for BrightPath.
 *
 * - chat - A function that handles the chat conversation.
 * - ChatInput - The input type for the chat function.
 * - ChatOutput - The return type for the chat function.
 */

import { ai } from '@/ai/genkit';
import { ChatInputSchema, ChatOutputSchema, type ChatInput, type ChatOutput } from '../schemas/chatbot';

export async function chat(input: ChatInput): Promise<ChatOutput> {
  return chatFlow(input);
}

const chatFlow = ai.defineFlow(
  {
    name: 'chatbotFlow',
    inputSchema: ChatInputSchema,
    outputSchema: ChatOutputSchema,
  },
  async (input) => {
    const { history } = input;
    const model = ai.model('googleai/gemini-2.5-flash');

    const response = await ai.generate({
      model,
      prompt: `You are a helpful assistant for an app called BrightPath. BrightPath connects students with internships, workshops, and projects. It is used by students, faculty, and industry partners. Keep your answers concise and helpful.

      Here is the conversation history:
      ${history.map(msg => `${msg.role}: ${msg.content}`).join('\n')}
      `,
      history,
    });

    return response.text;
  }
);
