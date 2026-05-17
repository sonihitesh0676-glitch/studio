"use client";

import React, { useState, useEffect, useCallback } from "react";
import { CURRENCIES, convert, formatCurrency, CurrencyInfo } from "@/lib/currency-data";
import { CurrencyPicker } from "./CurrencyPicker";
import { ArrowLeftRight, Delete, RotateCcw, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MarketInsights } from "./MarketInsights";

export function CurrencyCalculator() {
  const [from, setFrom] = useState<CurrencyInfo>(CURRENCIES[0]);
  const [to, setTo] = useState<CurrencyInfo>(CURRENCIES[1]);
  const [displayValue, setDisplayValue] = useState<string>("1000");
  const [result, setResult] = useState<number>(0);
  const [lastUpdated, setLastUpdated] = useState<string>("");

  useEffect(() => {
    setLastUpdated(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
  }, []);

  const amount = parseFloat(displayValue) || 0;

  useEffect(() => {
    const converted = convert(amount, from.code, to.code);
    setResult(converted);
  }, [amount, from, to]);

  const handleKeyPress = useCallback((key: string) => {
    if (key === "C") {
      setDisplayValue("0");
      return;
    }
    if (key === "backspace") {
      setDisplayValue(prev => prev.length > 1 ? prev.slice(0, -1) : "0");
      return;
    }
    if (key === ".") {
      if (!displayValue.includes(".")) {
        setDisplayValue(prev => (prev === "" ? "0." : prev + "."));
      }
      return;
    }
    
    if (displayValue.length > 10) return;

    setDisplayValue(prev => prev === "0" ? key : prev + key);
  }, [displayValue]);

  const swap = () => {
    const temp = from;
    setFrom(to);
    setTo(temp);
  };

  return (
    <div className="w-full max-w-md mx-auto space-y-10">
      <div className="bg-black/40 rounded-[4rem] overflow-hidden ios-shadow animate-slide-up border-2 border-white/5 backdrop-blur-3xl">
        <div className="ios-display min-h-[280px] bg-gradient-to-b from-white/5 to-transparent">
          <div className="w-full flex justify-between items-center mb-auto pt-2">
             <div className="flex items-center gap-3">
                <div className="status-pulse">
                  <span className="status-pulse-inner"></span>
                  <span className="status-pulse-dot"></span>
                </div>
                <div className="flex flex-col items-start">
                  <span className="text-[10px] font-black text-primary uppercase tracking-[0.25em]">Live Markets</span>
                  <span className="text-[11px] font-medium text-slate-500 tabular-nums">
                    Updated {lastUpdated || "--:--"}
                  </span>
                </div>
             </div>
             <Button 
                variant="ghost" 
                size="icon" 
                onClick={() => setDisplayValue("0")} 
                className="rounded-full text-white/20 hover:text-primary hover:bg-white/10 transition-transform active:rotate-180 duration-500 border-2 border-white/5 h-10 w-10"
              >
                <RotateCcw className="h-4 w-4" />
             </Button>
          </div>
          
          <div className="space-y-4 mt-8 pb-4">
            <div className="flex items-baseline justify-end gap-2">
              <span className="text-xl font-medium text-slate-600">{from.symbol}</span>
              <div className="text-7xl md:text-8xl font-extralight tracking-tighter tabular-nums text-primary overflow-hidden text-ellipsis drop-shadow-[0_0_20px_rgba(0,163,255,0.3)]">
                {displayValue}
              </div>
            </div>
            <div className="text-2xl md:text-3xl font-light text-slate-500 tracking-tight tabular-nums border-t border-white/5 pt-4">
              {formatCurrency(result, to)}
            </div>
          </div>
        </div>

        <div className="px-8 pb-12 pt-8 space-y-10 bg-white/[0.02]">
          <div className="grid grid-cols-[1fr,auto,1fr] items-center gap-6">
            <CurrencyPicker value={from} onChange={setFrom} compact label="Selling" />
            <Button
              variant="secondary"
              size="icon"
              className="rounded-full h-12 w-12 bg-white/5 ios-shadow hover:bg-primary hover:text-white transition-all duration-500 hover:rotate-180 border-2 border-white/10"
              onClick={swap}
            >
              <ArrowLeftRight className="h-5 w-5 text-slate-400 group-hover:text-white" />
            </Button>
            <CurrencyPicker value={to} onChange={setTo} compact label="Buying" />
          </div>

          <div className="grid grid-cols-4 gap-x-5 gap-y-6">
            {[7, 8, 9, 4, 5, 6, 1, 2, 3].map((num) => (
              <button
                key={num}
                onClick={() => handleKeyPress(num.toString())}
                className="ios-keypad-btn text-white/80 border-2 border-white/5"
              >
                {num}
              </button>
            ))}
            <button
              onClick={() => handleKeyPress("0")}
              className="ios-keypad-btn text-white/80 border-2 border-white/5 col-span-2 rounded-[3rem] aspect-auto px-10 justify-start"
            >
              0
            </button>
            <button
              onClick={() => handleKeyPress(".")}
              className="ios-keypad-btn text-white/80 border-2 border-white/5"
            >
              .
            </button>
            
            <div className="col-start-4 row-start-1 row-span-4 flex flex-col gap-6">
               <button
                  onClick={() => handleKeyPress("backspace")}
                  className="ios-keypad-btn bg-white/5 text-slate-300 border-2 border-white/10"
                >
                  <Delete className="h-7 w-7" />
                </button>
                <button
                  className="ios-keypad-btn bg-primary text-white flex-[2] rounded-[3.5rem] bubble-glow border-2 border-primary/50"
                >
                  <Zap className="h-8 w-8 fill-current opacity-80" />
                </button>
            </div>
          </div>
        </div>
      </div>

      <MarketInsights currencies={[from, to]} />
    </div>
  );
}