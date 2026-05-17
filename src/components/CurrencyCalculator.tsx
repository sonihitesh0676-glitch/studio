"use client";

import React, { useState, useEffect } from "react";
import { CURRENCIES, convert, formatCurrency, CurrencyInfo } from "@/lib/currency-data";
import { CurrencyPicker } from "./CurrencyPicker";
import { ArrowLeftRight, History, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MarketInsights } from "./MarketInsights";

export function CurrencyCalculator() {
  const [from, setFrom] = useState<CurrencyInfo>(CURRENCIES[0]); // USD
  const [to, setTo] = useState<CurrencyInfo>(CURRENCIES[1]); // EUR
  const [amount, setAmount] = useState<number>(1000);
  const [result, setResult] = useState<number>(0);
  const [history, setHistory] = useState<{from: string, to: string, rate: number}[]>([]);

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
    <div className="w-full max-w-4xl mx-auto py-12 px-6">
      <div className="text-center mb-12 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-2">
          <Zap className="h-3 w-3" /> Real-time Global Engine
        </div>
        <h1 className="text-5xl md:text-6xl font-headline font-bold tracking-tight text-foreground">
          Globo<span className="text-primary">Rate</span>
        </h1>
        <p className="text-muted-foreground max-w-md mx-auto font-body text-lg">
          Enterprise-grade conversion and deep market analysis in one sleek workspace.
        </p>
      </div>

      <div className="relative bg-card/40 backdrop-blur-2xl border border-white/5 rounded-3xl p-8 md:p-12 shadow-2xl">
        <div className="grid grid-cols-1 md:grid-cols-[1fr,auto,1fr] gap-8 items-end">
          <div className="space-y-4">
            <CurrencyPicker 
              label="Origin Currency" 
              value={from} 
              onChange={setFrom} 
            />
            <div className="relative group">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl font-headline font-light text-muted-foreground/30 pointer-events-none group-focus-within:text-primary transition-colors">
                {from.symbol}
              </span>
              <input
                type="number"
                className="w-full bg-secondary/30 border-none h-16 rounded-xl pl-12 pr-6 text-2xl font-headline font-bold focus:ring-2 focus:ring-primary/50 outline-none transition-all placeholder:text-muted-foreground/20"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                placeholder="0.00"
              />
            </div>
          </div>

          <div className="flex justify-center pb-2">
            <Button
              variant="outline"
              size="icon"
              className="rounded-full w-12 h-12 bg-secondary hover:bg-primary hover:text-primary-foreground border-border/50 hover:border-primary transition-all duration-300 rotate-0 hover:rotate-180"
              onClick={swap}
            >
              <ArrowLeftRight className="h-5 w-5" />
            </Button>
          </div>

          <div className="space-y-4">
            <CurrencyPicker 
              label="Target Currency" 
              value={to} 
              onChange={setTo} 
            />
            <div className="h-16 flex items-center bg-primary/5 border border-primary/10 rounded-xl px-6">
              <div className="flex flex-col">
                <span className="text-3xl font-headline font-bold text-primary currency-value tabular-nums">
                  {formatCurrency(result, to)}
                </span>
                <span className="text-[10px] uppercase tracking-tighter text-muted-foreground font-bold">
                  Localized Result
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border/40 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <div className="flex flex-col">
              <span className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Current Rate</span>
              <span className="font-headline font-medium text-lg">
                1 {from.code} = {currentRate.toFixed(4)} {to.code}
              </span>
            </div>
            <div className="h-8 w-px bg-border/40 hidden md:block" />
            <div className="flex flex-col">
              <span className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Inverse Rate</span>
              <span className="font-headline font-medium text-lg">
                1 {to.code} = {(1 / currentRate).toFixed(4)} {from.code}
              </span>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
             <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
               <History className="h-4 w-4 mr-2" /> History
             </Button>
          </div>
        </div>
      </div>

      <MarketInsights currencies={[from, to]} />
    </div>
  );
}
