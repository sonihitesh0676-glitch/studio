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
    <div className="w-full max-w-md mx-auto space-y-6 animate-in fade-in zoom-in-95 duration-500">
      <div className="bg-white rounded-[3rem] overflow-hidden ios-shadow border border-gray-100">
        {/* Display Area */}
        <div className="ios-display min-h-[220px] bg-slate-50/50">
          <div className="w-full flex justify-between items-center mb-auto pt-4">
             <div className="flex flex-col items-start gap-1">
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Rate</span>
                <span className="text-xs font-semibold tabular-nums">1 {from.code} = {convert(1, from.code, to.code).toFixed(4)} {to.code}</span>
             </div>
             <Button variant="ghost" size="icon" onClick={() => setDisplayValue("0")} className="rounded-full text-muted-foreground">
                <RotateCcw className="h-4 w-4" />
             </Button>
          </div>
          
          <div className="space-y-1">
            <div className="text-5xl md:text-6xl font-extralight tracking-tighter tabular-nums overflow-hidden text-ellipsis text-primary">
              {displayValue}
            </div>
            <div className="text-xl md:text-2xl font-normal text-primary/60 tracking-tight tabular-nums">
              {formatCurrency(result, to)}
            </div>
          </div>
        </div>

        {/* Controls and Keypad */}
        <div className="p-6 space-y-6 bg-white">
          <div className="grid grid-cols-[1fr,auto,1fr] items-center gap-4">
            <CurrencyPicker value={from} onChange={setFrom} compact />
            <Button
              variant="secondary"
              size="icon"
              className="rounded-full h-10 w-10 bg-secondary"
              onClick={swap}
            >
              <ArrowLeftRight className="h-4 w-4" />
            </Button>
            <CurrencyPicker value={to} onChange={setTo} compact />
          </div>

          {/* iOS Keypad Grid */}
          <div className="grid grid-cols-4 gap-3">
            {[7, 8, 9, 4, 5, 6, 1, 2, 3].map((num) => (
              <button
                key={num}
                onClick={() => handleKeyPress(num.toString())}
                className="ios-keypad-btn bg-secondary hover:bg-accent"
              >
                {num}
              </button>
            ))}
            <button
              onClick={() => handleKeyPress("0")}
              className="ios-keypad-btn bg-secondary hover:bg-accent col-span-2 rounded-[2rem] aspect-auto"
            >
              0
            </button>
            <button
              onClick={() => handleKeyPress(".")}
              className="ios-keypad-btn bg-secondary hover:bg-accent"
            >
              .
            </button>
            
            <div className="col-start-4 row-start-1 row-span-4 flex flex-col gap-3">
               <button
                  onClick={() => handleKeyPress("backspace")}
                  className="ios-keypad-btn bg-accent/50 hover:bg-accent flex-1"
                >
                  <Delete className="h-6 w-6" />
                </button>
                <button
                  onClick={swap}
                  className="ios-keypad-btn bg-accent/50 hover:bg-accent flex-1"
                >
                  <ArrowLeftRight className="h-6 w-6" />
                </button>
                <button
                  className="ios-keypad-btn bg-primary text-primary-foreground flex-[2] rounded-[2rem]"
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
