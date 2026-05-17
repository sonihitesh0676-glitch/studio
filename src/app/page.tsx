"use client";

import { useState, useEffect } from "react";
import { CurrencyCalculator } from "@/components/CurrencyCalculator";

export default function Home() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <main className="min-h-screen relative flex flex-col items-center justify-center py-20 overflow-x-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-primary/5 blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[400px] h-[400px] bg-accent/5 blur-[100px] rounded-full -z-10" />
      
      <CurrencyCalculator />
      
      <footer className="mt-auto py-8 text-muted-foreground/40 text-[10px] uppercase tracking-[0.2em] font-headline">
        GloboRate &copy; {year || "..."} &bull; Precision Foreign Exchange Data
      </footer>
    </main>
  );
}
