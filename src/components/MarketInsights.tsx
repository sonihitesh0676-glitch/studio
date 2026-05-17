"use client";

import React from "react";
import { aiMarketInsightsTool, AIMarketInsightsToolOutput } from "@/ai/flows/ai-market-insights-tool";
import { Button } from "@/components/ui/button";
import { Sparkles, Loader2, TrendingUp, Info, Activity } from "lucide-react";
import { CurrencyInfo } from "@/lib/currency-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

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
        economicNews: "Market analysis indicates shifting dynamics in major currency pairs. Investors are focused on central bank policy changes and global trade volume fluctuations. Emerging markets are showing resilient performance against traditional benchmarks."
      });
      setInsights(result);
    } catch (error) {
      console.error("Failed to fetch insights", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-12 space-y-6">
      <div className="flex items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <Activity className="h-5 w-5 text-primary" />
          <h3 className="font-bold text-xl tracking-tight text-white">Market Intelligence</h3>
        </div>
        {!insights && !loading && (
          <Button 
            onClick={fetchInsights}
            variant="ghost"
            className="text-primary font-bold hover:bg-primary/10 rounded-full h-10 px-6 transition-all"
          >
            <Sparkles className="h-4 w-4 mr-2" /> Analyze Data
          </Button>
        )}
      </div>

      {loading && (
        <div className="bg-card rounded-[2.5rem] p-12 flex flex-col items-center justify-center gap-6 border border-white/5 animate-pulse">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full" />
            <Loader2 className="h-10 w-10 text-primary animate-spin relative" />
          </div>
          <p className="text-sm font-bold text-muted-foreground uppercase tracking-[0.2em]">Processing Insights...</p>
        </div>
      )}

      {insights && (
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <Card className="rounded-[2.5rem] border border-white/5 bg-card/50 backdrop-blur-sm">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-3">
                <Info className="h-5 w-5 text-blue-400" />
                <CardTitle className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">Executive Summary</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-base leading-relaxed font-light text-white/90">
                {insights.summary}
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-[2.5rem] border border-white/5 bg-card/50 backdrop-blur-sm">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-3">
                <TrendingUp className="h-5 w-5 text-primary" />
                <CardTitle className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">Strategic Analysis</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-base leading-relaxed whitespace-pre-line font-light text-white/80">
                {insights.exchangeRateAnalysis}
              </div>
            </CardContent>
          </Card>
          
          <div className="flex justify-center pt-4">
             <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => setInsights(null)} 
                className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground/40 hover:text-primary transition-all rounded-full"
              >
                Reset Dashboard
             </Button>
          </div>
        </div>
      )}
    </div>
  );
}