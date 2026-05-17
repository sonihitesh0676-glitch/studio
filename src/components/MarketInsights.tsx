"use client";

import React from "react";
import { aiMarketInsightsTool, AIMarketInsightsToolOutput } from "@/ai/flows/ai-market-insights-tool";
import { Button } from "@/components/ui/button";
import { Sparkles, Loader2, Activity, ShieldCheck, Globe } from "lucide-react";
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
        economicNews: `Global markets are closely monitoring inflation data and central bank commentary. Specifically for ${currencies[0].code} and ${currencies[1].code}, traders are analyzing bilateral trade volume and geopolitical developments in their respective regions.`
      });
      setInsights(result);
    } catch (error) {
      console.error("Failed to fetch insights", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 pb-12 animate-slide-up" style={{ animationDelay: '0.2s' }}>
      <div className="flex items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <div className="bubble-icon p-2">
            <Activity className="h-5 w-5 text-primary" />
          </div>
          <h3 className="font-black text-xl tracking-tight text-white uppercase">Pro Insights</h3>
        </div>
        {!insights && !loading && (
          <Button 
            onClick={fetchInsights}
            variant="outline"
            className="border-primary/20 bg-primary/5 text-primary font-black hover:bg-primary/20 rounded-full h-12 px-8 transition-all group bubble-glow"
          >
            <Sparkles className="h-4 w-4 mr-2 group-hover:animate-spin" /> Analyze Markets
          </Button>
        )}
      </div>

      {loading && (
        <div className="bg-card/50 rounded-[3rem] p-16 flex flex-col items-center justify-center gap-8 border border-white/5 animate-pulse">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/30 blur-3xl rounded-full" />
            <Loader2 className="h-12 w-12 text-primary animate-spin relative" />
          </div>
          <div className="text-center space-y-2">
            <p className="text-xs font-black text-primary uppercase tracking-[0.4em]">GloboRate AI</p>
            <p className="text-sm text-muted-foreground">Generating Strategic Stability Report...</p>
          </div>
        </div>
      )}

      {insights && (
        <div className="space-y-6 px-2 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <Card className="rounded-[3rem] border border-white/5 bg-gradient-to-br from-card to-black/40 backdrop-blur-xl overflow-hidden">
            <CardHeader className="pb-4 pt-8 px-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bubble-icon p-1.5 bg-blue-500/10 border-blue-500/20">
                    <Globe className="h-5 w-5 text-blue-400" />
                  </div>
                  <CardTitle className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground">Market Snapshot</CardTitle>
                </div>
                <div className="px-3 py-1 rounded-full bg-blue-500/10 text-[9px] font-black text-blue-400 uppercase tracking-widest border border-blue-500/20">
                  Global
                </div>
              </div>
            </CardHeader>
            <CardContent className="px-8 pb-8">
              <p className="text-lg leading-relaxed font-light text-white/90">
                {insights.summary}
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-[3rem] border border-white/5 bg-gradient-to-br from-card to-black/40 backdrop-blur-xl overflow-hidden">
            <CardHeader className="pb-4 pt-8 px-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bubble-icon p-1.5 bg-emerald-500/10 border-emerald-500/20">
                    <ShieldCheck className="h-5 w-5 text-emerald-400" />
                  </div>
                  <CardTitle className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground">Stability Forecast</CardTitle>
                </div>
                <div className="px-3 py-1 rounded-full bg-emerald-500/10 text-[9px] font-black text-emerald-400 uppercase tracking-widest border border-emerald-500/20">
                  Reliable
                </div>
              </div>
            </CardHeader>
            <CardContent className="px-8 pb-10">
              <div className="text-base leading-relaxed whitespace-pre-line font-light text-white/70 italic border-l-2 border-emerald-500/20 pl-6">
                {insights.exchangeRateAnalysis}
              </div>
            </CardContent>
          </Card>
          
          <div className="flex justify-center pt-4">
             <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => setInsights(null)} 
                className="text-[9px] font-black uppercase tracking-[0.4em] text-muted-foreground/30 hover:text-primary transition-all rounded-full h-10 px-8"
              >
                Clear Insights
             </Button>
          </div>
        </div>
      )}
    </div>
  );
}
