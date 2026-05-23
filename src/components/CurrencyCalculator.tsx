"use client";

import React, { useState, useEffect, useCallback } from "react";
import { CURRENCIES, convert, formatCurrency, CurrencyInfo } from "@/lib/currency-data";
import { CurrencyPicker } from "./CurrencyPicker";
import { ArrowLeftRight, Delete, RotateCcw, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MarketInsights } from "./MarketInsights";

export function CurrencyCalculator() {
  const [from, setFrom] = useState<CurrencyInfo>(CURRENCIES[0]); // USD
  const [to, setTo] = useState<CurrencyInfo>(CURRENCIES[8]); // INR
  const [displayValue, setDisplayValue] = useState<string>("1");
  const [result, setResult] = useState<number>(0);
  const [lastUpdated, setLastUpdated] = useState<string>("");

  useEffect(() => {
    // Ensuring hydration safety by setting time only on client mount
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
    
    if (displayValue.length > 9) return;

    setDisplayValue(prev => prev === "0" ? key : prev + key);
  }, [displayValue]);

  const swap = () => {
    const temp = from;
    setFrom(to);
    setTo(temp);
  };

  return (
    <div className="w-full space-y-6">
      <div className="bg-black rounded-none sm:rounded-[3.5rem] overflow-hidden sm:ios-shadow animate-slide-up border-y sm:border-2 border-white/5 backdrop-blur-3xl">
        <div className="ios-display min-h-[220px] bg-gradient-to-b from-white/[0.03] to-transparent">
          <div className="w-full flex justify-between items-center mb-auto pt-2">
             <div className="flex items-center gap-3">
                <div className="status-pulse">
                  <span className="status-pulse-inner"></span>
                  <span className="status-pulse-dot"></span>
                </div>
                <div className="flex flex-col items-start">
                  <span className="text-[9px] font-black text-primary uppercase tracking-[0.25em]">Network: Live</span>
                  <span className="text-[10px] font-medium text-slate-600 tabular-nums uppercase">
                    Sync {lastUpdated || "--:--"}
                  </span>
                </div>
             </div>
             <Button 
                variant="ghost" 
                size="icon" 
                onClick={() => setDisplayValue("0")} 
                className="bubble-btn h-9 w-9 text-white/10 hover:text-primary border-white/5"
              >
                <RotateCcw className="h-3.5 w-3.5" />
             </Button>
          </div>
          
          <div className="space-y-2 mt-6 pb-2">
            <div className="flex items-baseline justify-end gap-2">
              <span className="text-lg font-bold text-slate-800">{from.symbol}</span>
              <div className="text-6xl sm:text-7xl font-light tracking-tighter tabular-nums text-primary overflow-hidden text-ellipsis drop-shadow-[0_0_15px_rgba(0,163,255,0.2)]">
                {displayValue}
              </div>
            </div>
            <div className="text-xl sm:text-2xl font-light text-slate-500 tracking-tight tabular-nums border-t border-white/[0.02] pt-3">
              {formatCurrency(result, to)}
            </div>
          </div>
        </div>

        <div className="px-6 pb-10 pt-6 space-y-8 bg-white/[0.01]">
          <div className="flex items-center gap-3">
            <CurrencyPicker value={from} onChange={setFrom} compact label="Sell" />
            <Button
              variant="secondary"
              size="icon"
              className="bubble-btn h-12 w-12 hover:bg-primary hover:text-white border-white/5 shrink-0"
              onClick={swap}
            >
              <ArrowLeftRight className="h-4 w-4 text-slate-500" />
            </Button>
            <CurrencyPicker value={to} onChange={setTo} compact label="Buy" />
          </div>

          <div className="grid grid-cols-4 gap-3">
            {[7, 8, 9, 4, 5, 6, 1, 2, 3].map((num) => (
              <button
                key={num}
                onClick={() => handleKeyPress(num.toString())}
                className="ios-keypad-btn text-2xl h-14 w-full"
              >
                {num}
              </button>
            ))}
            <button
              onClick={() => handleKeyPress("0")}
              className="ios-keypad-btn col-span-2 text-2xl h-14 w-full rounded-[2rem] px-8 justify-start"
            >
              0
            </button>
            <button
              onClick={() => handleKeyPress(".")}
              className="ios-keypad-btn text-2xl h-14 w-full"
            >
              .
            </button>
            
            <div className="col-start-4 row-start-1 row-span-4 flex flex-col gap-3">
               <button
                  onClick={() => handleKeyPress("backspace")}
                  className="ios-keypad-btn h-14 w-full border-white/10"
                >
                  <Delete className="h-5 w-5 text-slate-500" />
                </button>
                <button
                  className="ios-keypad-btn bg-primary/10 text-primary flex-1 rounded-[2rem] border-primary/20 bubble-glow active:bg-primary active:text-white"
                >
                  <Zap className="h-6 w-6 fill-current opacity-80" />
                </button>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6">
        <MarketInsights currencies={[from, to]} />
      </div>
    </div>
  );
}
