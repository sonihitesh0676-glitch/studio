"use client";

import { useState, useEffect } from "react";
import { CurrencyCalculator } from "@/components/CurrencyCalculator";

export default function Home() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <main className="min-h-screen relative flex flex-col items-center py-12 md:py-24 px-4">
      {/* Dynamic Background Elements */}
      <div className="fixed inset-0 pointer-events-none -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/20 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-accent/10 blur-[120px] rounded-full" />
      </div>
      
      <header className="w-full max-w-4xl mb-16 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold uppercase tracking-[0.3em] text-accent mb-6 animate-fade-in">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
          </span>
          Next-Gen Exchange Network
        </div>
        <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-4">
          Globo<span className="text-primary glow-primary">Rate</span>
        </h1>
        <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto font-medium">
          The high-fidelity multi-currency engine for institutional traders and global nomads.
        </p>
      </header>

      <CurrencyCalculator />
      
      <footer className="mt-24 pb-12 w-full max-w-4xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-t border-white/5 pt-12">
          <div className="text-[10px] uppercase tracking-[0.3em] font-bold text-muted-foreground/50">
            GloboRate &copy; {year || "...."} &bull; Precision Data Layer
          </div>
          <div className="flex gap-8 text-[10px] uppercase tracking-[0.2em] font-bold text-muted-foreground/30">
            <span className="hover:text-primary transition-colors cursor-pointer">Markets</span>
            <span className="hover:text-primary transition-colors cursor-pointer">API</span>
            <span className="hover:text-primary transition-colors cursor-pointer">Status</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
