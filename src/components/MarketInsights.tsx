"use client";

import React from "react";
import { aiMarketInsightsTool, AIMarketInsightsToolOutput } from "@/ai/flows/ai-market-insights-tool";
import { Button } from "@/components/ui/button";
import { Sparkles, Loader2, TrendingUp, Info } from "lucide-react";
import { CurrencyInfo } from "@/lib/currency-data";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";

interface MarketInsightsProps {
  currencies: CurrencyInfo[];
}

export function MarketInsights({ currencies }: MarketInsightsProps) {
  const [loading, setLoading] = React.useState(false);
  const [insights, setInsights] = React.useState<AIMarketInsightsToolOutput | null>(null);

  const fetchInsights = async () => {
    setLoading(true);
    try {
      const result = await aiMarketInsightsTool({
        currencies: currencies.map(c => c.code),
        economicNews: "Central banks globally are adjusting interest rates in response to inflation trends. Trade dynamics in Asia and Europe remain complex due to geopolitical factors. Technological shifts in payment systems are subtly impacting long-term currency demand."
      });
      setInsights(result);
    } catch (error) {
      console.error("Failed to fetch insights", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-12 space-y-6 max-w-2xl mx-auto">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-accent" />
          <h3 className="font-headline font-semibold text-lg">AI Market Analysis</h3>
        </div>
        {!insights && !loading && (
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={fetchInsights}
            className="text-accent hover:text-accent hover:bg-accent/10 font-medium"
          >
            Generate Insights
          </Button>
        )}
      </div>

      {loading && (
        <Card className="border-border/30 bg-card/30 backdrop-blur-sm animate-pulse">
          <CardContent className="p-8 flex flex-col items-center justify-center gap-4">
            <Loader2 className="h-8 w-8 text-primary animate-spin" />
            <p className="text-sm text-muted-foreground font-headline">Consulting global market news...</p>
          </CardContent>
        </Card>
      )}

      {insights && (
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <Card className="border-primary/20 bg-primary/5">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Info className="h-4 w-4 text-primary" />
                <CardTitle className="text-sm font-headline uppercase tracking-wider">News Summary</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {insights.summary}
              </p>
            </CardContent>
          </Card>

          <Card className="border-accent/20 bg-accent/5">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-accent" />
                <CardTitle className="text-sm font-headline uppercase tracking-wider">Stability Analysis</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-sm leading-relaxed whitespace-pre-line text-foreground/90">
                {insights.exchangeRateAnalysis}
              </div>
            </CardContent>
          </Card>
          
          <div className="flex justify-center">
             <Button variant="link" size="sm" onClick={() => setInsights(null)} className="text-xs text-muted-foreground hover:text-primary">
                Reset Analysis
             </Button>
          </div>
        </div>
      )}
    </div>
  );
}
