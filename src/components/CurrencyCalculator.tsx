"use client";

import React, { useState, useEffect } from "react";
import { CURRENCIES, convert, formatCurrency, CurrencyInfo } from "@/lib/currency-data";
import { CurrencyPicker } from "./CurrencyPicker";
import { ArrowLeftRight, History, Zap, TrendingUp, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MarketInsights } from "./MarketInsights";
import { cn } from "@/lib/utils";

export function CurrencyCalculator() {
  const [from, setFrom] = useState<CurrencyInfo>(CURRENCIES[0]); // USD
  const [to, setTo] = useState<CurrencyInfo>(CURRENCIES[1]); // EUR
  const [amount, setAmount] = useState<number>(1000);
  const [result, setResult] = useState<number>(0);

  useEffect(() => {
    const converted = convert(amount, from.code, to.code);
    setResult(converted);
  }, [amount, from, to]);

  const swap = () => {
    const temp = from;
    setFrom(to);
    setTo(temp);
  };

  const currentRate = convert(1, from.code, to.code);

  return (
    <div className="w-full max-w-4xl animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="glass-panel rounded-[2.5rem] overflow-hidden">
        <div className="p-8 md:p-14">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr,auto,1fr] gap-8 items-center">
            
            {/* From Section */}
            <div className="space-y-6">
              <CurrencyPicker 
                label="Base Currency" 
                value={from} 
                onChange={setFrom} 
              />
              <div className="currency-input-wrapper group">
                <span className="absolute left-6 top-1/2 -translate-y-1/2 text-3xl font-light text-muted-foreground/20 group-focus-within:text-primary transition-colors">
                  {from.symbol}
                </span>
                <input
                  type="number"
                  className="w-full bg-secondary/20 border border-white/5 h-20 rounded-2xl pl-16 pr-8 text-3xl font-bold outline-none placeholder:text-muted-foreground/10 tabular-nums transition-all"
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  placeholder="0.00"
                />
              </div>
            </div>

            {/* Swap Button */}
            <div className="flex justify-center -my-4 lg:my-0">
              <Button
                variant="outline"
                size="icon"
                className="rounded-full w-14 h-14 bg-secondary/80 hover:bg-primary hover:text-primary-foreground border-white/10 hover:border-primary transition-all duration-500 shadow-xl group"
                onClick={swap}
              >
                <ArrowLeftRight className="h-6 w-6 group-hover:rotate-180 transition-transform duration-500" />
              </Button>
            </div>

            {/* To Section */}
            <div className="space-y-6">
              <CurrencyPicker 
                label="Quote Currency" 
                value={to} 
                onChange={setTo} 
              />
              <div className="h-20 flex flex-col justify-center bg-primary/10 border border-primary/20 rounded-2xl px-8 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-2">
                  <TrendingUp className="h-4 w-4 text-primary opacity-20 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="flex flex-col">
                  <span className="text-3xl md:text-4xl font-bold text-primary currency-value tabular-nums">
                    {formatCurrency(result, to)}
                  </span>
                  <span className="text-[9px] uppercase tracking-[0.2em] text-primary/60 font-black">
                    Market Execution
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-8">
              <div className="flex flex-col">
                <span className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] font-black mb-1">Exchange Rate</span>
                <span className="font-bold text-xl tabular-nums">
                  1 {from.code} = <span className="text-accent">{currentRate.toFixed(4)}</span> {to.code}
                </span>
              </div>
              <div className="hidden md:block h-10 w-px bg-white/5" />
              <div className="flex flex-col">
                <span className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] font-black mb-1">Inverse Value</span>
                <span className="font-bold text-xl tabular-nums">
                  1 {to.code} = <span className="text-primary">{(1 / currentRate).toFixed(4)}</span> {from.code}
                </span>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] font-black text-muted-foreground/40 bg-white/5 px-4 py-2 rounded-full border border-white/5">
                <ShieldCheck className="h-3 w-3 text-emerald-500" /> Secure SSL
              </div>
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-white group">
                <History className="h-4 w-4 mr-2 group-hover:rotate-[-45deg] transition-transform" /> History
              </Button>
            </div>
          </div>
        </div>
      </div>

      <MarketInsights currencies={[from, to]} />
    </div>
  );
}
