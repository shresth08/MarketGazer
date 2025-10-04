'use server';

/**
 * @fileOverview A stock price prediction AI agent.
 *
 * - generateStockPrediction - A function that generates the stock prediction.
 * - GenerateStockPredictionInput - The input type for the generateStockPrediction function.
 * - GenerateStockPredictionOutput - The return type for the generateStockPrediction function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateStockPredictionInputSchema = z.object({
  ticker: z.string().describe('The ticker symbol of the stock to predict.'),
});
export type GenerateStockPredictionInput = z.infer<
  typeof GenerateStockPredictionInputSchema
>;

const GenerateStockPredictionOutputSchema = z.object({
  predictedPrice: z
    .number()
    .describe('The predicted future stock price for the ticker.'),
  confidence: z
    .number()
    .describe(
      'A value from 0 to 1 indicating the confidence in the prediction.'
    ),
  rationale: z
    .string()
    .describe(
      'A brief explanation of the factors influencing the predicted price.'
    ),
});
export type GenerateStockPredictionOutput = z.infer<
  typeof GenerateStockPredictionOutputSchema
>;

export async function generateStockPrediction(
  input: GenerateStockPredictionInput
): Promise<GenerateStockPredictionOutput> {
  return generateStockPredictionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateStockPredictionPrompt',
  input: {schema: GenerateStockPredictionInputSchema},
  output: {schema: GenerateStockPredictionOutputSchema},
  prompt: `You are an expert financial analyst.  Based on market trends and historical data, predict the future stock price for the given ticker symbol, and provide a rationale.

  Ticker Symbol: {{{ticker}}}
  Instructions: provide the predicted stock price, confidence in your prediction (0-1), and a short rationale.
  The predicted price should be a number, not a range.
  Use the following format:
  \n{'predictedPrice': number, 'confidence': number, 'rationale': string}`,
});

const generateStockPredictionFlow = ai.defineFlow(
  {
    name: 'generateStockPredictionFlow',
    inputSchema: GenerateStockPredictionInputSchema,
    outputSchema: GenerateStockPredictionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
