'use server';
/**
 * @fileOverview An AI agent that summarizes recent economic news and provides an analysis of exchange rate stability for selected currencies.
 *
 * - aiMarketInsightsTool - A function that handles the economic news summary and exchange rate analysis process.
 * - AIMarketInsightsToolInput - The input type for the aiMarketInsightsTool function.
 * - AIMarketInsightsToolOutput - The return type for the aiMarketInsightsTool function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AIMarketInsightsToolInputSchema = z.object({
  currencies: z.array(z.string()).describe('An array of currency codes (e.g., "USD", "EUR") for which to analyze exchange rate stability.'),
  economicNews: z.string().describe('Recent economic news as a plain text string.'),
});
export type AIMarketInsightsToolInput = z.infer<typeof AIMarketInsightsToolInputSchema>;

const AIMarketInsightsToolOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the provided economic news.'),
  exchangeRateAnalysis: z.string().describe('An analysis of exchange rate stability for the specified currencies, considering the provided economic news. Explain how the news might impact their stability.'),
});
export type AIMarketInsightsToolOutput = z.infer<typeof AIMarketInsightsToolOutputSchema>;

export async function aiMarketInsightsTool(input: AIMarketInsightsToolInput): Promise<AIMarketInsightsToolOutput> {
  return aiMarketInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiMarketInsightsPrompt',
  input: { schema: AIMarketInsightsToolInputSchema },
  output: { schema: AIMarketInsightsToolOutputSchema },
  prompt: `You are an expert economic analyst specializing in global currency markets. Your task is to summarize recent economic news and provide an analysis of exchange rate stability for specific currencies.

Here is the recent economic news:
{{{economicNews}}}

Analyze the news focusing on these currencies: {{#each currencies}}- {{{this}}}
{{/each}}

Based on the provided economic news, provide:
1. A concise summary of the news.
2. An analysis of how this news might impact the exchange rate stability of the specified currencies. Explain your reasoning for each currency or for the group as a whole if the impact is general.`,
});

const aiMarketInsightsFlow = ai.defineFlow(
  {
    name: 'aiMarketInsightsFlow',
    inputSchema: AIMarketInsightsToolInputSchema,
    outputSchema: AIMarketInsightsToolOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
