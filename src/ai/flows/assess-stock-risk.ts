'use server';

/**
 * @fileOverview Provides a risk assessment for a given stock based on market volatility and recent news sentiment.
 *
 * - assessStockRisk -  A function that takes a stock ticker symbol and returns a risk assessment.
 * - AssessStockRiskInput - The input type for the assessStockRisk function.
 * - AssessStockRiskOutput - The return type for the assessStockRisk function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AssessStockRiskInputSchema = z.object({
  ticker: z.string().describe('The ticker symbol of the stock to assess.'),
});
export type AssessStockRiskInput = z.infer<typeof AssessStockRiskInputSchema>;

const AssessStockRiskOutputSchema = z.object({
  riskAssessment: z.string().describe('A comprehensive risk assessment of the stock, considering market volatility and news sentiment.'),
});
export type AssessStockRiskOutput = z.infer<typeof AssessStockRiskOutputSchema>;

export async function assessStockRisk(input: AssessStockRiskInput): Promise<AssessStockRiskOutput> {
  return assessStockRiskFlow(input);
}

const assessStockRiskPrompt = ai.definePrompt({
  name: 'assessStockRiskPrompt',
  input: {schema: AssessStockRiskInputSchema},
  output: {schema: AssessStockRiskOutputSchema},
  prompt: `You are a financial analyst who assesses the risk associated with stocks.

  Based on the ticker symbol, provide a risk assessment that incorporates market volatility and recent news sentiment.

  Ticker Symbol: {{{ticker}}}

  Consider these factors when crafting your assessment:
  - Market Volatility: Analyze the stock's price fluctuations over the past year.
  - News Sentiment: Review recent news articles and social media to gauge public perception.
  - Financial Health: Examine key financial ratios and indicators.

  Provide a risk assessment that summarizes potential risks associated with investing in this stock.
  The risk assessment should be comprehensive and easy to understand for investors.`,
});

const assessStockRiskFlow = ai.defineFlow({
  name: 'assessStockRiskFlow',
  inputSchema: AssessStockRiskInputSchema,
  outputSchema: AssessStockRiskOutputSchema,
}, async (input) => {
  const {output} = await assessStockRiskPrompt(input);
  return output!;
});
