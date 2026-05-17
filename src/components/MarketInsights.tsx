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
        economicNews: "Central banks are monitoring inflation closely. Market participants expect interest rate adjustments in the coming quarter. Geopolitical factors continue to influence commodity prices and trade flows."
      });
      setInsights(result);
    } catch (error) {
      console.error("Failed to fetch insights", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-8 space-y-6">
      <div className="flex items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <Activity className="h-4 w-4 text-primary" />
          <h3 className="font-bold text-lg tracking-tight">Insights</h3>
        </div>
        {!insights && !loading && (
          <Button 
            onClick={fetchInsights}
            variant="ghost"
            className="text-primary font-bold hover:bg-primary/5 rounded-full h-8"
          >
            <Sparkles className="h-3 w-3 mr-2" /> Analyze
          </Button>
        )}
      </div>

      {loading && (
        <div className="bg-white rounded-[2rem] p-8 flex flex-col items-center justify-center gap-4 ios-shadow border border-gray-100 animate-pulse">
          <Loader2 className="h-8 w-8 text-primary animate-spin" />
          <p className="text-sm font-semibold text-muted-foreground">Calculating...</p>
        </div>
      )}

      {insights && (
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <Card className="rounded-[2rem] ios-shadow border-none bg-white">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <Info className="h-4 w-4 text-blue-500" />
                <CardTitle className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Summary</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed font-medium">
                {insights.summary}
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-[2rem] ios-shadow border-none bg-white">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-emerald-500" />
                <CardTitle className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Analysis</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-sm leading-relaxed whitespace-pre-line font-medium text-slate-700">
                {insights.exchangeRateAnalysis}
              </div>
            </CardContent>
          </Card>
          
          <div className="flex justify-center">
             <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => setInsights(null)} 
                className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/50 hover:text-primary rounded-full"
              >
                Clear
             </Button>
          </div>
        </div>
      )}
    </div>
  );
}
