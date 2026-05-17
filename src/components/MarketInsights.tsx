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
        economicNews: "Markets are reacting to potential monetary policy shifts. Inflation data remains the key driver for core pairs, while emerging markets show localized volatility. Supply chain stabilizations are improving trade balances for exporting nations."
      });
      setInsights(result);
    } catch (error) {
      console.error("Failed to fetch insights", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-16 space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-accent/10 border border-accent/20">
            <Activity className="h-5 w-5 text-accent" />
          </div>
          <h3 className="font-bold text-2xl tracking-tight">Market Intelligence</h3>
        </div>
        {!insights && !loading && (
          <Button 
            onClick={fetchInsights}
            className="bg-accent/10 hover:bg-accent/20 text-accent border border-accent/20 font-bold rounded-xl transition-all hover:scale-105"
          >
            <Sparkles className="h-4 w-4 mr-2" /> Analyze Market
          </Button>
        )}
      </div>

      {loading && (
        <div className="glass-panel border-white/5 rounded-3xl p-12 flex flex-col items-center justify-center gap-6 animate-pulse">
          <Loader2 className="h-10 w-10 text-primary animate-spin" />
          <div className="space-y-2 text-center">
            <p className="text-xl font-bold tracking-tight">Synthesizing Data</p>
            <p className="text-sm text-muted-foreground font-medium uppercase tracking-[0.2em]">Cross-referencing global economic signals...</p>
          </div>
        </div>
      )}

      {insights && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-6 duration-700">
          <Card className="glass-panel rounded-3xl border-primary/20 bg-primary/5 hover:border-primary/40 transition-colors">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/20">
                  <Info className="h-4 w-4 text-primary" />
                </div>
                <CardTitle className="text-xs font-black uppercase tracking-[0.2em] text-primary">Executive Summary</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed text-muted-foreground/90 font-medium">
                {insights.summary}
              </p>
            </CardContent>
          </Card>

          <Card className="glass-panel rounded-3xl border-accent/20 bg-accent/5 hover:border-accent/40 transition-colors">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-accent/20">
                  <TrendingUp className="h-4 w-4 text-accent" />
                </div>
                <CardTitle className="text-xs font-black uppercase tracking-[0.2em] text-accent">Stability Matrix</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-sm leading-relaxed whitespace-pre-line text-foreground/80 font-medium">
                {insights.exchangeRateAnalysis}
              </div>
            </CardContent>
          </Card>
          
          <div className="col-span-full flex justify-center">
             <Button variant="ghost" size="sm" onClick={() => setInsights(null)} className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/30 hover:text-primary hover:bg-transparent">
                Clear Analysis Buffer
             </Button>
          </div>
        </div>
      )}
    </div>
  );
}
