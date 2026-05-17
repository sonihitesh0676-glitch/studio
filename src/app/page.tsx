"use client";

import { useState, useEffect } from "react";
import { CurrencyCalculator } from "@/components/CurrencyCalculator";

export default function Home() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <main className="min-h-screen bg-slate-50/30 flex flex-col items-center py-10 px-4">
      <header className="w-full max-w-md mb-8 text-center space-y-1">
        <h1 className="text-3xl font-extrabold tracking-tight">
          Globo<span className="text-primary">Rate</span>
        </h1>
        <p className="text-muted-foreground text-xs font-semibold uppercase tracking-[0.2em]">
          iOS Conversion Engine
        </p>
      </header>

      <CurrencyCalculator />
      
      <footer className="mt-12 w-full max-w-md px-4">
        <div className="flex items-center justify-between text-[10px] font-bold text-muted-foreground/40 uppercase tracking-widest">
          <span>GloboRate {year || "...."}</span>
          <div className="flex gap-4">
            <span className="hover:text-primary transition-colors cursor-pointer">Support</span>
            <span className="hover:text-primary transition-colors cursor-pointer">Privacy</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
