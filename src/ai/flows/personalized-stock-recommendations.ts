'use server';

/**
 * @fileOverview A personalized stock recommendation AI agent.
 *
 * - personalizedStockRecommendations - A function that provides personalized stock recommendations.
 * - PersonalizedStockRecommendationsInput - The input type for the personalizedStockRecommendations function.
 * - PersonalizedStockRecommendationsOutput - The return type for the personalizedStockRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedStockRecommendationsInputSchema = z.object({
  portfolio: z
    .string()
    .describe('A description of the user portfolio including stocks and quantities.'),
  riskPreferences: z
    .string()
    .describe('The risk preferences of the user (e.g., low, medium, high).'),
});
export type PersonalizedStockRecommendationsInput = z.infer<
  typeof PersonalizedStockRecommendationsInputSchema
>;

const PersonalizedStockRecommendationsOutputSchema = z.object({
  recommendations: z
    .string()
    .describe('A list of stock recommendations tailored to the user.'),
  reasoning: z
    .string()
    .describe('The reasoning behind the stock recommendations.'),
});
export type PersonalizedStockRecommendationsOutput = z.infer<
  typeof PersonalizedStockRecommendationsOutputSchema
>;

export async function personalizedStockRecommendations(
  input: PersonalizedStockRecommendationsInput
): Promise<PersonalizedStockRecommendationsOutput> {
  return personalizedStockRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedStockRecommendationsPrompt',
  input: {schema: PersonalizedStockRecommendationsInputSchema},
  output: {schema: PersonalizedStockRecommendationsOutputSchema},
  prompt: `You are an expert financial advisor providing personalized stock recommendations.

Based on the user's portfolio and risk preferences, provide a list of stock recommendations and the reasoning behind them.

User Portfolio: {{{portfolio}}}
Risk Preferences: {{{riskPreferences}}}

Consider the user's existing investments and risk tolerance when making recommendations.

Format your recommendations to be easily readable.
`,
});

const personalizedStockRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedStockRecommendationsFlow',
    inputSchema: PersonalizedStockRecommendationsInputSchema,
    outputSchema: PersonalizedStockRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
