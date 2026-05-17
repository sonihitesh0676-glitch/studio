"use client";

import React, { useState, useEffect } from "react";
import { CURRENCIES, convert, formatCurrency, CurrencyInfo } from "@/lib/currency-data";
import { CurrencyPicker } from "./CurrencyPicker";
import { ArrowLeftRight, Delete, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MarketInsights } from "./MarketInsights";
import { cn } from "@/lib/utils";

export function CurrencyCalculator() {
  const [from, setFrom] = useState<CurrencyInfo>(CURRENCIES[0]); // USD
  const [to, setTo] = useState<CurrencyInfo>(CURRENCIES[1]); // EUR
  const [displayValue, setDisplayValue] = useState<string>("1000");
  const [result, setResult] = useState<number>(0);

  const amount = parseFloat(displayValue) || 0;

  useEffect(() => {
    const converted = convert(amount, from.code, to.code);
    setResult(converted);
  }, [amount, from, to]);

  const handleKeyPress = (key: string) => {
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
        setDisplayValue(prev => prev + ".");
      }
      return;
    }
    
    setDisplayValue(prev => prev === "0" ? key : prev + key);
  };

  const swap = () => {
    const temp = from;
    setFrom(to);
    setTo(temp);
  };

  return (
    <div className="w-full max-w-md mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="bg-card rounded-[3.5rem] overflow-hidden ios-shadow border border-white/5">
        {/* Display Area */}
        <div className="ios-display min-h-[240px] bg-black/40 backdrop-blur-md">
          <div className="w-full flex justify-between items-center mb-auto">
             <div className="flex flex-col items-start gap-1">
                <span className="text-[10px] font-bold text-primary uppercase tracking-[0.2em]">Live Exchange</span>
                <span className="text-sm font-medium text-white/90 tabular-nums">
                  1 {from.code} = <span className="text-primary">{convert(1, from.code, to.code).toFixed(4)}</span> {to.code}
                </span>
             </div>
             <Button 
                variant="ghost" 
                size="icon" 
                onClick={() => setDisplayValue("0")} 
                className="rounded-full text-muted-foreground hover:text-white hover:bg-white/10"
              >
                <RotateCcw className="h-5 w-5" />
             </Button>
          </div>
          
          <div className="space-y-2 mt-4">
            <div className="text-7xl md:text-8xl font-extralight tracking-tighter tabular-nums overflow-hidden text-ellipsis text-primary">
              {displayValue}
            </div>
            <div className="text-2xl md:text-3xl font-light text-muted-foreground tracking-tight tabular-nums">
              {formatCurrency(result, to)}
            </div>
          </div>
        </div>

        {/* Controls and Keypad */}
        <div className="p-8 space-y-8 bg-card">
          <div className="grid grid-cols-[1fr,auto,1fr] items-center gap-6">
            <CurrencyPicker value={from} onChange={setFrom} compact />
            <Button
              variant="secondary"
              size="icon"
              className="rounded-full h-12 w-12 bg-accent hover:bg-primary hover:text-white transition-all duration-300"
              onClick={swap}
            >
              <ArrowLeftRight className="h-5 w-5" />
            </Button>
            <CurrencyPicker value={to} onChange={setTo} compact />
          </div>

          {/* iOS Keypad Grid - Enlarged Numbers */}
          <div className="grid grid-cols-4 gap-4">
            {[7, 8, 9, 4, 5, 6, 1, 2, 3].map((num) => (
              <button
                key={num}
                onClick={() => handleKeyPress(num.toString())}
                className="ios-keypad-btn bg-secondary"
              >
                {num}
              </button>
            ))}
            <button
              onClick={() => handleKeyPress("0")}
              className="ios-keypad-btn bg-secondary col-span-2 rounded-[2.5rem] aspect-auto px-8 justify-start"
            >
              0
            </button>
            <button
              onClick={() => handleKeyPress(".")}
              className="ios-keypad-btn bg-secondary"
            >
              .
            </button>
            
            <div className="col-start-4 row-start-1 row-span-4 flex flex-col gap-4">
               <button
                  onClick={() => handleKeyPress("backspace")}
                  className="ios-keypad-btn bg-accent flex-1"
                >
                  <Delete className="h-8 w-8" />
                </button>
                <button
                  onClick={swap}
                  className="ios-keypad-btn bg-accent flex-1"
                >
                  <ArrowLeftRight className="h-8 w-8" />
                </button>
                <button
                  className="ios-keypad-btn bg-primary text-primary-foreground flex-[2] rounded-[3rem] text-5xl font-light"
                >
                  =
                </button>
            </div>
          </div>
        </div>
      </div>

      <MarketInsights currencies={[from, to]} />
    </div>
  );
}